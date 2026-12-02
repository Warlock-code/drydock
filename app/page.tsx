import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Boxes, Compass, Wrench } from "lucide-react";
import { catalog } from "@/lib/catalog";

const liveTools = catalog.flatMap((vertical) =>
  vertical.tools
    .filter((tool) => tool.status === "SHIPPING NOW")
    .map((tool) => ({ ...tool, vertical: vertical.name })),
);

const queuedTools = catalog.flatMap((vertical) =>
  vertical.tools
    .filter((tool) => tool.status === "QUEUED")
    .map((tool) => ({ ...tool, vertical: vertical.name })),
);

const studioSteps = [
  {
    number: "01",
    title: "Start with the expensive friction",
    description: "We listen for work that burns time, leaks revenue, or makes a small team harder to run.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Build one useful tool",
    description: "Each product has a clear job, a direct workflow, and a reason to exist on its own.",
    icon: Wrench,
  },
  {
    number: "03",
    title: "Grow the portfolio carefully",
    description: "New tools earn their place through real demand—not a roadmap full of guesses.",
    icon: Boxes,
  },
];

export default function Home() {
  return (
    <main>
      <section className="grid-background border-b border-[#222226]">
        <div className="mx-auto grid min-h-[620px] max-w-7xl items-center px-5 py-20 md:px-8 md:py-24">
          <div className="max-w-5xl">
            <div className="inline-flex items-center gap-2 rounded-md border border-[#27272A] bg-[#111113]/80 px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-[#A1A1AA]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              INDEPENDENT SOFTWARE STUDIO // TOOL 01 SHIPPING
            </div>
            <h1 className="mt-8 max-w-5xl text-[clamp(3.1rem,7.5vw,6.5rem)] font-semibold leading-[0.94] tracking-[-0.065em]">
              Small tools for
              <br />
              expensive problems.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-[#A1A1AA] md:text-lg">
              Drydock is an independent software studio building focused tools for the work businesses
              cannot afford to keep doing the hard way. One useful product at a time.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/tools/disputeshield"
                className="group flex h-12 items-center justify-center gap-3 rounded-lg bg-[#FAFAFA] px-5 text-sm font-semibold text-[#09090B] transition hover:bg-white"
              >
                Explore DisputeShield
                <ArrowRight size={16} strokeWidth={1.5} className="transition group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/problem-requests"
                className="flex h-12 items-center justify-center gap-3 rounded-lg border border-[#333338] px-5 text-sm font-medium text-[#FAFAFA] transition hover:border-[#4A4A50] hover:bg-[#111113]"
              >
                Propose a tool
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#222226] pt-5 font-mono text-[10px] tracking-[0.1em] text-[#8E8E93]">
              <span>01 LIVE PRODUCT</span>
              <span>BUILT AROUND REAL WORK</span>
              <span>MORE TOOLS BY DEMAND</span>
            </div>
          </div>
        </div>
      </section>

      <section id="method" className="border-b border-[#222226]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E8E93]">THE STUDIO // HOW WE WORK</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
              Built around the work, not the hype.
            </h2>
          </div>
          <div className="grid border-l border-t border-[#222226] md:grid-cols-3">
            {studioSteps.map(({ number, title, description, icon: Icon }) => (
              <article key={number} className="border-b border-r border-[#222226] p-6 transition hover:bg-[#111113] md:min-h-60 md:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[#10B981]">{number} / STUDIO PRINCIPLE</span>
                  <Icon size={17} strokeWidth={1.5} className="text-[#8E8E93]" />
                </div>
                <h3 className="mt-10 max-w-xs text-lg font-semibold leading-6">{title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-[#8E8E93]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="tools" className="border-b border-[#222226]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E8E93]">THE PORTFOLIO // BUILT ONE TOOL AT A TIME</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] md:text-4xl">What we’re building</h2>
            </div>
            <Link href="/offers" className="flex items-center gap-2 text-sm text-[#C9C9CE] transition hover:text-white">
              All tools <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {liveTools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="group rounded-xl border border-[#333338] bg-[#111113] p-6 transition hover:border-[#55555D] md:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-[#10B981]">LIVE PRODUCT // {tool.vertical.toUpperCase()}</span>
                  <ArrowUpRight size={16} strokeWidth={1.5} className="text-[#8E8E93] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <h3 className="mt-7 text-2xl font-semibold">{tool.name}</h3>
                <p className="mt-3 max-w-xl text-sm leading-6 text-[#A1A1AA]">{tool.tagline}</p>
                <span className="mt-7 inline-flex items-center gap-2 text-sm font-medium">
                  See how it works <ArrowRight size={14} strokeWidth={1.5} />
                </span>
              </Link>
            ))}

            {queuedTools.length > 0 && (
              <div className="rounded-xl border border-dashed border-[#333338] p-6 md:p-8">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-[#8E8E93]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                  IN DISCOVERY // NOT SHIPPING YET
                </div>
                <h3 className="mt-7 text-xl font-semibold">More problems on the workbench</h3>
                <ul className="mt-4 space-y-3">
                  {queuedTools.map((tool) => (
                    <li key={tool.slug} className="border-t border-[#222226] pt-3">
                      <p className="text-sm font-medium">{tool.name}</p>
                      <p className="mt-1 text-xs leading-5 text-[#8E8E93]">{tool.tagline}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs leading-5 text-[#8E8E93]">
                  These are ideas under consideration, not available products. We’ll build further when the problem is worth solving.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="grid-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 md:flex-row md:items-end md:justify-between md:px-8 md:py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#10B981]">THE NEXT TOOL STARTS WITH YOU</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
              What expensive problem should we take off your plate?
            </h2>
            <p className="mt-4 text-sm leading-6 text-[#A1A1AA]">
              Tell us what slows your business down and what you’d realistically pay to solve it. Your input helps decide what Drydock builds next.
            </p>
          </div>
          <Link
            href="/problem-requests"
            className="group flex h-12 shrink-0 items-center justify-center gap-3 rounded-lg bg-[#FAFAFA] px-5 text-sm font-semibold text-[#09090B] transition hover:bg-white"
          >
            Share a problem <ArrowDownRight size={16} strokeWidth={1.5} className="transition group-hover:translate-y-0.5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
