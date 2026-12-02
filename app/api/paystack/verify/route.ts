import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { isJsonRecord, paystackRequest, supabaseRest, supabaseRpc } from "@/lib/paystack-server";

type PaystackOrder = {
  reference: string;
  email: string;
  tier: string;
  amount: number;
  currency: string;
  status: string;
};

type PaystackTransaction = {
  status: string;
  reference: string;
  amount: number;
  currency: string;
  customer?: { email?: string; customer_code?: string };
  subscription?: {
    subscription_code?: string;
    email_token?: string;
    next_payment_date?: string;
  };
};

type FulfillmentResult = {
  ok: boolean;
  error: string | null;
  key_code: string | null;
  expires_at: string | null;
  tier: string | null;
};

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid checkout reference." }, { status: 400 });
  }
  const reference = isJsonRecord(payload) && typeof payload.reference === "string"
    ? payload.reference.trim()
    : "";
  if (!/^DS-[a-f0-9-]{36}$/i.test(reference)) {
    return NextResponse.json({ error: "Invalid checkout reference." }, { status: 400 });
  }

  try {
    const orders = await supabaseRest<PaystackOrder[]>(
      `paystack_orders?select=reference,email,tier,amount,currency,status&reference=eq.${encodeURIComponent(reference)}&limit=1`,
    );
    const order = orders[0];
    if (!order) {
      return NextResponse.json({ error: "Checkout was not found." }, { status: 404 });
    }

    const verified = await paystackRequest<PaystackTransaction>(
      `/transaction/verify/${encodeURIComponent(reference)}`,
    );
    const email = verified.customer?.email?.trim().toLowerCase();
    if (
      verified.status !== "success"
      || verified.reference !== order.reference
      || verified.amount !== order.amount
      || verified.currency !== order.currency
      || email !== order.email
    ) {
      return NextResponse.json({ error: "Payment is not confirmed yet. If you have paid, retry in a moment." }, { status: 409 });
    }

    const generatedKey = `DS-${randomBytes(18).toString("hex").toUpperCase()}`;
    const results = await supabaseRpc<FulfillmentResult[]>("fulfill_disputeshield_paystack_order", {
      p_reference: order.reference,
      p_email: order.email,
      p_amount: verified.amount,
      p_currency: verified.currency,
      p_key_code: generatedKey,
      p_customer_code: verified.customer?.customer_code ?? null,
      p_subscription_code: verified.subscription?.subscription_code ?? null,
      p_email_token: verified.subscription?.email_token ?? null,
      p_next_payment_date: verified.subscription?.next_payment_date ?? null,
    });
    const result = results[0];
    if (!result?.ok || !result.key_code || !result.expires_at) {
      return NextResponse.json({ error: result?.error || "Unable to activate this subscription." }, { status: 409 });
    }

    return NextResponse.json(
      { ok: true, keyCode: result.key_code, expiresAt: result.expires_at, tier: result.tier },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("DisputeShield Paystack payment verification failed:", error);
    return NextResponse.json({ error: "Payment verification is temporarily unavailable. Please retry." }, { status: 503 });
  }
}
