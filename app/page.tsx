import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Check,
  Compass,
  Mail,
  Sparkles,
  Workflow,
  Wrench,
} from "lucide-react";
import { automationTracks } from "@/lib/automation-offers";

const approachSteps = [
  {
    number: "01",
    title: "Map the work",
    description: "We learn the steps, handoffs, and tools behind the process you want to improve.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Build the flow",
    description: "We connect the right systems and shape an automation around how your team works.",
    icon: Workflow,
  },
  {
    number: "03",
    title: "Make it useful",
    description: "We test the workflow with you and refine the details before it becomes part of the day-to-day.",
    icon: Wrench,
  },
];

function WorkflowPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[500px]">
      <div className="absolute -left-5 top-16 hidden h-24 w-24 rounded-full bg-panel blur-2xl sm:block" />
      <div className="relative rounded-[26px] border border-line bg-surface-alt p-4 shadow-[0_24px_70px_rgba(0,0,0,0.20)] sm:p-6">
        <div className="flex items-center justify-between gap-3 px-1">
          <div>
            <p className="font-mono text-[9px] tracking-[0.16em] text-subtle">WORKFLOW PREVIEW</p>
            <p className="mt-1 text-sm font-semibold text-ink">Customer support triage</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[9px] tracking-[0.08em] text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            EXAMPLE
          </span>
        </div>

        <div className="mt-5 rounded-2xl border border-line bg-surface p-4 shadow-[0_4px_18px_rgba(0,0,0,0.14)] sm:p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
              <Mail size={18} strokeWidth={1.7} />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[9px] tracking-[0.12em] text-subtle">NEW MESSAGE</p>
              <p className="mt-1 truncate text-sm font-medium text-ink">“Where is my order?”</p>
            </div>
            <span className="ml-auto hidden rounded-md bg-panel px-2 py-1 text-[10px] text-muted sm:block">Inbox</span>
          </div>
        </div>

        <div className="flex justify-center py-2.5 text-subtle">
          <ArrowDown size={17} strokeWidth={1.5} />
        </div>

        <div className="rounded-2xl border border-line bg-accent-soft p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-surface text-accent">
              <Sparkles size={18} strokeWidth={1.7} />
            </span>
            <div>
              <p className="font-mono text-[9px] tracking-[0.12em] text-subtle">AUTOMATION</p>
              <p className="mt-1 text-sm font-semibold text-ink">Find order · check tracking · classify</p>
            </div>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <div className="flex items-center gap-2 rounded-lg border border-line bg-surface/80 px-3 py-2 text-xs text-muted">
              <Check size={14} className="shrink-0 text-accent" />
              Draft a helpful reply
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-line bg-surface/80 px-3 py-2 text-xs text-muted">
              <ArrowUpRight size={14} className="shrink-0 text-accent" />
              Flag for human review
            </div>
          </div>
        </div>

        <p className="mt-4 text-center font-mono text-[9px] tracking-[0.08em] text-subtle">
          ILLUSTRATIVE FLOW · BUILT AROUND YOUR TOOLS
        </p>
      </div>
      <div className="absolute -bottom-12 -right-3 hidden rounded-2xl border border-line bg-surface p-3 shadow-[0_12px_30px_rgba(0,0,0,0.18)] sm:block">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-soft text-accent">
            <Boxes size={17} strokeWidth={1.7} />
          </span>
          <span>
            <span className="block font-mono text-[8px] tracking-[0.1em] text-subtle">CONNECTED SYSTEMS</span>
            <span className="mt-0.5 block text-xs font-medium text-ink">Email · Store · Team</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero-surface overflow-hidden border-b border-line">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:py-16 md:px-8 md:py-20 lg:min-h-[680px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-16">
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 px-3.5 py-2 text-[10px] font-semibold tracking-[0.11em] text-accent shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              AI AUTOMATION & INTEGRATION STUDIO
            </div>
            <h1 className="mt-7 max-w-[650px] text-[clamp(2.75rem,5.6vw,5.2rem)] font-semibold leading-[0.99] tracking-[-0.06em] text-ink">
              Make room for the work that matters.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted md:text-lg md:leading-8">
              Drydock builds thoughtful AI automations and integrations for Shopify businesses and boutique agencies—connecting
              the tools you use and taking repetitive work off your plate.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/services"
                className="group inline-flex h-12 items-center justify-center gap-3 rounded-xl bg-action px-5 text-sm font-semibold text-action-ink shadow-[0_6px_16px_rgba(0,0,0,0.25)] transition hover:bg-action-hover"
              >
                Explore our services
                <ArrowRight size={16} strokeWidth={1.7} className="transition group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-xl border border-line bg-surface/70 px-5 text-sm font-semibold text-ink transition hover:border-line hover:bg-surface"
              >
                Tell us what you need
                <ArrowUpRight size={15} strokeWidth={1.7} />
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-subtle">
              <span className="inline-flex items-center gap-2"><Check size={14} className="text-accent" /> Shopify & e-commerce</span>
              <span className="inline-flex items-center gap-2"><Check size={14} className="text-accent" /> Boutique agencies</span>
            </div>
          </div>
          <div className="relative z-10 py-3 lg:py-8">
            <WorkflowPreview />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-7 sm:grid-cols-3 md:px-8">
          <div className="flex items-start gap-3">
            <span className="font-mono text-lg font-semibold text-accent">03</span>
            <div>
              <p className="text-sm font-semibold text-ink">Three-day delivery</p>
              <p className="mt-1 text-xs leading-5 text-muted">For listed offers, once scope and required access are ready.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="font-mono text-lg font-semibold text-accent">01</span>
            <div>
              <p className="text-sm font-semibold text-ink">First month included</p>
              <p className="mt-1 text-xs leading-5 text-muted">API and AI usage included for the first month.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="font-mono text-lg font-semibold text-accent">→</span>
            <div>
              <p className="text-sm font-semibold text-ink">Ongoing costs based on use</p>
              <p className="mt-1 text-xs leading-5 text-muted">Recurring fees are quoted from your first month’s usage.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="selected-work" className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] tracking-[0.15em] text-subtle">SELECTED WORK</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-ink md:text-3xl">
                Proof in the systems we’ve built.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted">
              A couple of examples of how we turn real operational problems into useful tools.
            </p>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            <article className="group rounded-2xl border border-line bg-surface-alt p-5 transition hover:border-accent sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Workflow size={20} strokeWidth={1.7} />
                </span>
                <span className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-[9px] tracking-[0.1em] text-subtle">E-COMMERCE</span>
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-ink">DisputeShield</h3>
              <p className="mt-2 max-w-lg text-sm leading-6 text-muted">
                A six-page dispute dossier system that organizes merchant-provided evidence into a clear review draft.
              </p>
              <Link href="/tools/disputeshield" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                View the work <ArrowRight size={14} />
              </Link>
            </article>
            <article className="rounded-2xl border border-line bg-surface-alt p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Boxes size={20} strokeWidth={1.7} />
                </span>
                <span className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-[9px] tracking-[0.1em] text-subtle">AGENCY OPS</span>
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-ink">LeadRun</h3>
              <p className="mt-2 max-w-lg text-sm leading-6 text-muted">
                An agency lead-generation system, built as a foundation for smarter qualification and outreach workflows.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-subtle">
                Selected project example
              </span>
            </article>
          </div>
        </div>
      </section>

      <section id="automations" className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[10px] tracking-[0.15em] text-subtle">WHAT WE CAN BUILD WITH YOU</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-ink md:text-4xl">Focused automation offers.</h2>
            </div>
            <Link href="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:text-ink">
              See all services <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {automationTracks.map((track, trackIndex) => (
              <article key={track.id} className="rounded-2xl border border-line bg-surface p-5 shadow-[0_8px_24px_rgba(0,0,0,0.14)] sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[9px] font-semibold tracking-[0.13em] text-subtle">0{trackIndex + 1} / {track.audience.toUpperCase()}</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-[10px] font-medium text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {track.selectedWork.name} · selected work
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.035em] text-ink">{track.name}</h3>
                <p className="mt-2 max-w-xl text-sm leading-6 text-muted">{track.description}</p>
                <ul className="mt-5 divide-y divide-line border-y border-line">
                  {track.offers.map((offer) => (
                    <li key={offer.name} className="flex items-center justify-between gap-4 py-3 text-sm">
                      <span className="leading-5 text-ink">{offer.name}</span>
                      {offer.price && <span className="shrink-0 rounded-md bg-accent-soft px-2 py-1 font-mono text-[11px] font-semibold text-accent">{offer.price}</span>}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/services"
                  className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:text-ink"
                >
                  Explore {track.name} automations <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="bg-panel">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] tracking-[0.15em] text-subtle">HOW WE WORK</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-ink md:text-4xl">
              Good automation starts with listening.
            </h2>
          </div>
          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {approachSteps.map(({ number, title, description, icon: Icon }) => (
              <article key={number} className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-subtle">STEP {number}</span>
                  <Icon size={18} strokeWidth={1.7} className="text-accent" />
                </div>
                <h3 className="mt-7 text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 rounded-[26px] bg-action px-6 py-9 text-action-ink sm:px-9 md:flex-row md:items-center md:justify-between md:py-11">
          <div className="max-w-2xl">
            <p className="font-mono text-[9px] font-medium tracking-[0.16em] text-action-ink/80">LET’S MAKE WORK FLOW BETTER</p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.04em] md:text-3xl">
              Tell us what’s slowing your team down.
            </h2>
            <p className="mt-3 text-sm leading-6 text-action-ink/80">
              We’ll help you work out what to automate, what to connect, and where to start.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex h-12 shrink-0 items-center justify-center gap-2.5 rounded-xl bg-surface px-5 text-sm font-semibold text-accent transition hover:bg-accent-soft"
          >
            Start a conversation <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
