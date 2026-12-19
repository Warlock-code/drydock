"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E3E9E1] bg-[#FAFBF8]/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 md:px-8" aria-label="Main navigation">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 grid-cols-2 gap-[3px] rounded-[10px] border border-[#D4DFD4] bg-white p-[6px] shadow-sm">
            <span className="rounded-[2px] bg-[#234D37]" />
            <span className="rounded-[2px] bg-[#B8C8BA]" />
            <span className="rounded-[2px] bg-[#B8C8BA]" />
            <span className="rounded-[2px] bg-[#234D37]" />
          </span>
          <span>
            <span className="block text-[13px] font-bold tracking-[0.16em] text-[#1B2921]">DRYDOCK</span>
            <span className="mt-0.5 block text-[9px] font-medium tracking-[0.12em] text-[#7A887D]">AUTOMATION STUDIO</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link className="nav-link" href="/offers">Services</Link>
          <Link className="nav-link" href="/#selected-work">Our work</Link>
          <Link className="nav-link" href="/#approach">Approach</Link>
        </div>

        <Link href="/problem-requests" className="hidden h-10 items-center gap-2 rounded-xl bg-[#234D37] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#183D2A] md:flex">
          Let’s talk <ArrowUpRight size={15} strokeWidth={1.6} />
        </Link>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-xl border border-[#D8E1D8] bg-white md:hidden"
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
          <div className="absolute left-0 top-[72px] w-full border-b border-[#DDE4DD] bg-[#FAFBF8] p-5 shadow-lg md:hidden">
            <div className="flex flex-col gap-1">
              {[
                ["Services", "/offers"],
                ["Our work", "/#selected-work"],
                ["Approach", "/#approach"],
                ["Let’s talk", "/problem-requests"],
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
