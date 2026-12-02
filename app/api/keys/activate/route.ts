import { NextResponse } from "next/server";
import { supabaseRest } from "@/lib/paystack-server";

type ActivationResult = {
  valid: boolean;
  error: string | null;
  key_code: string | null;
  expires_at: string | null;
};

type AccessMetadata = {
  tier: string | null;
  payment_provider: string | null;
  paystack_order_reference: string | null;
};

type PaystackOrderStatus = {
  status: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (!isRecord(payload)) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const keyCode = typeof payload.keyCode === "string" ? payload.keyCode.trim().toUpperCase() : "";
  if (!keyCode || keyCode.length > 128) {
    return NextResponse.json({ error: "Access key is required" }, { status: 400 });
  }

  const supabaseUrl = process.env.SUPABASE_URL?.trim().replace(/^["']|["']$/g, "").replace(/\/+$/, "");
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim().replace(/^["']|["']$/g, "");
  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json({ error: "Access key verification is not configured" }, { status: 503 });
  }

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/rpc/activate_disputeshield_key`, {
      method: "POST",
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ p_key_code: keyCode }),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("DisputeShield key activation RPC failed:", response.status, await response.text());
      return NextResponse.json({ error: "Unable to verify access key" }, { status: 503 });
    }

    const results = (await response.json()) as ActivationResult[];
    const result = results[0];
    if (!result) {
      return NextResponse.json({ error: "Access key verification returned no result" }, { status: 503 });
    }

    if (!result.valid || !result.key_code || !result.expires_at) {
      const error = result.error || "Invalid or revoked access key";
      const status = error.includes("expired") || error.includes("All 10") ? 403 : 404;
      return NextResponse.json({ error }, { status });
    }

    const accessRows = await supabaseRest<AccessMetadata[]>(
      `access_keys?select=tier,payment_provider,paystack_order_reference&key_code=eq.${encodeURIComponent(result.key_code)}&limit=1`,
    );
    const access = accessRows[0];
    let subscriptionStatus = "";
    if (access?.payment_provider === "paystack" && access.paystack_order_reference) {
      const orders = await supabaseRest<PaystackOrderStatus[]>(
        `paystack_orders?select=status&reference=eq.${encodeURIComponent(access.paystack_order_reference)}&limit=1`,
      );
      subscriptionStatus = orders[0]?.status || "";
    }

    return NextResponse.json({
      valid: true,
      keyCode: result.key_code,
      expiresAt: result.expires_at,
      tier: access?.tier || "",
      paymentProvider: access?.payment_provider || "",
      subscriptionStatus,
    });
  } catch (error) {
    console.error("DisputeShield key activation failed:", error);
    return NextResponse.json({ error: "Unable to verify access key" }, { status: 503 });
  }
}
