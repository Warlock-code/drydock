import Link from "next/link";
import { ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#DDE4DD] bg-[#F6F7F4]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 md:flex-row md:items-start md:justify-between lg:px-8">
        <div>
          <p className="text-xs font-semibold tracking-[0.12em] text-[#1B2921]">DRYDOCK // AUTOMATION & INTEGRATION</p>
          <p className="mt-2 text-xs text-[#627067]">Practical systems that give teams more room to do their best work.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link href="/offers" className="text-xs text-[#627067] transition hover:text-[#1B2921]">Automations</Link>
          <Link href="/problem-requests" className="text-xs text-[#627067] transition hover:text-[#1B2921]">Start a project</Link>
          <Link href="/tools/disputeshield" className="text-xs text-[#627067] transition hover:text-[#1B2921]">DisputeShield</Link>
          <Link href="/privacy" className="text-xs text-[#627067] transition hover:text-[#1B2921]">Privacy</Link>
          <Link href="/terms" className="text-xs text-[#627067] transition hover:text-[#1B2921]">Terms</Link>
          <Link href="https://x.com/xfd_obama" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs text-[#627067] transition hover:text-[#1B2921]">
            @xfd_obama <ExternalLink size={12} strokeWidth={1.5} />
          </Link>
          <Link href="https://x.com/_drydock" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs text-[#627067] transition hover:text-[#1B2921]">
            @_drydock <ExternalLink size={12} strokeWidth={1.5} />
          </Link>
          <div className="flex items-center gap-2 border-l border-[#DDE4DD] pl-5 text-[10px] font-medium tracking-[0.12em] text-[#758178]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#52715D]" />
            AUTOMATIONS BUILT AROUND YOUR WORK
          </div>
        </div>
      </div>
    </footer>
  );
}
