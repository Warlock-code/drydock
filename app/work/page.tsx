import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Boxes, Workflow } from "lucide-react";

export const metadata: Metadata = {
  title: "Selected Work — Drydock",
  description: "Examples of automation systems Drydock has built for e-commerce and agency workflows.",
};

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="hero-surface border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <p className="font-mono text-[10px] tracking-[0.15em] text-accent">DRYDOCK / SELECTED WORK</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.03] tracking-[-0.05em] text-ink md:text-6xl">
            Built systems. Real workflows. Useful proof.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-muted md:text-base">
            DisputeShield and LeadRun are examples of work we’ve already built—not the limit of what Drydock can offer.
          </p>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl space-y-5 px-5 py-12 md:px-8 md:py-16">
          <article className="grid overflow-hidden rounded-3xl border border-line bg-surface md:grid-cols-[0.82fr_1.18fr]">
            <div className="flex min-h-64 flex-col justify-between bg-panel p-6 sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-surface text-accent">
                <Workflow size={22} strokeWidth={1.6} />
              </span>
              <div>
                <p className="font-mono text-[9px] tracking-[0.14em] text-subtle">E-COMMERCE / DISPUTE OPERATIONS</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-ink">DisputeShield</h2>
                <Link href="/tools/disputeshield" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  Open the product <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <p className="font-mono text-[9px] tracking-[0.14em] text-subtle">THE WORK</p>
              <p className="mt-3 text-sm leading-7 text-muted">
                A six-page dispute dossier builder. Merchants enter order, payment, delivery, and policy details; DisputeShield
                assembles them into a structured draft for review.
              </p>
              <div className="mt-6 rounded-2xl border border-line bg-surface-alt p-4">
                <p className="text-sm font-semibold text-ink">A focused tool for a specific job</p>
                <p className="mt-2 text-xs leading-5 text-muted">
                  It organizes information supplied by the merchant. It does not fetch or verify source records, submit disputes,
                  or guarantee a result.
                </p>
              </div>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-3xl border border-line bg-surface md:grid-cols-[0.82fr_1.18fr]">
            <div className="flex min-h-64 flex-col justify-between bg-panel p-6 sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-surface text-accent">
                <Boxes size={22} strokeWidth={1.6} />
              </span>
              <div>
                <p className="font-mono text-[9px] tracking-[0.14em] text-subtle">AGENCY OPS / LEAD GENERATION</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-ink">LeadRun</h2>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-muted">
                  Built by Drydock <ArrowRight size={14} />
                </span>
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <p className="font-mono text-[9px] tracking-[0.14em] text-subtle">THE WORK</p>
              <p className="mt-3 text-sm leading-7 text-muted">
                An agency lead-generation workflow. Set the offer, price, target customer, and geography; LeadRun researches
                prospects using public business websites and review signals, then ranks potential fit.
              </p>
              <div className="mt-6 rounded-2xl border border-line bg-surface-alt p-4">
                <p className="text-sm font-semibold text-ink">From research to first outreach</p>
                <p className="mt-2 text-xs leading-5 text-muted">
                  It drafts an opening email and a follow-up sequence for days 3, 5, and 7. Prospect scores are prioritization
                  signals, not guarantees of buying intent.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-panel">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between md:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] tracking-[0.14em] text-accent">YOUR WORKFLOW COULD BE NEXT</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-ink md:text-3xl">Have a repetitive process in mind?</h2>
            <p className="mt-3 text-sm leading-6 text-muted">Tell us what you want to improve and we’ll help scope a practical next step.</p>
          </div>
          <Link href="/contact" className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold theme-action">
            Discuss a project <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </main>
  );
}
