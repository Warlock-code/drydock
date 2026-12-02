"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, FileText, ShieldCheck } from "lucide-react";
import CheckoutModal from "@/components/CheckoutModal";
import { DISPUTESHIELD_PRICING, getUsdEstimate, type DisputeShieldPlanId } from "@/lib/disputeshield-pricing";

export default function DisputeShieldPage() {
  const [checkout, setCheckout] = useState<DisputeShieldPlanId | null>(null);
  const [generating, setGenerating] = useState(false);
  const [status, setStatus] = useState("");
  const [accessKey, setAccessKey] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [expiresAt, setExpiresAt] = useState("");
  const [paymentProvider, setPaymentProvider] = useState("");
  const [subscriptionStatus, setSubscriptionStatus] = useState("");
  const [cancelling, setCancelling] = useState(false);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [form, setForm] = useState({
    storeName: "",
    orderId: "",
    transactionAmount: "",
    disputeReason: "",
    customerEmail: "",
    ipAddress: "",
    avsCvcMatch: "",
    carrierAndTracking: "",
    deliveryStatus: "",
    policySummary: "",
  });

  const inputClass = "mt-2 h-11 w-full border border-[#222226] bg-[#09090B] px-3 text-sm text-[#FAFAFA] placeholder:text-[#5F5F66]";
  const labelClass = "text-[11px] font-medium text-[#B3B3B8]";

  useEffect(() => {
    async function loadAccessState() {
      try {
        const spotsResponse = await fetch("/api/disputes/spots", { cache: "no-store" });
        if (spotsResponse.ok) {
          const spots = await spotsResponse.json() as { remaining: number };
          setRemaining(spots.remaining);
        } else {
          setRemaining(null);
          setStatus("Founding pass availability is temporarily unavailable.");
        }
      } catch (error) {
        console.error("Could not load DisputeShield pass availability:", error);
        setRemaining(null);
        setStatus("Founding pass availability is temporarily unavailable.");
      }

      const storedKey = window.localStorage.getItem("drydock_ds_access_key");
      if (!storedKey) return;

      try {
        const response = await fetch("/api/keys/activate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ keyCode: storedKey }),
        });
        const data = await response.json().catch(() => null);

        if (response.status === 503) {
          setStatus(data?.error || "Access key verification is temporarily unavailable.");
          return;
        }

        if (response.ok && data?.valid && data.expiresAt) {
          window.localStorage.setItem("drydock_ds_unlocked", "true");
          window.localStorage.setItem("drydock_ds_expires_at", data.expiresAt);
          window.localStorage.setItem("drydock_ds_payment_provider", data.paymentProvider || "");
          window.localStorage.setItem("drydock_ds_tier", data.tier || "");
          setPaymentProvider(data.paymentProvider || "");
          setSubscriptionStatus(data.subscriptionStatus || "");
          setUnlocked(true);
          setExpiresAt(data.expiresAt);
        } else {
          window.localStorage.removeItem("drydock_ds_unlocked");
          window.localStorage.removeItem("drydock_ds_access_key");
          window.localStorage.removeItem("drydock_ds_expires_at");
          setUnlocked(false);
          setExpiresAt("");
          setStatus(data?.error || "Your access key is no longer active.");
        }
      } catch (error) {
        console.error("Could not verify the saved DisputeShield access key:", error);
        setUnlocked(false);
        setStatus("Access key verification is temporarily unavailable.");
      }
    }

    loadAccessState();
  }, []);

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function loadSample() {
    setForm({
      storeName: "Northstar Supply Co.",
      orderId: "ORD-8841",
      transactionAmount: "$248.00",
      disputeReason: "Merchandise/Services Not Received",
      customerEmail: "customer@example.com",
      ipAddress: "203.0.113.42",
      avsCvcMatch: "AVS Y - matched / CVC M - matched",
      carrierAndTracking: "UPS // 1Z8841EXAMPLE",
      deliveryStatus: "Delivered - signed by recipient",
      policySummary: "Orders ship within 2 business days. Delivery is confirmed by carrier proof. Refund requests are accepted within 30 days of delivery.",
    });
    setStatus("Sample dispute loaded.");
  }

  async function generateDossier(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const isUnlocked = window.localStorage.getItem("drydock_ds_unlocked") === "true";
    const storedAccessKey = window.localStorage.getItem("drydock_ds_access_key");
    if (!isUnlocked || !storedAccessKey) {
      setCheckout(remaining === 0 ? "standard" : "founder");
      return;
    }

    setGenerating(true);
    setStatus("");

    try {
      const response = await fetch("/api/disputes/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          accessKey: storedAccessKey,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        if (response.status === 401 || response.status === 403) {
          window.localStorage.removeItem("drydock_ds_unlocked");
          window.localStorage.removeItem("drydock_ds_access_key");
          window.localStorage.removeItem("drydock_ds_expires_at");
          setUnlocked(false);
          setExpiresAt("");
        }
        throw new Error(data?.error || "Unable to generate dossier.");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `DisputeShield-${form.orderId.replace(/[^A-Za-z0-9_-]+/g, "-")}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      setStatus("Dossier generated and downloaded.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to generate dossier.");
    } finally {
      setGenerating(false);
    }
  }

  async function unlockDisputeShield() {
    if (!accessKey.trim()) {
      setStatus("Enter an access key.");
      return;
    }

    try {
      const response = await fetch("/api/keys/activate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyCode: accessKey }),
      });
      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.valid) {
        if (response.status === 403 || response.status === 404) {
          window.localStorage.removeItem("drydock_ds_unlocked");
          window.localStorage.removeItem("drydock_ds_access_key");
          window.localStorage.removeItem("drydock_ds_expires_at");
          setUnlocked(false);
          setExpiresAt("");
        }
        setStatus(data?.error || "Invalid or revoked access key");
        return;
      }

      window.localStorage.setItem("drydock_ds_unlocked", "true");
      window.localStorage.setItem("drydock_ds_access_key", data.keyCode);
      window.localStorage.setItem("drydock_ds_expires_at", data.expiresAt);
      window.localStorage.setItem("drydock_ds_payment_provider", data.paymentProvider || "");
      window.localStorage.setItem("drydock_ds_tier", data.tier || "");
      setPaymentProvider(data.paymentProvider || "");
      setSubscriptionStatus(data.subscriptionStatus || "");
      setUnlocked(true);
      setExpiresAt(data.expiresAt);
      setAccessKey("");
      setStatus("Subscription access unlocked. Unlimited dossiers enabled while your paid period is active.");

      const spotsResponse = await fetch("/api/disputes/spots", { cache: "no-store" });
      if (spotsResponse.ok) {
        const spots = await spotsResponse.json() as { remaining: number };
        setRemaining(spots.remaining);
      }
    } catch (error) {
      console.error("DisputeShield access key verification failed:", error);
      setStatus("Unable to verify access key. Please try again.");
    }
  }

  async function cancelSubscription() {
    const storedKey = window.localStorage.getItem("drydock_ds_access_key");
    if (!storedKey) {
      setStatus("Unlock your subscription key before cancelling renewal.");
      return;
    }

    setCancelling(true);
    setStatus("");
    try {
      const response = await fetch("/api/paystack/cancel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessKey: storedKey }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.ok) {
        throw new Error(data?.error || "Unable to cancel subscription renewal.");
      }
      setStatus("Renewal cancelled. Your access remains available until the paid-through date.");
      setSubscriptionStatus("non_renewing");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to cancel subscription renewal.");
    } finally {
      setCancelling(false);
    }
  }

  return (
    <>
      <section className="grid-background border-b border-[#222226]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] text-[#8E8E93]">01 // DISPUTESHIELD</span>
            <span className="rounded-md border border-[#10B981]/30 px-2 py-1 font-mono text-[9px] text-[#10B981]">SHIPPING NOW</span>
          </div>
          <h1 className="mt-7 max-w-5xl text-5xl font-semibold leading-[1.02] tracking-[-0.05em] md:text-7xl">Turn chargeback evidence into a clearer rebuttal draft.</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-[#8E8E93] md:text-lg">Manually enter order, payment, delivery, and policy details. DisputeShield assembles them into a structured six-page PDF for you to review and complete.</p>
          <p className="mt-5 max-w-3xl border-l border-[#10B981]/50 pl-4 text-sm leading-6 text-[#C9C9CE]">
            Founding subscription: GHS 4,800 every six months (about US$400 at GHS 12/USD), with no percentage of recovered disputes. The PDF is a draft, not a network-compliance guarantee or a promise of winning.
          </p>
        </div>
      </section>

      <section id="sample-dossier" className="border-b border-[#222226] bg-[#09090B]">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#10B981]">PRODUCT PREVIEW // SYNTHETIC SAMPLE DATA</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">See the dossier before you use the generator.</h2>
              <p className="mt-3 text-sm leading-6 text-[#8E8E93]">
                This example shows the six-page format. Its order, merchant, and evidence are illustrative; real outcomes depend on the merchant’s records and the issuer’s review.
              </p>
            </div>
            <a
              href="/disputeshield-sample-dossier.pdf"
              download
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg border border-[#333338] px-4 text-sm font-medium transition hover:border-[#55555D]"
            >
              Download sample PDF
            </a>
          </div>
          <iframe
            title="Preview of the six-page DisputeShield sample dossier"
            src="/disputeshield-sample-dossier.pdf#view=FitH"
            className="mt-7 h-[520px] w-full rounded-xl border border-[#333338] bg-white md:h-[760px]"
            loading="lazy"
          />
          <p className="mt-3 text-xs leading-5 text-[#77777F]">
            DisputeShield assembles a document from the details provided; review and verify all evidence before submitting it to a bank.
          </p>
        </div>
      </section>

      <section className="border-b border-[#222226]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
          <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E8E93]">PROBLEM / SOLUTION</p>
          <div className="mt-6 grid overflow-hidden rounded-xl border border-[#222226] md:grid-cols-2">
            <article className="border-b border-[#222226] p-6 md:border-b-0 md:border-r md:p-8">
              <p className="font-mono text-[10px] text-[#F59E0B]">BEFORE // MANUAL SCRAMBLE</p>
              <h2 className="mt-5 text-2xl font-semibold">Evidence scattered across tools.</h2>
              <ul className="mt-6 space-y-3 text-sm text-[#8E8E93]">
                <li>Find the order, payment, and delivery records</li>
                <li>Collect customer and policy details</li>
                <li>Prepare a clear summary for your own review</li>
              </ul>
            </article>
            <article className="bg-[#111113] p-6 md:p-8">
              <p className="font-mono text-[10px] text-[#10B981]">AFTER // DOCUMENT ASSEMBLY</p>
              <h2 className="mt-5 text-2xl font-semibold">A structured draft to review.</h2>
              <ul className="mt-6 space-y-3 text-sm text-[#8E8E93]">
                {["Enter details in one form", "Consistent six-page layout", "Checklist for original supporting records", "Review and submit through your processor"].map((item) => (
                  <li key={item} className="flex items-center gap-2"><Check size={14} strokeWidth={1.5} className="text-[#10B981]" /> {item}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="border-b border-[#222226]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
          <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E8E93]">WORKFLOW // LIVE SCHEMATIC</p>
          <div className="mt-6 grid items-stretch gap-3 lg:grid-cols-[1fr_56px_1fr_56px_1fr]">
            <div className="rounded-xl border border-[#222226] bg-[#111113] p-5">
              <p className="font-mono text-[9px] text-[#8E8E93]">01 // INPUT PAYLOAD</p>
              <div className="mt-5 rounded-lg border border-[#222226] bg-[#09090B] p-4 font-mono text-[10px] leading-5 text-[#8E8E93]">
                {"{"}<br />&nbsp;&nbsp;&quot;store&quot;: &quot;Northstar&quot;,<br />&nbsp;&nbsp;&quot;order&quot;: &quot;ORD-8841&quot;,<br />&nbsp;&nbsp;&quot;tracking&quot;: &quot;UPS // ...&quot;,<br />&nbsp;&nbsp;&quot;entered_by&quot;: &quot;merchant&quot;<br />{"}"}
              </div>
            </div>
            <div className="hidden items-center justify-center lg:flex"><ArrowRight size={17} strokeWidth={1.5} className="text-[#5F5F66]" /></div>
            <div className="rounded-xl border border-[#222226] bg-[#111113] p-5">
              <p className="font-mono text-[9px] text-[#8E8E93]">02 // DOCUMENT ASSEMBLY</p>
              <div className="mt-5 grid h-32 place-items-center rounded-lg border border-[#222226] bg-[#09090B]"><ShieldCheck size={34} strokeWidth={1.5} className="text-[#10B981]" /></div>
            </div>
            <div className="hidden items-center justify-center lg:flex"><ArrowRight size={17} strokeWidth={1.5} className="text-[#5F5F66]" /></div>
            <div className="rounded-xl border border-[#222226] bg-[#111113] p-5">
              <p className="font-mono text-[9px] text-[#8E8E93]">03 // OUTPUT DOSSIER</p>
              <div className="mt-5 flex h-32 items-center gap-4 rounded-lg border border-[#222226] bg-[#09090B] px-5">
                <FileText size={28} strokeWidth={1.5} />
                <div><p className="text-xs font-semibold">Evidence-summary.pdf</p><p className="mt-1 font-mono text-[9px] text-[#8E8E93]">6 PAGES // REVIEW DRAFT</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#222226] bg-[#09090B]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#10B981]">CUSTOM DOSSIER GENERATOR // ACCESS PASS REQUIRED</p>
              <span className="mt-4 inline-flex rounded-md border border-[#10B981]/30 px-3 py-2 font-mono text-[9px] text-[#10B981]">
                {remaining === null ? "FOUNDING AVAILABILITY CHECK UNAVAILABLE" : `${remaining} OF 10 FOUNDING SUBSCRIPTIONS LEFT`}
              </span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">Live Dispute Dossier Generator</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#8E8E93]">Assemble the details you enter into a review draft. There are no Stripe or Shopify integrations, and the PDF does not include or verify source evidence.</p>
            </div>
            <button type="button" onClick={loadSample} className="h-10 rounded-lg border border-[#333338] bg-[#111113] px-4 text-xs font-semibold hover:border-[#4A4A50]">
              Load Sample Dispute
            </button>
          </div>

          <form onSubmit={generateDossier} className="mt-8 grid gap-3 rounded-xl border border-[#222226] bg-[#111113] p-5 md:grid-cols-2 md:p-7">
            <p className="md:col-span-2 text-xs leading-5 text-[#8E8E93]">
              Generator fields are processed to build your PDF and are not saved to the Drydock database. Do not enter a full card number or CVC value; use only the processor&apos;s match result. Review every field and attach original records yourself.
            </p>
            <label className={labelClass}>
              Store name
              <input className={inputClass} required maxLength={60} value={form.storeName} onChange={(event) => updateField("storeName", event.target.value)} placeholder="Northstar Supply Co." />
            </label>
            <label className={labelClass}>
              Order ID
              <input className={inputClass} required maxLength={40} value={form.orderId} onChange={(event) => updateField("orderId", event.target.value)} placeholder="ORD-8841" />
            </label>
            <label className={labelClass}>
              Transaction amount
              <input className={inputClass} required maxLength={30} value={form.transactionAmount} onChange={(event) => updateField("transactionAmount", event.target.value)} placeholder="$248.00" />
            </label>
            <label className={labelClass}>
              Dispute reason
              <input className={inputClass} required maxLength={80} value={form.disputeReason} onChange={(event) => updateField("disputeReason", event.target.value)} placeholder="Merchandise/Services Not Received" />
            </label>
            <label className={labelClass}>
              Customer email
              <input className={inputClass} required maxLength={254} type="email" value={form.customerEmail} onChange={(event) => updateField("customerEmail", event.target.value)} placeholder="customer@example.com" />
            </label>
            <label className={labelClass}>
              IP address
              <input className={inputClass} required maxLength={64} value={form.ipAddress} onChange={(event) => updateField("ipAddress", event.target.value)} placeholder="203.0.113.42" />
            </label>
            <label className={labelClass}>
              AVS / CVC response (never the CVC itself)
              <input className={inputClass} required maxLength={60} value={form.avsCvcMatch} onChange={(event) => updateField("avsCvcMatch", event.target.value)} placeholder="AVS Y - matched / CVC M - matched" />
            </label>
            <label className={labelClass}>
              Carrier and tracking
              <input className={inputClass} required maxLength={60} value={form.carrierAndTracking} onChange={(event) => updateField("carrierAndTracking", event.target.value)} placeholder="UPS // 1Z8841EXAMPLE" />
            </label>
            <label className={`md:col-span-2 ${labelClass}`}>
              Delivery status
              <input className={inputClass} required maxLength={100} value={form.deliveryStatus} onChange={(event) => updateField("deliveryStatus", event.target.value)} placeholder="Delivered - signed by recipient" />
            </label>
            <label className={`md:col-span-2 ${labelClass}`}>
              Policy summary
              <textarea className="mt-2 min-h-28 w-full resize-y border border-[#222226] bg-[#09090B] px-3 py-3 text-sm text-[#FAFAFA] placeholder:text-[#5F5F66]" required maxLength={400} value={form.policySummary} onChange={(event) => updateField("policySummary", event.target.value)} placeholder="Describe shipping, delivery, return, and refund terms..." />
            </label>
            <div className="mt-2 flex flex-col gap-3 md:col-span-2 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-mono text-[9px] text-[#8E8E93]" aria-live="polite">
                  {status || (unlocked
                    ? `ACTIVE UNTIL ${expiresAt ? new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "UTC" }).format(new Date(expiresAt)).toUpperCase() : "VERIFIED"}`
                    : "CUSTOM GENERATION REQUIRES AN ACTIVE ACCESS KEY")}
                </p>
                <div className="mt-3 flex max-w-lg items-end gap-2">
                  <label className="min-w-0 flex-1 text-[10px] text-[#8E8E93]">
                    Already have a DisputeShield access key? Enter it here
                    <input
                      value={accessKey}
                      onChange={(event) => setAccessKey(event.target.value)}
                      placeholder="DS-..."
                      className="mt-2 h-10 w-full border border-[#222226] bg-[#09090B] px-3 text-xs text-[#FAFAFA] placeholder:text-[#5F5F66]"
                    />
                  </label>
                  <button type="button" onClick={unlockDisputeShield} className="h-10 shrink-0 rounded-lg border border-[#333338] px-3 text-xs font-semibold hover:border-[#4A4A50]">
                    {unlocked ? "Unlocked" : "Unlock"}
                  </button>
                </div>
                {unlocked && paymentProvider === "paystack" && subscriptionStatus !== "non_renewing" && (
                  <button
                    type="button"
                    onClick={() => void cancelSubscription()}
                    disabled={cancelling}
                    className="mt-3 h-9 rounded-lg border border-[#333338] px-3 text-xs font-semibold text-[#B3B3B8] disabled:cursor-wait disabled:opacity-50"
                  >
                    {cancelling ? "Cancelling renewal..." : "Cancel subscription renewal"}
                  </button>
                )}
                {paymentProvider === "paystack" && subscriptionStatus === "non_renewing" && (
                  <p className="mt-3 text-xs text-[#8E8E93]">Renewal is cancelled; access remains until the current paid period ends.</p>
                )}
              </div>
              <button type="submit" disabled={generating} className="h-11 min-w-48 rounded-lg bg-[#FAFAFA] px-5 text-sm font-semibold text-[#09090B] disabled:cursor-wait disabled:opacity-60">
                {generating ? "Generating..." : unlocked ? "Generate PDF draft" : "Get access to generate"}
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="border-b border-[#222226]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
          <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E8E93]">PRICING // RECURRING SUBSCRIPTIONS</p>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-[#8E8E93]">
            Paystack charges in Ghanaian cedis. USD figures are estimates only at GHS 12 per US dollar; your card issuer sets any conversion and foreign-transaction fees.
          </p>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {(["founder", "standard", "monthly"] as const).map((planId) => {
              const plan = DISPUTESHIELD_PRICING[planId];
              const soldOut = planId === "founder" && remaining === 0;
              return (
                <article key={planId} className={`rounded-xl border ${planId === "founder" ? "border-[#10B981]/40" : "border-[#333338]"} bg-[#111113] p-6`}>
                  <div className="flex min-h-8 items-center justify-between gap-3">
                    <p className="font-mono text-[10px] text-[#10B981]">{plan.name.toUpperCase()}</p>
                    {planId === "founder" && (
                      <span className="font-mono text-[9px] text-[#8E8E93]">{remaining === null ? "10 TOTAL" : `${remaining} LEFT`}</span>
                    )}
                  </div>
                  <p className="mt-5 font-mono text-3xl">GHS {plan.amountGhs.toLocaleString("en-GH")}</p>
                  <p className="mt-2 text-sm text-[#8E8E93]">{plan.intervalLabel} · about US${getUsdEstimate(plan.amountGhs)}</p>
                  <p className="mt-4 min-h-12 text-xs leading-5 text-[#B3B3B8]">{plan.description}</p>
                  <button
                    type="button"
                    onClick={() => setCheckout(planId)}
                    disabled={soldOut}
                    className="mt-6 h-11 w-full rounded-lg bg-[#FAFAFA] text-sm font-semibold text-[#09090B] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {soldOut ? "Founder subscriptions sold out" : `Choose ${plan.name}`}
                  </button>
                </article>
              );
            })}
          </div>
          <p className="mt-5 text-xs leading-5 text-[#77777F]">
            Subscriptions renew automatically at the displayed GHS amount. Cancel renewal from the generator after activating your key; no refund is implied by cancellation.
          </p>
        </div>
      </section>

      {checkout && <CheckoutModal open onClose={() => setCheckout(null)} plan={checkout} remaining={remaining} />}
    </>
  );
}
