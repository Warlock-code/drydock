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
      <section className="border-b border-[#DDE4DD]">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <p className="font-mono text-[10px] tracking-[0.14em] text-[#52715D]">DRYDOCK / AUTOMATION & INTEGRATION</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.04] tracking-[-0.05em] md:text-6xl">
            Practical systems for the work behind your business.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#627067] md:text-base">
            Explore focused automations for Shopify stores and boutique agencies. We build around your process,
            connect the tools you rely on, and keep the outcome clear.
          </p>
          <Link
            href="/problem-requests"
            className="mt-8 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#234D37] px-5 text-sm font-semibold text-white transition hover:bg-[#183D2A]"
          >
            Talk through a workflow <ArrowUpRight size={15} strokeWidth={1.6} />
          </Link>
        </div>
      </section>

      {automationTracks.map((track, trackIndex) => (
        <section key={track.id} className="border-b border-[#DDE4DD]">
          <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#52715D]">
                  TRACK {trackIndex + 1} / {track.audience.toUpperCase()}
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] md:text-4xl">{track.name}</h2>
                <p className="mt-3 text-sm leading-6 text-[#627067]">{track.description}</p>
              </div>
              <div className="rounded-lg border border-[#DDE4DD] bg-white px-4 py-3 md:max-w-sm">
                <p className="font-mono text-[9px] tracking-[0.12em] text-[#52715D]">SELECTED WORK</p>
                <p className="mt-1 text-sm font-semibold">{track.selectedWork.name}</p>
                <p className="mt-1 text-xs leading-5 text-[#6D786F]">{track.selectedWork.description}</p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {track.offers.map((offer, offerIndex) => (
                <article key={offer.name} className="flex flex-col rounded-xl border border-[#DDE4DD] bg-white p-5 md:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[9px] tracking-[0.12em] text-[#758178]">
                      {String(offerIndex + 1).padStart(2, "0")} / AUTOMATION
                    </span>
                    {offer.price && <span className="font-mono text-sm font-semibold text-[#234D37]">{offer.price}</span>}
                    {offer.exampleWork && (
                      <span className="rounded-full bg-[#EDF3EE] px-2.5 py-1 text-[10px] font-medium text-[#42684E]">
                        Example: {offer.exampleWork}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold leading-6 tracking-[-0.02em]">{offer.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-[#627067]">{offer.description}</p>
                  <Link
                    href={offer.href ?? "/problem-requests"}
                    className="mt-6 inline-flex min-h-10 items-center gap-2 border-t border-[#E8ECE8] pt-4 text-sm font-medium text-[#234D37] transition hover:text-[#142F20]"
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

      <section className="bg-[#EDF2ED]">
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
