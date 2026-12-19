import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="grid h-9 w-9 grid-cols-2 gap-[3px] rounded-[10px] border border-line bg-surface-alt p-[6px]">
                <span className="rounded-[2px] bg-action" />
                <span className="rounded-[2px] bg-panel" />
                <span className="rounded-[2px] bg-panel" />
                <span className="rounded-[2px] bg-action" />
              </span>
              <span className="text-[13px] font-bold tracking-[0.16em] text-ink">DRYDOCK</span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-muted">
              AI automations and integrations that make the everyday work run better.
            </p>
          </div>

          <div>
            <p className="font-mono text-[9px] font-semibold tracking-[0.15em] text-subtle">EXPLORE</p>
            <div className="mt-4 flex flex-col items-start gap-3">
              <Link href="/services" className="text-sm text-muted transition hover:text-ink">Services</Link>
              <Link href="/work" className="text-sm text-muted transition hover:text-ink">Work</Link>
              <Link href="/about" className="text-sm text-muted transition hover:text-ink">About</Link>
              <Link href="/contact" className="text-sm text-accent transition hover:text-ink">Start a conversation <ArrowUpRight size={13} className="ml-1 inline" /></Link>
            </div>
          </div>

          <div>
            <p className="font-mono text-[9px] font-semibold tracking-[0.15em] text-subtle">CONNECT</p>
            <div className="mt-4 flex flex-col items-start gap-3">
              <Link href="https://x.com/xfd_obama" target="_blank" rel="noreferrer" className="text-sm text-muted transition hover:text-ink">
                xfd_obama <ArrowUpRight size={13} className="ml-1 inline" />
              </Link>
              <Link href="/privacy" className="text-sm text-muted transition hover:text-ink">Privacy</Link>
              <Link href="/terms" className="text-sm text-muted transition hover:text-ink">Terms</Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-5 text-[11px] text-subtle sm:flex-row sm:items-center sm:justify-between">
          <span>Drydock · Automation & integration studio</span>
          <span>Built around the way your team works.</span>
        </div>
      </div>
    </footer>
  );
}
