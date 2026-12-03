"use client";

import { useState } from "react";
import { Menu, X, Printer, ExternalLink } from "lucide-react";
import { profileData } from "@/lib/data";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Volunteering", href: "#volunteering" },
  { label: "Projects", href: "#projects" },
  { label: "Skills & Awards", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="no-print hero-nav fixed inset-x-0 top-3 z-50 px-3 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-[#1D1D20]/95 px-4 py-2.5 shadow-xl backdrop-blur-md">
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white font-mono text-sm font-extrabold text-[#541124] transition-transform group-hover:scale-105">
            VA
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-wide">
              Vebby Ardita
            </span>
            <span className="block font-mono text-[10px] text-rose-200/80">
              IS Portfolio • Medan
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-5 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-rose-100/90 transition-colors hover:text-rose-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={profileData.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/15"
            title="Open LinkedIn Profile"
          >
            <ExternalLink className="h-3.5 w-3.5 text-rose-300" />
            LinkedIn
          </a>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/15 cursor-pointer"
            title="Print or Save as PDF"
          >
            <Printer className="h-3.5 w-3.5 text-rose-300" />
            Save PDF
          </button>
          <a
            href="#contact"
            className="rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#541124] shadow-sm transition hover:bg-rose-100"
          >
            Hire Me!
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-full p-2 text-rose-100 hover:bg-white/10 lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="mt-2 rounded-3xl border border-white/10 bg-[#1D1D20] px-4 py-4 shadow-xl lg:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-rose-100 hover:text-rose-300"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-wrap gap-2 border-t border-white/10 pt-3">
              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#541124]"
              >
                Hire Me!
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
