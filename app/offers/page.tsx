import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { automationTracks } from "@/lib/automation-offers";

export const metadata: Metadata = {
  title: "AI Automations & Integrations — Drydock",
  description: "Explore Drydock's AI automation and integration offers for Shopify businesses and boutique agencies.",
};

export default function OffersPage() {
  return (
    <main className="min-h-[calc(100vh-128px)] bg-[#F6F7F4] text-[#1B2921]">
      <section className="hero-surface border-b border-[#DDE4DD]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[1fr_0.58fr]">
          <div>
            <p className="font-mono text-[10px] tracking-[0.15em] text-[#52715D]">DRYDOCK / AUTOMATION & INTEGRATION</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.03] tracking-[-0.05em] text-[#1B2921] md:text-6xl">
              The right automation makes work feel lighter.
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#627067] md:text-base">
              Explore focused AI automations for Shopify stores and boutique agencies. Each one starts with a real workflow
              and the tools your team already uses.
            </p>
            <Link
              href="/problem-requests"
              className="mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#234D37] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#183D2A]"
            >
              Talk through a workflow <ArrowUpRight size={15} strokeWidth={1.6} />
            </Link>
          </div>
          <div className="rounded-2xl border border-[#D8E2D8] bg-white/80 p-5 shadow-[0_12px_36px_rgba(27,41,33,0.06)] sm:p-6">
            <p className="font-mono text-[9px] font-semibold tracking-[0.14em] text-[#7C897E]">OUR FOCUS</p>
            <div className="mt-4 divide-y divide-[#E8EDE7]">
              <div className="flex items-center gap-4 py-4">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#EDF3ED] font-mono text-xs font-semibold text-[#45634D]">01</span>
                <div>
                  <p className="text-sm font-semibold text-[#28392D]">Shopify & e-commerce</p>
                  <p className="mt-1 text-xs text-[#758178]">Store operations, customer support, retention</p>
                </div>
              </div>
              <div className="flex items-center gap-4 py-4">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#EDF3ED] font-mono text-xs font-semibold text-[#45634D]">02</span>
                <div>
                  <p className="text-sm font-semibold text-[#28392D]">Boutique agencies</p>
                  <p className="mt-1 text-xs text-[#758178]">Lead workflows, proposals, follow-up</p>
                </div>
              </div>
            </div>
            <p className="border-t border-[#E8EDE7] pt-4 text-xs leading-5 text-[#77847A]">
              DisputeShield and LeadRun are examples of work we’ve already built.
            </p>
          </div>
        </div>
      </section>

      {automationTracks.map((track, trackIndex) => (
        <section key={track.id} className="border-b border-[#DDE4DD]">
          <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-18">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-[10px] tracking-[0.15em] text-[#718074]">
                  TRACK 0{trackIndex + 1} / {track.audience.toUpperCase()}
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-[#1B2921] md:text-4xl">{track.name}</h2>
                <p className="mt-3 text-sm leading-6 text-[#627067]">{track.description}</p>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-[#DCE5DC] bg-[#FAFBF8] px-4 py-3 lg:max-w-sm">
                <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#64866A]" />
                <div>
                  <p className="font-mono text-[9px] tracking-[0.12em] text-[#718074]">SELECTED WORK · {track.selectedWork.name}</p>
                  <p className="mt-1 text-xs leading-5 text-[#68766C]">{track.selectedWork.description}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {track.offers.map((offer, offerIndex) => (
                <article key={offer.name} className="group flex flex-col rounded-2xl border border-[#DDE5DD] bg-white p-5 shadow-[0_6px_20px_rgba(27,41,33,0.035)] transition hover:-translate-y-0.5 hover:border-[#C8D6C8] hover:shadow-[0_12px_28px_rgba(27,41,33,0.07)] md:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#EEF3ED] font-mono text-[10px] font-semibold text-[#58735C]">
                      {String(offerIndex + 1).padStart(2, "0")}
                    </span>
                    {offer.price && <span className="rounded-lg bg-[#EDF3ED] px-3 py-1.5 font-mono text-sm font-semibold text-[#315D3E]">{offer.price}</span>}
                    {offer.exampleWork && (
                      <span className="rounded-full border border-[#DDE5DD] px-2.5 py-1 text-[10px] font-medium text-[#627067]">
                        Example project
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold leading-6 tracking-[-0.025em] text-[#1B2921]">{offer.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-[#627067]">{offer.description}</p>
                  <Link
                    href={offer.href ?? "/problem-requests"}
                    className="mt-6 inline-flex min-h-10 items-center gap-2 border-t border-[#E8ECE8] pt-4 text-sm font-semibold text-[#315D3E] transition group-hover:text-[#1B2921]"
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

      <section className="bg-[#EEF3ED]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-14 md:flex-row md:items-end md:justify-between md:px-8 md:py-16">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#52715D]">START WITH THE WORKFLOW</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] md:text-3xl">Not seeing your exact use case?</h2>
            <p className="mt-3 text-sm leading-6 text-[#627067]">
              Tell us what takes too much time and which tools are involved. We’ll work out whether an automation is a fit.
            </p>
          </div>
          <Link
            href="/problem-requests"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#234D37] px-5 text-sm font-semibold text-white transition hover:bg-[#183D2A]"
          >
            Discuss your workflow <ArrowRight size={14} strokeWidth={1.6} />
          </Link>
        </div>
      </section>
    </main>
  );
}
