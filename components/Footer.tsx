import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#DDE5DD] bg-white">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="grid h-9 w-9 grid-cols-2 gap-[3px] rounded-[10px] border border-[#D4DFD4] bg-[#FAFBF8] p-[6px]">
                <span className="rounded-[2px] bg-[#234D37]" />
                <span className="rounded-[2px] bg-[#B8C8BA]" />
                <span className="rounded-[2px] bg-[#B8C8BA]" />
                <span className="rounded-[2px] bg-[#234D37]" />
              </span>
              <span className="text-[13px] font-bold tracking-[0.16em] text-[#1B2921]">DRYDOCK</span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-[#657369]">
              AI automations and integrations that make the everyday work run better.
            </p>
          </div>

          <div>
            <p className="font-mono text-[9px] font-semibold tracking-[0.15em] text-[#89948A]">EXPLORE</p>
            <div className="mt-4 flex flex-col items-start gap-3">
              <Link href="/offers" className="text-sm text-[#526258] transition hover:text-[#1B2921]">Services</Link>
              <Link href="/#selected-work" className="text-sm text-[#526258] transition hover:text-[#1B2921]">Selected work</Link>
              <Link href="/#approach" className="text-sm text-[#526258] transition hover:text-[#1B2921]">How we work</Link>
              <Link href="/problem-requests" className="text-sm text-[#315D3E] transition hover:text-[#1B2921]">Start a conversation <ArrowUpRight size={13} className="ml-1 inline" /></Link>
            </div>
          </div>

          <div>
            <p className="font-mono text-[9px] font-semibold tracking-[0.15em] text-[#89948A]">CONNECT</p>
            <div className="mt-4 flex flex-col items-start gap-3">
              <Link href="https://x.com/_drydock" target="_blank" rel="noreferrer" className="text-sm text-[#526258] transition hover:text-[#1B2921]">
                @_drydock <ArrowUpRight size={13} className="ml-1 inline" />
              </Link>
              <Link href="/privacy" className="text-sm text-[#526258] transition hover:text-[#1B2921]">Privacy</Link>
              <Link href="/terms" className="text-sm text-[#526258] transition hover:text-[#1B2921]">Terms</Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#E8EDE7] pt-5 text-[11px] text-[#89948A] sm:flex-row sm:items-center sm:justify-between">
          <span>Drydock · Automation & integration studio</span>
          <span>Built around the way your team works.</span>
        </div>
      </div>
    </footer>
  );
}
