export default function TermsPage() {
  return (
    <main className="grid-background min-h-[calc(100vh-128px)] bg-[#F6F7F4] text-[#1B2921]">
      <article className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
        <p className="font-mono text-[10px] tracking-[0.14em] text-[#52715D]">DRYDOCK / TERMS</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">Terms of use</h1>
        <p className="mt-5 text-sm leading-6 text-[#627067]">
          Using Drydock’s site or DisputeShield means you agree to use the service responsibly and review its output before relying on it.
        </p>

        <div className="mt-10 space-y-8 text-sm leading-7 text-[#445449]">
          <section>
            <h2 className="text-lg font-semibold text-[#1B2921]">What DisputeShield does</h2>
            <p className="mt-2">
              DisputeShield assembles information you enter into a six-page evidence-summary draft. It does not connect to Stripe, Shopify, a carrier, a bank, or a card network; it does not fetch or verify source records, determine network compliance, or submit a response for you.
            </p>
            <p className="mt-2">
              The PDF is not legal, financial, or banking advice and does not guarantee a dispute outcome. You are responsible for checking every statement, attaching original evidence, and following the current instructions from your processor or issuer.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1B2921]">Subscriptions, payment, and cancellation</h2>
            <p className="mt-2">
              DisputeShield subscription prices are displayed in US dollars: Founder is US$399 every six months, Standard is US$499 every six months, and Monthly is US$99 each month. Paystack confirms the final charge before payment, and your bank or payment provider may apply currency conversion or fees. The Founder subscription is limited to ten paid or actively reserved subscriptions.
            </p>
            <p className="mt-2">
              Subscriptions renew automatically until cancelled. Use the cancellation control on the DisputeShield page after activating your access key; cancellation stops future renewal, and access remains available through the paid-through date. Cancellation itself does not issue a refund. Contact <a className="text-[#52715D] hover:underline" href="https://x.com/_drydock" target="_blank" rel="noopener noreferrer">@_drydock on X</a> with refund questions or requests.
            </p>
            <p className="mt-2">
              After Paystack confirms payment, the access key is shown on the checkout return page and stored in that browser. This site does not send access keys by email automatically; keep a copy of the key and contact Drydock if you need help recovering access.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1B2921]">Your submissions</h2>
            <p className="mt-2">
              You must have the right to submit information you provide. Do not use the tools to upload or process full payment-card numbers, security codes, or information you are not authorized to use.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#1B2921]">Availability and changes</h2>
            <p className="mt-2">
              Drydock may update or pause a tool to maintain or improve it. We will make reasonable efforts to keep access available during an active pass, but the tools are provided as-is and availability is not guaranteed.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
