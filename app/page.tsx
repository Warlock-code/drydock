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
      <div className="absolute -left-5 top-16 hidden h-24 w-24 rounded-full bg-[#DDE9DE] blur-2xl sm:block" />
      <div className="relative rounded-[26px] border border-[#DCE5DC] bg-[#F0F4EF] p-4 shadow-[0_24px_70px_rgba(27,41,33,0.10)] sm:p-6">
        <div className="flex items-center justify-between gap-3 px-1">
          <div>
            <p className="font-mono text-[9px] tracking-[0.16em] text-[#6C7A70]">WORKFLOW PREVIEW</p>
            <p className="mt-1 text-sm font-semibold text-[#23372A]">Customer support triage</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E1D4] bg-white px-2.5 py-1 font-mono text-[9px] tracking-[0.08em] text-[#52715D]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#64866A]" />
            EXAMPLE
          </span>
        </div>

        <div className="mt-5 rounded-2xl border border-[#E4E9E3] bg-white p-4 shadow-[0_4px_18px_rgba(27,41,33,0.04)] sm:p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#EFF3EE] text-[#45634D]">
              <Mail size={18} strokeWidth={1.7} />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[9px] tracking-[0.12em] text-[#8A958B]">NEW MESSAGE</p>
              <p className="mt-1 truncate text-sm font-medium text-[#27372C]">“Where is my order?”</p>
            </div>
            <span className="ml-auto hidden rounded-md bg-[#F5F6F3] px-2 py-1 text-[10px] text-[#68756B] sm:block">Inbox</span>
          </div>
        </div>

        <div className="flex justify-center py-2.5 text-[#829285]">
          <ArrowDown size={17} strokeWidth={1.5} />
        </div>

        <div className="rounded-2xl border border-[#CBD9CC] bg-[#E8F0E8] p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-[#45634D]">
              <Sparkles size={18} strokeWidth={1.7} />
            </span>
            <div>
              <p className="font-mono text-[9px] tracking-[0.12em] text-[#6C7A70]">AUTOMATION</p>
              <p className="mt-1 text-sm font-semibold text-[#27372C]">Find order · check tracking · classify</p>
            </div>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <div className="flex items-center gap-2 rounded-lg border border-[#DCE6DC] bg-white/80 px-3 py-2 text-xs text-[#526258]">
              <Check size={14} className="shrink-0 text-[#52715D]" />
              Draft a helpful reply
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-[#DCE6DC] bg-white/80 px-3 py-2 text-xs text-[#526258]">
              <ArrowUpRight size={14} className="shrink-0 text-[#52715D]" />
              Flag for human review
            </div>
          </div>
        </div>

        <p className="mt-4 text-center font-mono text-[9px] tracking-[0.08em] text-[#89948A]">
          ILLUSTRATIVE FLOW · BUILT AROUND YOUR TOOLS
        </p>
      </div>
      <div className="absolute -bottom-5 -right-3 hidden rounded-2xl border border-[#DCE5DC] bg-white p-3 shadow-[0_12px_30px_rgba(27,41,33,0.08)] sm:block">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#EFF3EE] text-[#45634D]">
            <Boxes size={17} strokeWidth={1.7} />
          </span>
          <span>
            <span className="block font-mono text-[8px] tracking-[0.1em] text-[#8A958B]">CONNECTED SYSTEMS</span>
            <span className="mt-0.5 block text-xs font-medium text-[#27372C]">Email · Store · Team</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero-surface overflow-hidden border-b border-[#DDE4DD]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:py-16 md:px-8 md:py-20 lg:min-h-[680px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-16">
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D8E2D8] bg-white/80 px-3.5 py-2 text-[10px] font-semibold tracking-[0.11em] text-[#52715D] shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#64866A]" />
              AI AUTOMATION & INTEGRATION STUDIO
            </div>
            <h1 className="mt-7 max-w-[650px] text-[clamp(2.75rem,5.6vw,5.2rem)] font-semibold leading-[0.99] tracking-[-0.06em] text-[#1B2921]">
              Make room for the work that matters.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-[#5F6F64] md:text-lg md:leading-8">
              Drydock builds thoughtful AI automations and integrations for Shopify businesses and boutique agencies—connecting
              the tools you use and taking repetitive work off your plate.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/offers"
                className="group inline-flex h-12 items-center justify-center gap-3 rounded-xl bg-[#234D37] px-5 text-sm font-semibold text-white shadow-[0_6px_16px_rgba(35,77,55,0.16)] transition hover:bg-[#183D2A]"
              >
                Explore our services
                <ArrowRight size={16} strokeWidth={1.7} className="transition group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/problem-requests"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-xl border border-[#D3DDD3] bg-white/70 px-5 text-sm font-semibold text-[#314438] transition hover:border-[#B9C9BA] hover:bg-white"
              >
                Tell us what you need
                <ArrowUpRight size={15} strokeWidth={1.7} />
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#6C7A70]">
              <span className="inline-flex items-center gap-2"><Check size={14} className="text-[#52715D]" /> Shopify & e-commerce</span>
              <span className="inline-flex items-center gap-2"><Check size={14} className="text-[#52715D]" /> Boutique agencies</span>
            </div>
          </div>
          <div className="relative z-10 py-3 lg:py-8">
            <WorkflowPreview />
          </div>
        </div>
      </section>

      <section id="selected-work" className="border-b border-[#DDE4DD] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] tracking-[0.15em] text-[#718074]">SELECTED WORK</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-[#1B2921] md:text-3xl">
                Proof in the systems we’ve built.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#68766C]">
              A couple of examples of how we turn real operational problems into useful tools.
            </p>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            <article className="group rounded-2xl border border-[#DDE5DD] bg-[#FAFBF8] p-5 transition hover:border-[#C7D5C8] sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#EAF1EA] text-[#45634D]">
                  <Workflow size={20} strokeWidth={1.7} />
                </span>
                <span className="rounded-full border border-[#DDE5DD] bg-white px-3 py-1 font-mono text-[9px] tracking-[0.1em] text-[#6F7F72]">E-COMMERCE</span>
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-[#1B2921]">DisputeShield</h3>
              <p className="mt-2 max-w-lg text-sm leading-6 text-[#627067]">
                A six-page dispute dossier system that organizes merchant-provided evidence into a clear review draft.
              </p>
              <Link href="/tools/disputeshield" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#315D3E]">
                View the work <ArrowRight size={14} />
              </Link>
            </article>
            <article className="rounded-2xl border border-[#DDE5DD] bg-[#FAFBF8] p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#EAF1EA] text-[#45634D]">
                  <Boxes size={20} strokeWidth={1.7} />
                </span>
                <span className="rounded-full border border-[#DDE5DD] bg-white px-3 py-1 font-mono text-[9px] tracking-[0.1em] text-[#6F7F72]">AGENCY OPS</span>
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-[#1B2921]">LeadRun</h3>
              <p className="mt-2 max-w-lg text-sm leading-6 text-[#627067]">
                An agency lead-generation system, built as a foundation for smarter qualification and outreach workflows.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#6B796E]">
                Selected project example
              </span>
            </article>
          </div>
        </div>
      </section>

      <section id="automations" className="border-b border-[#DDE4DD]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[10px] tracking-[0.15em] text-[#718074]">WHAT WE CAN BUILD WITH YOU</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-[#1B2921] md:text-4xl">Focused automation offers.</h2>
            </div>
            <Link href="/offers" className="inline-flex items-center gap-2 text-sm font-semibold text-[#315D3E] transition hover:text-[#1B2921]">
              See all services <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {automationTracks.map((track, trackIndex) => (
              <article key={track.id} className="rounded-2xl border border-[#DDE5DD] bg-white p-5 shadow-[0_8px_24px_rgba(27,41,33,0.035)] sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[9px] font-semibold tracking-[0.13em] text-[#718074]">0{trackIndex + 1} / {track.audience.toUpperCase()}</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF4EF] px-2.5 py-1 text-[10px] font-medium text-[#4C6C53]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#64866A]" /> {track.selectedWork.name} · selected work
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.035em] text-[#1B2921]">{track.name}</h3>
                <p className="mt-2 max-w-xl text-sm leading-6 text-[#657369]">{track.description}</p>
                <ul className="mt-5 divide-y divide-[#E8EDE7] border-y border-[#E8EDE7]">
                  {track.offers.map((offer) => (
                    <li key={offer.name} className="flex items-center justify-between gap-4 py-3 text-sm">
                      <span className="leading-5 text-[#35463A]">{offer.name}</span>
                      {offer.price && <span className="shrink-0 rounded-md bg-[#EFF4EF] px-2 py-1 font-mono text-[11px] font-semibold text-[#315D3E]">{offer.price}</span>}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/offers"
                  className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#315D3E] transition hover:text-[#1B2921]"
                >
                  Explore {track.name} automations <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="bg-[#EEF3ED]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] tracking-[0.15em] text-[#718074]">HOW WE WORK</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-[#1B2921] md:text-4xl">
              Good automation starts with listening.
            </h2>
          </div>
          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {approachSteps.map(({ number, title, description, icon: Icon }) => (
              <article key={number} className="rounded-2xl border border-[#DCE5DC] bg-white p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#718074]">STEP {number}</span>
                  <Icon size={18} strokeWidth={1.7} className="text-[#52715D]" />
                </div>
                <h3 className="mt-7 text-lg font-semibold text-[#1B2921]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#657369]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 rounded-[26px] bg-[#234D37] px-6 py-9 text-white sm:px-9 md:flex-row md:items-center md:justify-between md:py-11">
          <div className="max-w-2xl">
            <p className="font-mono text-[9px] font-medium tracking-[0.16em] text-[#D4E2D4]">LET’S MAKE WORK FLOW BETTER</p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.04em] md:text-3xl">
              Tell us what’s slowing your team down.
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#E0E9E0]">
              We’ll help you work out what to automate, what to connect, and where to start.
            </p>
          </div>
          <Link
            href="/problem-requests"
            className="group inline-flex h-12 shrink-0 items-center justify-center gap-2.5 rounded-xl bg-white px-5 text-sm font-semibold text-[#234D37] transition hover:bg-[#EDF3EE]"
          >
            Start a conversation <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
