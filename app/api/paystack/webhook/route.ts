import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { isJsonRecord, paystackRequest, supabaseRest, supabaseRpc, verifyPaystackSignature } from "@/lib/paystack-server";

type PaystackOrder = {
  reference: string;
  email: string;
  amount: number;
  currency: string;
};

type PaystackCustomer = {
  email?: string;
  customer_code?: string;
};

type PaystackPlan = {
  plan_code?: string;
};

type PaystackWebhookData = {
  reference?: string;
  status?: string;
  amount?: number;
  currency?: string;
  customer?: PaystackCustomer;
  plan?: string | PaystackPlan;
  subscription?: {
    subscription_code?: string;
    email_token?: string;
    next_payment_date?: string;
  };
  subscription_code?: string;
  email_token?: string;
  next_payment_date?: string;
  metadata?: unknown;
};

type PaystackTransaction = {
  status: string;
  reference: string;
  amount: number;
  currency: string;
  customer?: PaystackCustomer;
  plan?: string | PaystackPlan;
  subscription?: PaystackWebhookData["subscription"];
  subscription_code?: string;
  email_token?: string;
  next_payment_date?: string;
  metadata?: unknown;
};

type DatabaseResult = { ok?: boolean; error?: string | null; associated?: boolean; renewed?: boolean }[];

function getPlanCode(value: unknown) {
  if (typeof value === "string") return value;
  if (isJsonRecord(value) && typeof value.plan_code === "string") return value.plan_code;
  return "";
}

function getMetadataReference(value: unknown) {
  if (typeof value === "string") {
    try {
      value = JSON.parse(value) as unknown;
    } catch {
      return "";
    }
  }
  return isJsonRecord(value) && typeof value.order_reference === "string"
    ? value.order_reference.trim()
    : "";
}

function getSubscription(data: PaystackWebhookData | PaystackTransaction) {
  return {
    subscriptionCode: data.subscription?.subscription_code || data.subscription_code || "",
    emailToken: data.subscription?.email_token || data.email_token || "",
    nextPaymentDate: data.subscription?.next_payment_date || data.next_payment_date || null,
  };
}

