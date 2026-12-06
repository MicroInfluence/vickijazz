"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, Disc3, Film, Mail, Sparkles } from "lucide-react";
import { ALBUMS, GALLERY_ITEMS, TOUR_DATES } from "@/data/vickyjazz";

const CHAPTERS = [
  {
    index: "01",
    title: "Discography",
    subtitle: "The Vinyl Vault",
    description: `${ALBUMS.length} studio & live pressings with interactive 12" wax sleeve and live audio audition.`,
    href: "/discography",
    image: ALBUMS[0].coverImage,
    meta: `LATEST · ${ALBUMS[0].title} (${ALBUMS[0].year})`,
    icon: Disc3,
  },
  {
    index: "02",
    title: "Live Tour",
    subtitle: "VickiJazz Live 2.0",
    description:
      "Headline live concert on Dec 23, 2026 at Cherryl Lounge, Nikton Road, Kpansia, Yenagoa (Regular ₦5k · VIP ₦20k · Table for 4 ₦100k).",
    href: "/tour",
    image: "/images/event-vickijazz-live-2.jpg",
    meta: `NEXT · ${TOUR_DATES[0].date} ${TOUR_DATES[0].monthYear} · ${TOUR_DATES[0].city.toUpperCase()}`,
    icon: Calendar,
  },
  {
    index: "03",
    title: "Visual Archive",
    subtitle: "Live & Editorial Plates",
    description: `${GALLERY_ITEMS.length} monochrome-to-color live performance frames and campaign portraits with Cinema Lightbox.`,
    href: "/visuals",
    image: "/images/gallery/live-brass-band.jpg",
    meta: "MONOCHROME · COLOR BLOOM",
    icon: Film,
  },
  {
    index: "04",
    title: "Story & EPK",
    subtitle: "Shadow, Brass & Nocturne",
    description: "Artist biography, press acclaim, and the studio story behind Nocturne the black American Shorthair.",
    href: "/story",
    image: "/images/gallery/portrait-closeup.jpg",
    meta: "BIOGRAPHY · PRESS QUOTES",
    icon: Sparkles,
  },
  {
    index: "05",
    title: "Bookings Desk",
    subtitle: "No Stress Entertainment",
    description: "Direct booking brief for festivals, headline residencies, private galas, and sync licensing.",
    href: "/bookings",
    image: "/images/gallery/live-meak-2025.jpg",
    meta: "DIRECT STUDIO DESK",
    icon: Mail,
  },
];

export function HomeChaptersSection() {
  return (
    <section id="chapters" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#e10600]" />
              <span className="font-mono text-[11px] tracking-[0.26em] text-[#9d9b95] uppercase">
                ARCHIVE INDEX · FIVE CHAPTERS
              </span>
            </div>
            <h2 className="font-editorial text-5xl sm:text-7xl font-medium tracking-[-0.03em] leading-[0.95] text-[#f5f4f0]">
              Enter the <span className="italic font-normal">Archive</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#9d9b95]">
            Navigate each room of the VickiJazz catalog. Music playback stays live as
            you move between pages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-5 sm:gap-6">
          {CHAPTERS.map((chapter, idx) => {
            const Icon = chapter.icon;
            const spanClass = idx < 2 ? "md:col-span-3" : "md:col-span-2";

            return (
              <Link
                key={chapter.href}
                href={chapter.href}
                className={`group relative flex flex-col justify-between overflow-hidden border border-[#f5f4f0]/10 bg-[#0b0b0d] transition-colors duration-500 hover:border-[#f5f4f0]/35 ${spanClass}`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050505]">
                  <img
                    src={chapter.image}
                    alt={chapter.title}
                    className="h-full w-full object-cover object-top photo-noir group-hover:scale-[1.04]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(5,5,5,0.2) 0%, rgba(11,11,13,0.95) 100%)",
                    }}
                  />
                  <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#050505]/80 px-2.5 py-1 backdrop-blur-md">
                    <span className="font-mono text-[10px] tracking-[0.22em] text-[#e10600]">
                      {chapter.index}
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.2em] text-[#9d9b95] uppercase">
                      {chapter.subtitle}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center border border-[#f5f4f0]/15 bg-[#050505]/75 text-[#f5f4f0] transition-all duration-300 group-hover:border-[#e10600] group-hover:bg-[#e10600]">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </div>

                <div className="p-6 flex flex-1 flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-[#e10600]">
                      <Icon className="h-3.5 w-3.5" />
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase">
                        {chapter.meta}
                      </span>
                    </div>
                    <h3 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#f5f4f0] tracking-[-0.02em]">
                      {chapter.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9d9b95] font-light">
                      {chapter.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#f5f4f0]/80 uppercase transition-colors group-hover:text-[#e10600]">
                    <span>Open {chapter.title}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
