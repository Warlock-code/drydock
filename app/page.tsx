import Link from "next/link";
import { ArrowRight, ArrowUpRight, Boxes, Compass, Wrench } from "lucide-react";
import { automationTracks } from "@/lib/automation-offers";

const approachSteps = [
  {
    number: "01",
    title: "Find the friction",
    description: "We start with the repetitive work, the tools involved, and what a better workflow needs to do.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Build and connect",
    description: "We shape an automation around your process and connect the systems it needs to work with.",
    icon: Wrench,
  },
  {
    number: "03",
    title: "Put it to work",
    description: "Launch a practical workflow your team can use, then improve it as your needs change.",
    icon: Boxes,
  },
];

export default function Home() {
  return (
    <main>
      <section className="grid-background border-b border-[#DDE4DD]">
        <div className="mx-auto grid min-h-[620px] max-w-7xl items-center px-5 py-20 md:px-8 md:py-24">
          <div className="max-w-5xl">
            <div className="inline-flex items-center gap-2 rounded-md border border-[#DDE4DD] bg-white/90 px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-[#627067]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#52715D]" />
              DRYDOCK // AI AUTOMATIONS + INTEGRATIONS
            </div>
            <h1 className="mt-8 max-w-5xl text-[clamp(3rem,7.5vw,6.5rem)] font-semibold leading-[0.94] tracking-[-0.065em]">
              Less manual work.
              <br />
              More room to grow.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-[#627067] md:text-lg">
              Drydock builds AI automations and integrations for Shopify businesses and boutique agencies—so
              the important work does not get buried in repetitive tasks.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/offers"
                className="group flex h-12 items-center justify-center gap-3 rounded-lg bg-[#234D37] px-5 text-sm font-semibold text-white transition hover:bg-[#183D2A]"
              >
                Explore the automations
                <ArrowRight size={16} strokeWidth={1.5} className="transition group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/problem-requests"
                className="flex h-12 items-center justify-center gap-3 rounded-lg border border-[#D5DDD6] px-5 text-sm font-medium text-[#1B2921] transition hover:border-[#B9C9BA] hover:bg-[#EDF2ED]"
              >
                Talk through a workflow
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
            <div className="mt-14 border-t border-[#DDE4DD] pt-5">
              <p className="font-mono text-[10px] tracking-[0.1em] text-[#758178]">SELECTED WORK</p>
              <div className="mt-3 flex flex-wrap gap-x-7 gap-y-2 text-sm text-[#C9C9CE]">
                <Link href="/tools/disputeshield" className="text-[#1B2921] transition hover:text-[#52715D]">DisputeShield <span className="text-[#758178]">/ dispute dossier example</span></Link>
                <span className="text-[#1B2921]">LeadRun <span className="text-[#758178]">/ lead generation example</span></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="approach" className="border-b border-[#DDE4DD]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#758178]">FROM WORKFLOW TO WORKING SYSTEM</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
              Built around your real process.
            </h2>
          </div>
          <div className="grid border-l border-t border-[#DDE4DD] md:grid-cols-3">
            {approachSteps.map(({ number, title, description, icon: Icon }) => (
              <article key={number} className="border-b border-r border-[#DDE4DD] p-6 transition hover:bg-white md:min-h-60 md:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[#52715D]">{number} / HOW WE WORK</span>
                  <Icon size={17} strokeWidth={1.5} className="text-[#758178]" />
                </div>
                <h3 className="mt-10 max-w-xs text-lg font-semibold leading-6">{title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-[#627067]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="automations" className="border-b border-[#DDE4DD]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#758178]">TWO FOCUSED TRACKS</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] md:text-4xl">Automations we offer</h2>
            </div>
            <Link href="/offers" className="flex items-center gap-2 text-sm text-[#526258] transition hover:text-[#1B2921]">
              View all offers <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {automationTracks.map((track) => (
              <article key={track.id} className="rounded-xl border border-[#DDE4DD] bg-white p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-[#52715D]">{track.audience.toUpperCase()}</span>
                  <span className="text-xs text-[#758178]">Selected work: {track.selectedWork.name}</span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold">{track.name}</h3>
                <p className="mt-3 max-w-xl text-sm leading-6 text-[#627067]">{track.description}</p>
                <ul className="mt-6 space-y-3 border-t border-[#E5EAE5] pt-5">
                  {track.offers.map((offer) => (
                    <li key={offer.name} className="flex items-start justify-between gap-4 text-sm">
                      <span className="leading-6 text-[#36463B]">{offer.name}</span>
                      {offer.price && <span className="shrink-0 font-mono text-xs text-[#234D37]">{offer.price}</span>}
                    </li>
                  ))}
                </ul>
                <Link href="/offers" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[#234D37]">
                  Explore this track <ArrowRight size={14} strokeWidth={1.5} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="grid-background border-t border-[#DDE4DD]">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 md:flex-row md:items-end md:justify-between md:px-8 md:py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#52715D]">HAVE A WORKFLOW IN MIND?</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
              Let’s make the busywork lighter.
            </h2>
            <p className="mt-4 text-sm leading-6 text-[#627067]">
              Tell us what you want to automate, what tools you use, and what a better workflow would look like.
            </p>
          </div>
          <Link
            href="/problem-requests"
            className="group flex h-12 shrink-0 items-center justify-center gap-3 rounded-lg bg-[#234D37] px-5 text-sm font-semibold text-white transition hover:bg-[#183D2A]"
          >
            Start a conversation <ArrowRight size={16} strokeWidth={1.5} className="transition group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
