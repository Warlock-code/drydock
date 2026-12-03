import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { DISPUTESHIELD_PRICING, type DisputeShieldPlanId } from "@/lib/disputeshield-pricing";
import { getSupabaseConfig, isJsonRecord, paystackRequest, supabaseRpc } from "@/lib/paystack-server";

type PaystackPlan = {
  plan_code: string;
  amount: number;
  currency: string;
  interval: string;
};

type ReservationResult = {
  reserved: boolean;
  error: string | null;
};

type InitializeResult = {
  authorization_url: string;
  reference: string;
};

function validEmail(value: string) {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid checkout request." }, { status: 400 });
  }

  if (!isJsonRecord(payload)) {
    return NextResponse.json({ error: "Invalid checkout request." }, { status: 400 });
  }

  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const tier = typeof payload.tier === "string" ? payload.tier : "";
  if (!validEmail(email) || !Object.prototype.hasOwnProperty.call(DISPUTESHIELD_PRICING, tier)) {
    return NextResponse.json({ error: "Enter a valid email and choose an available plan." }, { status: 400 });
  }

  const planId = tier as DisputeShieldPlanId;
  const plan = DISPUTESHIELD_PRICING[planId];
  const planCode = process.env[plan.planCodeEnv]?.trim();
  const siteUrl = process.env.SITE_URL?.trim();
  if (!planCode || !siteUrl) {
    return NextResponse.json({ error: "Paystack checkout is not configured." }, { status: 503 });
  }

  let origin: URL;
  try {
    origin = new URL(siteUrl);
  } catch {
    return NextResponse.json({ error: "Paystack checkout is not configured correctly." }, { status: 503 });
  }
  if (origin.protocol !== "https:" && origin.hostname !== "localhost" && origin.hostname !== "127.0.0.1") {
    return NextResponse.json({ error: "Paystack checkout requires a secure site URL." }, { status: 503 });
  }

  const amount = plan.amountGhs * 100;
  const reference = `DS-${randomUUID()}`;
  const reservationExpiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();

  try {
    const providerPlan = await paystackRequest<PaystackPlan>(`/plan/${encodeURIComponent(planCode)}`);
    if (
      providerPlan.plan_code !== planCode
      || providerPlan.amount !== amount
      || providerPlan.currency !== "GHS"
      || providerPlan.interval !== plan.interval
    ) {
      console.error("DisputeShield Paystack plan configuration mismatch:", {
        planId,
        planCode: providerPlan.plan_code,
        amount: providerPlan.amount,
        currency: providerPlan.currency,
        interval: providerPlan.interval,
      });
      return NextResponse.json({ error: "This plan is temporarily unavailable. Please contact Drydock." }, { status: 503 });
    }

    const reservationRows = await supabaseRpc<ReservationResult[]>("reserve_disputeshield_paystack_order", {
      p_reference: reference,
      p_email: email,
      p_tier: planId,
      p_amount: amount,
      p_currency: "GHS",
      p_plan_code: planCode,
      p_reservation_expires_at: reservationExpiresAt,
    });
    const reservation = reservationRows[0];
    if (!reservation?.reserved) {
      return NextResponse.json(
        { error: reservation?.error || "Unable to reserve this checkout. Please try again." },
        { status: 409 },
      );
    }

    const callbackUrl = new URL("/tools/disputeshield/checkout", origin).toString();
    const initialized = await paystackRequest<InitializeResult>("/transaction/initialize", {
      method: "POST",
      body: JSON.stringify({
        email,
        amount,
        currency: "GHS",
        reference,
        plan: planCode,
        callback_url: callbackUrl,
        metadata: { order_reference: reference, tier: planId },
      }),
    });

    if (initialized.reference !== reference || !initialized.authorization_url) {
      throw new Error("Paystack returned an invalid checkout response.");
    }

    return NextResponse.json(
      { ok: true, authorizationUrl: initialized.authorization_url, reference },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("DisputeShield Paystack checkout initialization failed:", error);
    try {
      const { url, key } = getSupabaseConfig();
      const release = await fetch(
        `${url}/rest/v1/paystack_orders?reference=eq.${encodeURIComponent(reference)}&status=eq.pending`,
        {
          method: "PATCH",
          headers: {
            apikey: key,
            Authorization: `Bearer ${key}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: "failed" }),
          cache: "no-store",
        },
      );
      if (!release.ok) {
        console.error("Could not release failed Paystack checkout reservation:", release.status, await release.text());
      }
    } catch (releaseError) {
      console.error("Could not release failed Paystack checkout reservation:", releaseError);
    }
    return NextResponse.json({ error: "Unable to start checkout. Please try again later." }, { status: 503 });
  }
}
