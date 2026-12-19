import type { Metadata } from "next";
import ProblemRequestForm from "@/components/ProblemRequestForm";

export const metadata: Metadata = {
  title: "Contact Drydock — Start a Project",
  description: "Tell Drydock what you want to automate, connect, or improve.",
};

export default function ContactPage() {
  return (
    <main className="min-h-[calc(100vh-128px)] bg-background text-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="font-mono text-[10px] tracking-[0.14em] text-accent">CONTACT / PROJECT INQUIRY</p>
          <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-[1.04] tracking-[-0.05em] text-ink md:text-5xl">
            Let’s make the work run better.
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-7 text-muted">
            Tell us what takes too much time, which tools are involved, and what you want to change. We’ll follow up to understand scope and fit.
          </p>
          <div className="mt-8 rounded-2xl border border-line bg-surface p-5">
            <p className="text-sm font-semibold text-ink">What happens next?</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              We review your workflow, clarify access and requirements, then confirm the delivery plan and ongoing costs before work begins.
            </p>
          </div>
        </div>

        <section aria-labelledby="contact-form-title" className="rounded-2xl border border-line bg-surface p-5 sm:p-7">
          <h2 id="contact-form-title" className="text-xl font-semibold text-ink">Tell us about your project</h2>
          <p className="mt-2 text-sm leading-6 text-muted">The listed offers are delivered in three days once scope and required access are ready. Custom builds vary.</p>
          <div className="mt-7">
            <ProblemRequestForm />
          </div>
        </section>
      </div>
    </main>
  );
}
