import type { Metadata } from "next";
import ProblemRequestForm from "@/components/ProblemRequestForm";

export const metadata: Metadata = {
  title: "Suggest a tool — Drydock",
  description: "Tell Drydock about an expensive business problem and what you would pay to solve it.",
};

export default function ProblemRequestsPage() {
  return (
    <main className="grid-background min-h-[calc(100vh-128px)]">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="font-mono text-[10px] tracking-[0.14em] text-[#10B981]">DRYDOCK // OPEN STUDIO INBOX</p>
          <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-[1.05] tracking-[-0.05em] md:text-5xl">
            What should we build next?
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-7 text-[#A1A1AA]">
            Drydock grows by solving real, costly problems. Tell us what gets in your way, how you handle it now, and what a better solution would be worth to you.
          </p>
          <div className="mt-8 border-l border-[#10B981]/50 pl-4">
            <p className="text-sm font-medium">Useful details make stronger ideas.</p>
            <p className="mt-2 text-xs leading-5 text-[#8E8E93]">
              Describe how often the problem happens, the time or money it costs, and whether your price is monthly or one-time. A request is feedback—not a promise that a product will be built.
            </p>
          </div>
        </div>

        <section aria-labelledby="request-form-title" className="rounded-xl border border-[#222226] bg-[#111113] p-5 md:p-8">
          <h2 id="request-form-title" className="text-xl font-semibold">Share the problem</h2>
          <p className="mt-2 text-sm leading-6 text-[#8E8E93]">We’ll use your answer to guide product discovery.</p>
          <div className="mt-7">
            <ProblemRequestForm />
          </div>
        </section>
      </div>
    </main>
  );
}
