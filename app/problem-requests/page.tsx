import type { Metadata } from "next";
import ProblemRequestForm from "@/components/ProblemRequestForm";

export const metadata: Metadata = {
  title: "Start a Project — Drydock",
  description: "Tell Drydock about a workflow you want to automate or connect.",
};

export default function ProblemRequestsPage() {
  return (
    <main className="grid-background min-h-[calc(100vh-128px)]">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="font-mono text-[10px] tracking-[0.14em] text-[#52715D]">DRYDOCK / PROJECT INQUIRY</p>
          <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-[1.05] tracking-[-0.05em] md:text-5xl">
            What would you like to make easier?
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-7 text-[#A1A1AA]">
            Tell us about the repetitive work, the tools involved, and what a better workflow would look like. We’ll use that to understand whether we can help.
          </p>
          <div className="mt-8 border-l border-[#52715D]/50 pl-4">
            <p className="text-sm font-medium">A little context goes a long way.</p>
            <p className="mt-2 text-xs leading-5 text-[#627067]">
              Describe how often the work comes up, which tools you use, and what it costs in time or effort. We’ll follow up about the right scope.
            </p>
          </div>
        </div>

        <section aria-labelledby="request-form-title" className="rounded-xl border border-[#DDE4DD] bg-white p-5 md:p-8">
          <h2 id="request-form-title" className="text-xl font-semibold">Share the problem</h2>
          <p className="mt-2 text-sm leading-6 text-[#627067]">Share a few details and we’ll take it from there.</p>
          <div className="mt-7">
            <ProblemRequestForm />
          </div>
        </section>
      </div>
    </main>
  );
}