export async function POST(request: Request) {
  const rawBody = Buffer.from(await request.arrayBuffer());
  if (!verifyPaystackSignature(rawBody, request.headers)) {
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
  }

  let event: unknown;
  try {
    event = JSON.parse(rawBody.toString("utf8")) as unknown;
  } catch {
    return NextResponse.json({ error: "Invalid webhook payload." }, { status: 400 });
  }
  if (!isJsonRecord(event) || typeof event.event !== "string" || !isJsonRecord(event.data)) {
    return NextResponse.json({ error: "Invalid webhook payload." }, { status: 400 });
  }

  const eventName = event.event;
  const data = event.data as PaystackWebhookData;

  try {
    if (eventName === "charge.success") {
      if (typeof data.reference !== "string" || !data.reference) {
        return NextResponse.json({ error: "Webhook transaction reference is missing." }, { status: 400 });
      }

      const verified = await paystackRequest<PaystackTransaction>(
        `/transaction/verify/${encodeURIComponent(data.reference)}`,
      );
      if (
        verified.status !== "success"
        || verified.reference !== data.reference
        || !verified.customer?.email
      ) {
        return NextResponse.json({ error: "Paystack transaction could not be verified." }, { status: 409 });
      }

      const orders = await supabaseRest<PaystackOrder[]>(
        `paystack_orders?select=reference,email,amount,currency&reference=eq.${encodeURIComponent(verified.reference)}&limit=1`,
      );
      const initialOrder = orders[0];
      const subscription = getSubscription({
        ...data,
        ...verified,
        subscription: verified.subscription || data.subscription,
      });
      if (initialOrder) {
        if (
          verified.amount !== initialOrder.amount
          || verified.currency !== initialOrder.currency
          || verified.customer.email.trim().toLowerCase() !== initialOrder.email
        ) {
          return NextResponse.json({ error: "Payment does not match the checkout." }, { status: 409 });
        }

        const keyCode = `DS-${randomBytes(18).toString("hex").toUpperCase()}`;
        const fulfillment = await supabaseRpc<{
          ok: boolean;
          error: string | null;
          key_code: string | null;
          expires_at: string | null;
          tier: string | null;
        }[]>("fulfill_disputeshield_paystack_order", {
          p_reference: initialOrder.reference,
          p_email: initialOrder.email,
          p_amount: verified.amount,
          p_currency: verified.currency,
          p_key_code: keyCode,
          p_customer_code: verified.customer.customer_code ?? null,
          p_subscription_code: subscription.subscriptionCode || null,
          p_email_token: subscription.emailToken || null,
          p_next_payment_date: subscription.nextPaymentDate,
        });
        if (!fulfillment[0]?.ok) {
          console.error("Paystack initial payment fulfillment was rejected:", fulfillment[0]?.error);
          return NextResponse.json({ error: "Unable to fulfill this payment." }, { status: 500 });
        }
      } else {
        const planCode = getPlanCode(verified.plan) || getPlanCode(data.plan);
        const email = verified.customer.email.trim().toLowerCase();
        if (!planCode && !subscription.subscriptionCode) {
          console.error("Paystack renewal is missing its plan and subscription identifiers.");
          return NextResponse.json({ error: "Renewal details are incomplete." }, { status: 500 });
        }

        const renewal = await supabaseRpc<DatabaseResult>("renew_disputeshield_paystack_subscription", {
          p_reference: verified.reference,
          p_email: email,
          p_plan_code: planCode,
          p_amount: verified.amount,
          p_currency: verified.currency,
          p_subscription_code: subscription.subscriptionCode || null,
          p_customer_code: verified.customer.customer_code ?? null,
          p_next_payment_date: subscription.nextPaymentDate,
        });
        if (!renewal[0]?.renewed) {
          console.error("Paystack renewal was not applied:", renewal[0]?.error);
          return NextResponse.json({ error: "Unable to apply this renewal." }, { status: 500 });
        }
      }
    } else if (eventName === "subscription.create") {
      const subscription = getSubscription(data);
      const email = data.customer?.email?.trim().toLowerCase() || "";
      const planCode = getPlanCode(data.plan);
      if (!email || !planCode || !subscription.subscriptionCode || !subscription.emailToken) {
        return NextResponse.json({ error: "Subscription details are incomplete." }, { status: 400 });
      }

      const results = await supabaseRpc<DatabaseResult>("associate_disputeshield_paystack_subscription", {
        p_reference: getMetadataReference(data.metadata),
        p_email: email,
        p_plan_code: planCode,
        p_customer_code: data.customer?.customer_code ?? null,
        p_subscription_code: subscription.subscriptionCode,
        p_email_token: subscription.emailToken,
        p_next_payment_date: subscription.nextPaymentDate,
      });
      if (!results[0]?.associated) {
        console.error("Paystack subscription could not be associated with an order:", planCode);
        return NextResponse.json({ error: "Subscription could not be associated." }, { status: 500 });
      }
    } else if (
      eventName === "invoice.payment_failed"
      || eventName === "subscription.disable"
      || eventName === "subscription.not_renew"
    ) {
      const subscription = getSubscription(data);
      if (!subscription.subscriptionCode) {
        return NextResponse.json({ error: "Subscription code is missing." }, { status: 400 });
      }
      const status = eventName === "invoice.payment_failed" ? "payment_failed" : "non_renewing";
      await supabaseRpc<DatabaseResult>("set_disputeshield_paystack_subscription_status", {
        p_subscription_code: subscription.subscriptionCode,
        p_status: status,
      });
    }

    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("DisputeShield Paystack webhook processing failed:", eventName, error);
    return NextResponse.json({ error: "Webhook processing failed." }, { status: 500 });
  }
}
