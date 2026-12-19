import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Compass, Workflow, Wrench } from "lucide-react";
import { integrationGroups } from "@/lib/automation-offers";

export const metadata: Metadata = {
  title: "About Drydock — Automation & Integration Studio",
  description: "How Drydock scopes, builds, and connects automations for e-commerce teams and boutique agencies.",
};

const approach = [
  {
    step: "01",
    title: "Understand the process",
    description: "We map the real task, handoffs, tools, and edge cases before choosing an automation.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Build and connect",
    description: "We join the right systems and keep people in control wherever a human decision matters.",
    icon: Wrench,
  },
  {
    step: "03",
    title: "Test with your team",
    description: "We check the workflow against your use case and make sure the next steps are clear.",
    icon: Workflow,
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="hero-surface border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <p className="font-mono text-[10px] tracking-[0.15em] text-accent">ABOUT DRYDOCK</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.03] tracking-[-0.05em] text-ink md:text-6xl">
            Automation should fit the way your business works.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-muted md:text-base">
            Drydock builds AI automations and integrations for Shopify businesses and boutique agencies—from focused
            ready-to-start offers to custom systems shaped around your operation.
          </p>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-18">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-subtle">HOW WE WORK</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-ink">Clear scope. Useful systems.</h2>
              <p className="mt-4 text-sm leading-6 text-muted">
                The listed offers are designed for a three-day delivery once the scope, required information, and access are ready.
                Custom products and integrations are scoped separately and may take longer.
              </p>
              <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                Talk through your process <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {approach.map(({ step, title, description, icon: Icon }) => (
                <article key={step} className="rounded-2xl border border-line bg-surface p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-subtle">STEP {step}</span>
                    <Icon size={17} className="text-accent" />
                  </div>
                  <h3 className="mt-7 text-base font-semibold text-ink">{title}</h3>
                  <p className="mt-2 text-xs leading-5 text-muted">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-panel">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-18">
          <p className="font-mono text-[10px] tracking-[0.14em] text-subtle">INTEGRATION EXPERIENCE</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-[-0.04em] text-ink md:text-4xl">
            Connect the tools your team already relies on.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">
            Experience includes Google Workspace, CRMs, commerce, support, finance, and automation platforms. We confirm
            access, API capabilities, and fit during scoping rather than promising every connection blindly.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {integrationGroups.map((group) => (
              <article key={group.name} className="rounded-2xl border border-line bg-surface p-5">
                <h3 className="text-sm font-semibold text-ink">{group.name}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.platforms.map((platform) => (
                    <span key={platform} className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-[11px] text-accent">
                      <Check size={11} /> {platform}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs leading-5 text-subtle">
            Custom integrations, payment workflows, operational alerts, and code-reliability automations are scoped to the system and access available.
          </p>
        </div>
      </section>
    </main>
  );
}
