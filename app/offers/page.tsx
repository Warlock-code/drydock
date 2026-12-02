import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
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

const areasInDiscovery = catalog.filter((vertical) => vertical.tools.length === 0);

export default function OffersPage() {
  return (
    <main className="min-h-[calc(100vh-128px)]">
      <section className="grid-background border-b border-[#222226]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E8E93]">DRYDOCK // PRODUCT PORTFOLIO</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-[-0.05em] md:text-6xl">
            One useful tool at a time.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#A1A1AA] md:text-base">
            Every Drydock product is built for a specific operational problem. Here’s what’s available now and what’s still being explored.
          </p>
        </div>
      </section>

      <section className="border-b border-[#222226]">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#10B981]">AVAILABLE NOW</p>
              <h2 className="mt-3 text-2xl font-semibold md:text-3xl">Live tools</h2>
            </div>
            <span className="font-mono text-[10px] text-[#8E8E93]">{liveTools.length.toString().padStart(2, "0")} SHIPPING</span>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {liveTools.map((tool) => (
              <article key={tool.slug} className="flex flex-col rounded-xl border border-[#333338] bg-[#111113] p-6 md:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-[#10B981]">{tool.vertical.toUpperCase()} {"//"} SHIPPING NOW</span>
                  <span className="font-mono text-[10px] text-[#8E8E93]">
                    {tool.pricingLabel ?? `$${tool.sixMonthPrice ?? tool.monthlyPrice}${tool.sixMonthPrice ? " / 6 MONTHS" : " / MONTH"}`}
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold">{tool.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-[#A1A1AA]">{tool.tagline}</p>
                {tool.highlights && (
                  <ul className="mt-5 space-y-2 border-t border-[#222226] pt-4 text-xs leading-5 text-[#8E8E93]">
                    {tool.highlights.map((highlight) => <li key={highlight}>— {highlight}</li>)}
                  </ul>
                )}
                <Link
                  href={`/tools/${tool.slug}`}
                  className="mt-7 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#FAFAFA] px-4 text-sm font-semibold text-[#09090B] transition hover:bg-white"
                >
                  Explore {tool.name} <ArrowRight size={14} strokeWidth={1.5} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {queuedTools.length > 0 && (
        <section className="border-b border-[#222226]">
          <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E8E93]">NOT SHIPPING YET // UNDER CONSIDERATION</p>
            <h2 className="mt-3 text-2xl font-semibold md:text-3xl">In the drydock</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#8E8E93]">
              These concepts are not available products or firm launch promises. We’re validating the problems before deciding what to build.
            </p>
            <div className="mt-7 grid gap-3 md:grid-cols-2">
              {queuedTools.map((tool) => (
                <article key={tool.slug} className="rounded-xl border border-dashed border-[#333338] p-5 md:p-6">
                  <p className="font-mono text-[9px] text-[#F59E0B]">{tool.vertical.toUpperCase()} {"//"} IDEA STAGE</p>
                  <h3 className="mt-4 text-lg font-semibold">{tool.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#8E8E93]">{tool.tagline}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {areasInDiscovery.length > 0 && (
        <section className="border-b border-[#222226]">
          <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E8E93]">AREAS WE’RE LISTENING TO</p>
            <h2 className="mt-3 text-2xl font-semibold md:text-3xl">The next products are not decided yet.</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {areasInDiscovery.map((vertical) => (
                <article key={vertical.id} className="rounded-lg border border-[#222226] p-5">
                  <p className="font-mono text-[9px] text-[#8E8E93]">{vertical.status} {"//"} DISCOVERY</p>
                  <h3 className="mt-3 text-base font-semibold">{vertical.name}</h3>
                  <p className="mt-2 text-xs leading-5 text-[#8E8E93]">{vertical.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="grid-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-14 md:flex-row md:items-end md:justify-between md:px-8 md:py-16">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#10B981]">HELP CHOOSE WHAT WE BUILD NEXT</p>
            <h2 className="mt-3 text-2xl font-semibold md:text-3xl">Tell us about a problem worth solving.</h2>
            <p className="mt-3 text-sm leading-6 text-[#A1A1AA]">
              Share what it costs you today and what you’d be willing to pay for a better way.
            </p>
          </div>
          <Link href="/problem-requests" className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#333338] px-4 text-sm font-medium transition hover:border-[#55555D]">
            Propose a tool <ArrowUpRight size={14} strokeWidth={1.5} />
          </Link>
        </div>
      </section>
    </main>
  );
}
