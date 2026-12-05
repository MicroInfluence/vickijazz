"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ARTIST_PROFILE } from "@/data/vickyjazz";

const FOOTER_PAGES = [
  { label: "Home", href: "/" },
  { label: "Discography", href: "/discography" },
  { label: "Tour", href: "/tour" },
  { label: "Visuals", href: "/visuals" },
  { label: "Story", href: "/story" },
  { label: "Bookings", href: "/bookings" },
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#f5f4f0]/10 pt-12 pb-32 sm:pb-36 bg-[#050505]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 flex flex-col gap-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Link
              href="/"
              className="inline-block font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[#f5f4f0] hover:text-[#f5f4f0]/90 transition-colors"
            >
              VICKI<span className="italic font-normal">JAZZ</span>
              <span className="text-[#e10600]">.</span>
            </Link>
            <p className="mt-2 font-mono text-[10px] tracking-[0.24em] text-[#5d5b57] uppercase">
              © {new Date().getFullYear()} {ARTIST_PROFILE.management} · ALL RIGHTS
              RESERVED
            </p>
          </div>

          <nav
            aria-label="Footer pages"
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5"
          >
            {FOOTER_PAGES.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="font-mono text-[10px] tracking-[0.22em] text-[#9d9b95] uppercase transition-colors hover:text-[#f5f4f0]"
              >
                {page.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#f5f4f0]/10 pt-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-mono text-[10px] tracking-[0.22em] text-[#5d5b57] uppercase">
              {ARTIST_PROFILE.location}
            </span>
            <span className="text-[#5d5b57]/50" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#9d9b95] uppercase">
              Designed by{" "}
              <a
                href="https://microinfluence.com.ng"
                target="_blank"
                rel="noreferrer"
                className="text-[#f5f4f0] underline decoration-[#e10600] underline-offset-4 transition-colors hover:text-[#e10600]"
              >
                MicroInfluence
              </a>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {ARTIST_PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.2em] text-[#9d9b95] uppercase transition-colors hover:text-[#f5f4f0]"
              >
                <span>{s.label}</span>
                <ArrowUpRight className="h-3 w-3 text-[#e10600]" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
