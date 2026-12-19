import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { automationTracks, integrationGroups } from "@/lib/automation-offers";

export const metadata: Metadata = {
  title: "AI Automations & Integrations — Drydock",
  description: "Explore Drydock's AI automation and integration offers for Shopify businesses and boutique agencies.",
};

export default function OffersPage() {
  return (
    <main className="min-h-[calc(100vh-128px)] bg-background text-ink">
      <section className="hero-surface border-b border-line">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[1fr_0.58fr]">
          <div>
            <p className="font-mono text-[10px] tracking-[0.15em] text-accent">DRYDOCK / AUTOMATION & INTEGRATION</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.03] tracking-[-0.05em] text-ink md:text-6xl">
              The right automation makes work feel lighter.
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted md:text-base">
              Explore focused AI automations for Shopify stores and boutique agencies. Each one starts with a real workflow
              and the tools your team already uses.
            </p>
            <Link
              href="/contact"
              className="mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-action px-5 text-sm font-semibold text-action-ink shadow-sm transition hover:bg-action-hover"
            >
              Talk through a workflow <ArrowUpRight size={15} strokeWidth={1.6} />
            </Link>
          </div>
          <div className="rounded-2xl border border-line bg-surface/80 p-5 shadow-[0_12px_36px_rgba(0,0,0,0.16)] sm:p-6">
            <p className="font-mono text-[9px] font-semibold tracking-[0.14em] text-subtle">OUR FOCUS</p>
            <div className="mt-4 divide-y divide-line">
              <div className="flex items-center gap-4 py-4">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft font-mono text-xs font-semibold text-accent">01</span>
                <div>
                  <p className="text-sm font-semibold text-ink">Shopify & e-commerce</p>
                  <p className="mt-1 text-xs text-subtle">Store operations, customer support, retention</p>
                </div>
              </div>
              <div className="flex items-center gap-4 py-4">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft font-mono text-xs font-semibold text-accent">02</span>
                <div>
                  <p className="text-sm font-semibold text-ink">Boutique agencies</p>
                  <p className="mt-1 text-xs text-subtle">Lead workflows, proposals, follow-up</p>
                </div>
              </div>
            </div>
            <p className="border-t border-line pt-4 text-xs leading-5 text-subtle">
              DisputeShield and LeadRun are examples of work we’ve already built.
            </p>
          </div>
        </div>
      </section>

      {automationTracks.map((track, trackIndex) => (
        <section key={track.id} className="border-b border-line">
          <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-18">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-[10px] tracking-[0.15em] text-subtle">
                  TRACK 0{trackIndex + 1} / {track.audience.toUpperCase()}
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-ink md:text-4xl">{track.name}</h2>
                <p className="mt-3 text-sm leading-6 text-muted">{track.description}</p>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-line bg-surface-alt px-4 py-3 lg:max-w-sm">
                <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                <div>
                  <p className="font-mono text-[9px] tracking-[0.12em] text-subtle">SELECTED WORK · {track.selectedWork.name}</p>
                  <p className="mt-1 text-xs leading-5 text-muted">{track.selectedWork.description}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {track.offers.map((offer, offerIndex) => (
                <article key={offer.name} className="group flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-[0_6px_20px_rgba(0,0,0,0.14)] transition hover:-translate-y-0.5 hover:border-line hover:shadow-[0_12px_28px_rgba(0,0,0,0.18)] md:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-panel font-mono text-[10px] font-semibold text-accent">
                      {String(offerIndex + 1).padStart(2, "0")}
                    </span>
                    {offer.price && <span className="rounded-lg bg-accent-soft px-3 py-1.5 font-mono text-sm font-semibold text-accent">{offer.price}</span>}
                    {offer.exampleWork && (
                      <span className="rounded-full border border-line px-2.5 py-1 text-[10px] font-medium text-muted">
                        Example project
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold leading-6 tracking-[-0.025em] text-ink">{offer.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-muted">{offer.description}</p>
                  <Link
                    href={offer.href ?? "/contact"}
                    className="mt-6 inline-flex min-h-10 items-center gap-2 border-t border-line pt-4 text-sm font-semibold text-accent transition group-hover:text-ink"
                  >
                    {offer.href ? `View ${offer.exampleWork}` : "Discuss this automation"}
                    <ArrowRight size={14} strokeWidth={1.6} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="border-b border-line bg-panel">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-12 md:grid-cols-[0.8fr_1.2fr] md:items-center md:px-8 md:py-14">
          <div>
            <p className="font-mono text-[10px] tracking-[0.14em] text-accent">PRICING & DELIVERY</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-ink">Clear costs. A fast start.</h2>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-5">
            <p className="text-sm leading-6 text-muted">
              Agency offer prices are one-time setup fees in USD. API and AI usage is included for the first month; after that,
              the ongoing fee is quoted from your actual usage. The listed offers are delivered in three days once scope and
              required access are ready. Custom products may take longer.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] tracking-[0.14em] text-subtle">CUSTOM SYSTEMS & INTEGRATIONS</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-ink md:text-4xl">Beyond the listed offers.</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Drydock also scopes Google Workspace and CRM automation, payments, operational alerts, code reliability, and custom AI integrations.
            </p>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {integrationGroups.map((group) => (
              <article key={group.name} className="rounded-2xl border border-line bg-surface p-5">
                <h3 className="text-sm font-semibold text-ink">{group.name}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.platforms.map((platform) => (
                    <span key={platform} className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] text-accent">{platform}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-xs leading-5 text-subtle">
            Integrations are confirmed during scoping based on the tools, access, and available APIs for each project.
          </p>
        </div>
      </section>

      <section className="bg-panel">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-14 md:flex-row md:items-end md:justify-between md:px-8 md:py-16">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] tracking-[0.14em] text-accent">START WITH THE WORKFLOW</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] md:text-3xl">Not seeing your exact use case?</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Tell us what takes too much time and which tools are involved. We’ll work out whether an automation is a fit.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-action px-5 text-sm font-semibold text-action-ink transition hover:bg-action-hover"
          >
            Discuss your workflow <ArrowRight size={14} strokeWidth={1.6} />
          </Link>
        </div>
      </section>
    </main>
  );
}
