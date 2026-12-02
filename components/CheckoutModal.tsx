"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { DISPUTESHIELD_PRICING, getUsdEstimate, type DisputeShieldPlanId } from "@/lib/disputeshield-pricing";

type CheckoutModalProps = {
  open: boolean;
  onClose: () => void;
  plan: DisputeShieldPlanId;
  remaining: number | null;
};

export default function CheckoutModal({ open, onClose, plan: planId, remaining }: CheckoutModalProps) {
  const [buyerEmail, setBuyerEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const plan = DISPUTESHIELD_PRICING[planId];

  if (!open) return null;

  async function startCheckout(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/paystack/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: buyerEmail, tier: planId }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok || typeof result.authorizationUrl !== "string") {
        throw new Error(result?.error || "Unable to start Paystack checkout.");
      }

      window.location.assign(result.authorizationUrl);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to start checkout.");
      setSubmitting(false);
    }
  }

  const isFounderSoldOut = planId === "founder" && remaining === 0;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-3 backdrop-blur-sm md:items-center" role="dialog" aria-modal="true" aria-label="Paystack subscription checkout">
      <div className="max-h-[calc(100vh-24px)] w-full max-w-lg overflow-y-auto rounded-xl border border-[#333338] bg-[#111113] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] text-[#10B981]">PAYSTACK SUBSCRIPTION // {plan.name.toUpperCase()}</p>
            <h2 className="mt-2 text-xl font-semibold">Start secure checkout</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#222226] text-[#8E8E93] hover:text-white">
            <X size={15} strokeWidth={1.5} />
          </button>
        </div>

        <div className="mt-6 rounded-lg border border-[#222226] bg-[#09090B] p-4">
          <p className="text-sm font-semibold">{plan.name} · GHS {plan.amountGhs.toLocaleString("en-GH")} {plan.intervalLabel}</p>
          <p className="mt-1 text-xs text-[#8E8E93]">Approximately US${getUsdEstimate(plan.amountGhs)} at GHS 12 / USD. Your card is charged in GHS; your bank may convert it to your local currency.</p>
          <p className="mt-3 text-xs leading-5 text-[#B3B3B8]">
            This is a recurring subscription. You can cancel renewal after checkout; access continues through the period you have paid for.
          </p>
          {planId === "founder" && (
            <p className="mt-3 font-mono text-[9px] text-[#10B981]">
              {remaining === null ? "10 TOTAL FOUNDING SUBSCRIPTIONS // AVAILABILITY CONFIRMED AT CHECKOUT" : `${remaining} OF 10 FOUNDING SUBSCRIPTIONS REMAIN`}
            </p>
          )}
        </div>

        <form onSubmit={startCheckout} className="mt-5 grid gap-3">
          <label className="text-[11px] text-[#B3B3B8]">
            Subscription email
            <input
              required
              type="email"
              maxLength={254}
              value={buyerEmail}
              onChange={(event) => setBuyerEmail(event.target.value)}
              placeholder="you@company.com"
              className="mt-2 h-11 w-full border border-[#222226] bg-[#09090B] px-3 text-sm text-[#FAFAFA] placeholder:text-[#5F5F66]"
            />
          </label>
          {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
          <button
            type="submit"
            disabled={submitting || isFounderSoldOut}
            className="mt-1 h-11 rounded-lg bg-[#FAFAFA] text-sm font-semibold text-[#09090B] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isFounderSoldOut ? "Founder subscriptions sold out" : submitting ? "Connecting to Paystack..." : "Continue to Paystack"}
          </button>
          <p className="text-center text-[10px] leading-5 text-[#77777F]">
            Paystack handles card details. Drydock never receives or stores your card number or security code.
          </p>
        </form>
      </div>
    </div>
  );
}
