import { NextResponse } from "next/server";
import { isJsonRecord, paystackRequest, supabaseRest, supabaseRpc } from "@/lib/paystack-server";

type AccessRecord = {
  status: string;
  expires_at: string | null;
  payment_provider: string | null;
  paystack_order_reference: string | null;
  paystack_subscription_code: string | null;
  paystack_email_token: string | null;
};

type SubscriptionStatus = {
  status: string;
};

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Access key is required." }, { status: 400 });
  }

  const keyCode = isJsonRecord(payload) && typeof payload.accessKey === "string"
    ? payload.accessKey.trim().toUpperCase()
    : "";
  if (!keyCode || keyCode.length > 128) {
    return NextResponse.json({ error: "Access key is required." }, { status: 400 });
  }

  try {
    const records = await supabaseRest<AccessRecord[]>(
      `access_keys?select=status,expires_at,payment_provider,paystack_order_reference,paystack_subscription_code,paystack_email_token&key_code=eq.${encodeURIComponent(keyCode)}&limit=1`,
    );
    const record = records[0];
    if (!record || record.status !== "active" || record.payment_provider !== "paystack") {
      return NextResponse.json({ error: "No active Paystack subscription was found for this key." }, { status: 404 });
    }
    if (!record.paystack_subscription_code || !record.paystack_email_token) {
      return NextResponse.json({ error: "Subscription cancellation details are not available yet. Please retry shortly." }, { status: 409 });
    }

    if (record.paystack_order_reference) {
      const orders = await supabaseRest<SubscriptionStatus[]>(
        `paystack_orders?select=status&reference=eq.${encodeURIComponent(record.paystack_order_reference)}&limit=1`,
      );
      if (orders[0]?.status === "non_renewing") {
        return NextResponse.json({ ok: true, expiresAt: record.expires_at }, {
          headers: { "Cache-Control": "no-store" },
        });
      }
    }

    await paystackRequest("/subscription/disable", {
      method: "POST",
      body: JSON.stringify({
        code: record.paystack_subscription_code,
        token: record.paystack_email_token,
      }),
    });

    await supabaseRpc("set_disputeshield_paystack_subscription_status", {
      p_subscription_code: record.paystack_subscription_code,
      p_status: "non_renewing",
    });

    return NextResponse.json(
      { ok: true, expiresAt: record.expires_at },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("DisputeShield Paystack cancellation failed:", error);
    return NextResponse.json({ error: "Unable to cancel the subscription. Please try again or contact Drydock." }, { status: 503 });
  }
}
