"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

const navigation = [
  ["Services", "/services"],
  ["Work", "/work"],
  ["About", "/about"],
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="theme-header sticky top-0 z-50 border-b backdrop-blur-xl">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-5 md:px-8" aria-label="Main navigation">
        <Link href="/" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 grid-cols-2 gap-[3px] rounded-[10px] border border-line bg-surface p-[6px] shadow-sm">
            <span className="rounded-[2px] bg-action" />
            <span className="rounded-[2px] bg-panel" />
            <span className="rounded-[2px] bg-panel" />
            <span className="rounded-[2px] bg-action" />
          </span>
          <span>
            <span className="block text-[13px] font-bold tracking-[0.16em] text-ink">DRYDOCK</span>
            <span className="mt-0.5 block text-[9px] font-medium tracking-[0.12em] text-subtle">AUTOMATION STUDIO</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navigation.map(([label, href]) => (
            <Link key={href} className="nav-link" href={href}>{label}</Link>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <a href="https://x.com/xfd_obama" target="_blank" rel="noopener noreferrer" className="hidden h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold shadow-sm transition theme-action sm:flex">
            Let’s talk <ArrowUpRight size={15} strokeWidth={1.6} />
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="relative h-3 w-4">
              <span className={`absolute left-0 h-px w-4 bg-ink transition ${open ? "top-[5px] rotate-45" : "top-1"}`} />
              <span className={`absolute left-0 h-px w-4 bg-ink transition ${open ? "top-[5px] -rotate-45" : "top-2"}`} />
            </span>
          </button>
        </div>

        {open && (
          <div className="absolute left-0 top-[72px] w-full border-b border-line bg-background p-5 shadow-lg md:hidden">
            <div className="flex flex-col gap-1">
              {navigation.map(([label, href]) => (
                <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm text-ink hover:bg-surface-alt">
                  {label}
                </Link>
              ))}
              <a href="https://x.com/xfd_obama" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="mt-1 rounded-lg bg-action px-3 py-3 text-sm font-semibold text-action-ink">
                Let’s talk
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
