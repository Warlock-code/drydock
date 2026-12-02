export default function TermsPage() {
  return (
    <main className="grid-background min-h-[calc(100vh-128px)]">
      <article className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
        <p className="font-mono text-[10px] tracking-[0.14em] text-[#10B981]">DRYDOCK // TERMS</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">Terms of use</h1>
        <p className="mt-5 text-sm leading-6 text-[#8E8E93]">
          Using Drydock or DisputeShield means you agree to use the tools responsibly and review their output before relying on it.
        </p>

        <div className="mt-10 space-y-8 text-sm leading-7 text-[#B3B3B8]">
          <section>
            <h2 className="text-lg font-semibold text-[#FAFAFA]">What DisputeShield does</h2>
            <p className="mt-2">
              DisputeShield assembles information you enter into a six-page evidence-summary draft. It does not connect to Stripe, Shopify, a carrier, a bank, or a card network; it does not fetch or verify source records, determine network compliance, or submit a response for you.
            </p>
            <p className="mt-2">
              The PDF is not legal, financial, or banking advice and does not guarantee a dispute outcome. You are responsible for checking every statement, attaching original evidence, and following the current instructions from your processor or issuer.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#FAFAFA]">Subscriptions, payment, and cancellation</h2>
            <p className="mt-2">
              DisputeShield subscriptions are charged in Ghanaian cedis through Paystack: Founder is GHS 4,800 every six months (limited to ten paid or actively reserved subscriptions), Standard is GHS 5,900 every six months, and Monthly is GHS 1,200 each month. Approximate US-dollar figures on the site use a fixed GHS 12/USD display rate and are estimates only; the actual charge is in GHS and your card issuer determines any conversion or fees.
            </p>
            <p className="mt-2">
              Subscriptions renew automatically at the displayed GHS amount until cancelled. Use the cancellation control on the DisputeShield page after activating your access key; cancellation stops future renewal, and access remains available through the paid-through date. Cancellation itself does not issue a refund. Contact <a className="text-[#10B981] hover:underline" href="https://x.com/_drydock" target="_blank" rel="noopener noreferrer">@_drydock on X</a> with refund questions or requests.
            </p>
            <p className="mt-2">
              After Paystack confirms payment, the access key is shown on the checkout return page and stored in that browser. This site does not send access keys by email automatically; keep a copy of the key and contact Drydock if you need help recovering access.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#FAFAFA]">Your submissions</h2>
            <p className="mt-2">
              You must have the right to submit information you provide. Do not use the tools to upload or process full payment-card numbers, security codes, or information you are not authorized to use.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#FAFAFA]">Availability and changes</h2>
            <p className="mt-2">
              Drydock may update or pause a tool to maintain or improve it. We will make reasonable efforts to keep access available during an active pass, but the tools are provided as-is and availability is not guaranteed.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
