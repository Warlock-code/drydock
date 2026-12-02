"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

type CheckoutResult = {
  keyCode: string;
  expiresAt: string;
  tier: string;
};

export default function DisputeShieldCheckoutPage() {
  const [reference] = useState(() => {
    if (typeof window === "undefined") return "";
    const params = new URLSearchParams(window.location.search);
    return params.get("reference") || params.get("trxref") || "";
  });
  const [result, setResult] = useState<CheckoutResult | null>(null);
  const [error, setError] = useState(reference ? "" : "The Paystack return did not include a checkout reference.");
  const [checking, setChecking] = useState(Boolean(reference));
  const [copied, setCopied] = useState(false);

  const verifyPayment = useCallback(async (checkoutReference: string) => {
    try {
      const response = await fetch("/api/paystack/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reference: checkoutReference }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.ok || typeof data.keyCode !== "string" || typeof data.expiresAt !== "string") {
        throw new Error(data?.error || "Unable to verify this payment yet.");
      }

      window.localStorage.setItem("drydock_ds_unlocked", "true");
      window.localStorage.setItem("drydock_ds_access_key", data.keyCode);
      window.localStorage.setItem("drydock_ds_expires_at", data.expiresAt);
      window.localStorage.setItem("drydock_ds_payment_provider", "paystack");
      window.localStorage.setItem("drydock_ds_tier", data.tier || "");
      setResult({ keyCode: data.keyCode, expiresAt: data.expiresAt, tier: data.tier || "subscription" });
    } catch (verificationError) {
      setError(verificationError instanceof Error ? verificationError.message : "Unable to verify this payment yet.");
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    if (!reference) return;
    const timer = window.setTimeout(() => {
      void verifyPayment(reference);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [reference, verifyPayment]);

  function retryVerification() {
    setChecking(true);
    setError("");
    void verifyPayment(reference);
  }

  async function copyKey() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.keyCode);
      setCopied(true);
    } catch {
      setError("Could not copy the key. Select and copy it manually.");
    }
  }

  return (
    <main className="grid-background min-h-[calc(100vh-128px)]">
      <section className="mx-auto max-w-2xl px-5 py-20 md:px-8 md:py-28">
        <p className="font-mono text-[10px] tracking-[0.14em] text-[#10B981]">DISPUTESHIELD // PAYSTACK CHECKOUT</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">Subscription confirmation</h1>

        {checking && (
          <div className="mt-8 rounded-xl border border-[#222226] bg-[#111113] p-6 text-sm text-[#B3B3B8]" role="status">
            Confirming the payment directly with Paystack. Keep this page open for a moment.
          </div>
        )}

        {!checking && error && (
          <div className="mt-8 rounded-xl border border-red-500/30 bg-[#111113] p-6">
            <p className="text-sm leading-6 text-red-300" role="alert">{error}</p>
            {reference && (
              <button
                type="button"
                onClick={retryVerification}
                className="mt-5 h-10 rounded-lg border border-[#333338] px-4 text-xs font-semibold hover:border-[#4A4A50]"
              >
                Retry verification
              </button>
            )}
            <p className="mt-5 text-xs leading-5 text-[#8E8E93]">
              If your bank shows a charge, do not pay again. Contact <a className="text-[#10B981] hover:underline" href="https://x.com/_drydock" target="_blank" rel="noopener noreferrer">@_drydock on X</a> with your checkout reference.
            </p>
          </div>
        )}

        {!checking && result && (
          <div className="mt-8 rounded-xl border border-[#10B981]/30 bg-[#111113] p-6">
            <p className="font-mono text-[10px] text-[#10B981]">PAYMENT VERIFIED // {result.tier.toUpperCase()}</p>
            <h2 className="mt-3 text-xl font-semibold">Your access is ready</h2>
            <p className="mt-2 text-sm leading-6 text-[#B3B3B8]">
              Your subscription is active through {new Date(result.expiresAt).toLocaleDateString()}. Save this access key; it is also stored in this browser.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 rounded-lg border border-[#222226] bg-[#09090B] p-4">
              <code className="min-w-0 flex-1 break-all font-mono text-sm text-[#10B981]">{result.keyCode}</code>
              <button type="button" onClick={() => void copyKey()} className="h-9 rounded-md border border-[#333338] px-3 text-xs font-semibold">
                {copied ? "Copied" : "Copy key"}
              </button>
            </div>
            <p className="mt-4 text-xs leading-5 text-[#8E8E93]">
              No key email is sent automatically. Keep the key somewhere safe. You can cancel renewal from the DisputeShield page while signed in on this browser.
            </p>
            <Link href="/tools/disputeshield" className="mt-6 inline-flex h-10 items-center rounded-lg bg-[#FAFAFA] px-4 text-xs font-semibold text-[#09090B]">
              Open DisputeShield
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
