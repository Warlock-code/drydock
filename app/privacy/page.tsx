export default function PrivacyPage() {
  return (
    <main className="grid-background min-h-[calc(100vh-128px)]">
      <article className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
        <p className="font-mono text-[10px] tracking-[0.14em] text-[#10B981]">DRYDOCK // PRIVACY</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">Privacy and data handling</h1>
        <p className="mt-5 text-sm leading-6 text-[#8E8E93]">
          This notice describes the information handled by Drydock and its first product, DisputeShield.
        </p>

        <div className="mt-10 space-y-8 text-sm leading-7 text-[#B3B3B8]">
          <section>
            <h2 className="text-lg font-semibold text-[#FAFAFA]">Information you submit</h2>
            <p className="mt-2">
              Problem suggestions include the problem description, willingness to pay, urgency, optional details, and your email. These are stored in Drydock&apos;s Supabase database for product research and follow-up.
            </p>
            <p className="mt-2">
              DisputeShield checkout stores your email, selected tier, Paystack checkout reference, payment/subscription status, and access-key record in Supabase to provide and administer your subscription. Paystack processes the payment and card details; Drydock does not receive or store card numbers or security codes.
            </p>
            <p className="mt-2">
              Details entered into the DisputeShield generator are sent to the server to create your PDF. The generator does not save those fields to the Drydock database. Do not enter a full card number or CVC value.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#FAFAFA]">Use and service providers</h2>
            <p className="mt-2">
              We use submitted information to respond to requests, administer access, and operate the products. The site is hosted using Vercel and submitted records are stored in Supabase; those providers process information to provide their services.
            </p>
            <p className="mt-2">
              Paystack processes recurring GHS charges. Drydock does not automatically email access keys; after server-side payment verification, the key is shown on the checkout return page and saved in that browser. Paystack and its payment partners process payment data under their own privacy terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#FAFAFA]">Retention and choices</h2>
            <p className="mt-2">
              Request and access records are retained for service administration and follow-up. There is not currently an automated deletion schedule. To ask about a record or request its deletion, contact <a className="text-[#10B981] hover:underline" href="https://x.com/_drydock" target="_blank" rel="noopener noreferrer">@_drydock on X</a>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-[#FAFAFA]">Protect sensitive information</h2>
            <p className="mt-2">
              Only submit information you are authorized to share. Use processor response codes rather than card security codes, and remove unnecessary customer identifiers before generating a document.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
