import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { isJsonRecord, paystackRequest, supabaseRest, supabaseRpc } from "@/lib/paystack-server";

type AccessRecord = {
  key_code: string;
  status: string;
  payment_provider: string | null;
  paystack_order_reference: string | null;
  paystack_subscription_code: string | null;
  paystack_email_token: string | null;
};

type OrderStatus = {
  status: string;
};

export async function POST(request: Request) {
  if (!await isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const keyCode = isJsonRecord(payload) && typeof payload.keyCode === "string"
    ? payload.keyCode.trim().toUpperCase()
    : "";
  if (!/^DS-[A-F0-9]{36}$/.test(keyCode)) {
    return NextResponse.json({ error: "A valid DisputeShield key is required." }, { status: 400 });
  }

  try {
    let renewalStopped = false;
    const records = await supabaseRest<AccessRecord[]>(
      `access_keys?select=key_code,status,payment_provider,paystack_order_reference,paystack_subscription_code,paystack_email_token&key_code=eq.${encodeURIComponent(keyCode)}&limit=1`,
    );
    const record = records[0];
    if (!record || record.status === "revoked") {
      return NextResponse.json({ error: "Active access key was not found." }, { status: 404 });
    }

    if (record.payment_provider === "paystack" && record.paystack_subscription_code) {
      let alreadyNonRenewing = false;
      if (record.paystack_order_reference) {
        const orders = await supabaseRest<OrderStatus[]>(
          `paystack_orders?select=status&reference=eq.${encodeURIComponent(record.paystack_order_reference)}&limit=1`,
        );
        alreadyNonRenewing = ["non_renewing", "failed", "expired"].includes(orders[0]?.status || "");
      }

      if (!alreadyNonRenewing) {
        if (!record.paystack_email_token) {
          return NextResponse.json({
            error: "Paystack cancellation details are missing. Reconcile this subscription in Paystack before revoking its access.",
          }, { status: 409 });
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
        renewalStopped = true;
      }
    } else if (record.payment_provider === "paystack") {
      return NextResponse.json({
        error: "This Paystack key has no linked subscription. Reconcile its billing status before revoking access.",
      }, { status: 409 });
    }

    const updated = await supabaseRest<Array<{ key_code: string }>>(
      `access_keys?key_code=eq.${encodeURIComponent(keyCode)}&status=neq.revoked&select=key_code`,
      {
        method: "PATCH",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify({ status: "revoked" }),
      },
    );
    if (!updated[0]) {
      return NextResponse.json({ error: "Access key could not be revoked." }, { status: 409 });
    }

    return NextResponse.json({ ok: true, keyCode, renewalStopped }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Admin access-key revocation failed:", error);
    return NextResponse.json({ error: "Unable to revoke this key. Check Paystack and Supabase, then retry." }, { status: 503 });
  }
}
