"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#DDE4DD]/90 bg-[#F6F7F4]/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8" aria-label="Main navigation">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-6 w-6 grid-cols-2 gap-[3px] border border-[#A9B9AA] p-[4px]">
          <span className="bg-[#234D37]" />
          <span className="bg-[#B8C8BA]" />
          <span className="bg-[#B8C8BA]" />
          <span className="bg-[#234D37]" />
          </span>
          <span className="text-sm font-semibold tracking-[0.18em] text-[#1B2921]">DRYDOCK</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          <Link className="nav-link" href="/#approach">How we work</Link>
          <Link className="nav-link" href="/offers">Automations</Link>
        </div>

        <Link href="/problem-requests" className="hidden h-9 items-center gap-2 rounded-lg bg-[#234D37] px-4 text-sm font-semibold text-white transition hover:bg-[#183D2A] md:flex">
          Start a project <ArrowUpRight size={15} strokeWidth={1.5} />
        </Link>

        <button
          type="button"
          className="grid h-9 w-9 place-items-center rounded-lg border border-[#DDE4DD] md:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="relative h-3 w-4">
            <span className={`absolute left-0 h-px w-4 bg-[#1B2921] transition ${open ? "top-[5px] rotate-45" : "top-1"}`} />
            <span className={`absolute left-0 h-px w-4 bg-[#1B2921] transition ${open ? "top-[5px] -rotate-45" : "top-2"}`} />
          </span>
        </button>

        {open && (
          <div className="absolute left-0 top-16 w-full border-b border-[#DDE4DD] bg-[#F6F7F4] p-5 md:hidden">
            <div className="flex flex-col gap-1">
              {[
                ["How we work", "/#approach"],
                ["Automations", "/offers"],
                ["Start a project", "/problem-requests"],
              ].map(([label, href]) => (
                <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm text-[#1B2921] hover:bg-[#EDF2ED]">
                  {label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
