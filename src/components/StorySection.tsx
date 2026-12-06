"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Cat, RotateCcw } from "lucide-react";
import { ARTIST_PROFILE } from "@/data/vickyjazz";
import { useAudioEngine } from "@/context/AudioContext";

export function StorySection() {
  const { catMode, setCatMode, replayIntro } = useAudioEngine();

  return (
    <section id="story" className="relative pt-32 pb-24 sm:pt-36 sm:pb-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* LEFT: BIOGRAPHY & PRESS */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-[11px] tracking-[0.26em] text-[#e10600]">
                04
              </span>
              <span className="h-[1px] w-8 bg-[#f5f4f0]/20" />
              <span className="font-mono text-[11px] tracking-[0.26em] text-[#9d9b95] uppercase">
                BIOGRAPHY & STUDIO ARCHIVE
              </span>
            </div>

            <h1 className="font-editorial text-5xl sm:text-7xl font-medium tracking-[-0.03em] leading-[0.95] text-[#f5f4f0]">
              Shadow, Brass <span className="italic font-normal">& Soul</span>
            </h1>

            <p className="mt-7 text-lg sm:text-xl leading-relaxed text-[#f5f4f0]/90 font-light">
              {ARTIST_PROFILE.bioLead}
            </p>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#9d9b95] font-light">
              {ARTIST_PROFILE.bioParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Press Acclaim Quotes */}
            <div className="mt-12 space-y-7 border-t border-[#f5f4f0]/10 pt-10">
              <p className="font-mono text-[10px] tracking-[0.24em] text-[#9d9b95] uppercase">
                CRITICAL ACCLAIM · PRESS EXTRACTS
              </p>
              {ARTIST_PROFILE.pressQuotes.map((item) => (
                <blockquote
                  key={item.publication}
                  className="border-l border-[#e10600] pl-5"
                >
                  <p className="font-editorial text-2xl sm:text-3xl italic text-[#f5f4f0]/92 leading-snug">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-2 font-mono text-[10px] tracking-[0.24em] text-[#9d9b95] uppercase">
                    {item.publication}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* RIGHT: ARTIST STATS, NOCTURNE MUSE & EPK ACTIONS */}
          <div className="lg:col-span-5 space-y-6">
            {/* Editorial Press Portrait */}
            <div className="group relative aspect-[4/5] w-full overflow-hidden border border-[#f5f4f0]/10 bg-[#0b0b0d]">
              <img
                src={ARTIST_PROFILE.pressPortrait}
                alt="VickiJazz editorial press portrait"
                className="h-full w-full object-cover object-top photo-noir group-hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 55%, rgba(5,5,5,0.92) 100%)",
                }}
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] text-[#e10600] uppercase">
                    OFFICIAL EPK · 2026
                  </p>
                  <p className="mt-1 font-editorial text-2xl text-[#f5f4f0]">
                    {ARTIST_PROFILE.location}
                  </p>
                </div>
                <span className="font-mono text-[9px] tracking-[0.18em] text-[#9d9b95] uppercase">
                  {ARTIST_PROFILE.pressPortraitCredit}
                </span>
              </div>
            </div>

            {/* Live & Campaign Contact Strip */}
            <Link
              href="/visuals"
              className="group grid grid-cols-3 gap-2 border border-[#f5f4f0]/10 bg-[#0b0b0d] p-2 hover:border-[#f5f4f0]/30 transition-colors"
            >
              {[
                { src: "/images/gallery/live-brass-band.jpg", alt: "VickiJazz with live brass band" },
                { src: "/images/gallery/live-meak-2025.jpg", alt: "VickiJazz live at MEAK 2025" },
                { src: "/images/gallery/editorial-pool-cross.jpg", alt: "VickiJazz editorial portrait" },
              ].map((thumb) => (
                <div key={thumb.src} className="aspect-square overflow-hidden bg-[#050505]">
                  <img
                    src={thumb.src}
                    alt={thumb.alt}
                    className="h-full w-full object-cover object-top photo-noir group-hover:scale-[1.04]"
                  />
                </div>
              ))}
            </Link>

            {/* Nocturne Studio Muse Card */}
            <div className="border border-[#f5f4f0]/10 bg-[#0b0b0d] p-6 space-y-4">
              <div className="flex items-center gap-5">
                <div className="h-20 w-20 shrink-0 overflow-hidden bg-[#050505] border border-[#f5f4f0]/10 flex items-center justify-center p-1">
                  <img
                    src="/images/nocturne-cutout.png"
                    alt="Nocturne, black American Shorthair studio muse"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] tracking-[0.22em] text-[#e10600] uppercase">
                    STUDIO EMBLEM · {ARTIST_PROFILE.museBreed}
                  </p>
                  <p className="mt-1 font-editorial text-2xl text-[#f5f4f0]">
                    Nocturne
                  </p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.18em] text-[#9d9b95] uppercase">
                    Audio-Reactive Guardian · {catMode === "hidden" ? "Hidden" : catMode === "prowl" ? "Prowling" : "Perched"}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#f5f4f0]/10">
                <button
                  type="button"
                  onClick={() =>
                    setCatMode(catMode === "hidden" ? "perched" : "hidden")
                  }
                  className="inline-flex items-center gap-1.5 border border-[#f5f4f0]/15 px-3 py-2 font-mono text-[10px] tracking-[0.18em] text-[#f5f4f0]/85 uppercase transition-colors hover:border-[#e10600] cursor-pointer"
                >
                  <Cat className="h-3 w-3 text-[#e10600]" />
                  <span>{catMode === "hidden" ? "Summon Nocturne" : "Hide Guardian"}</span>
                </button>
                <button
                  type="button"
                  onClick={replayIntro}
                  className="inline-flex items-center gap-1.5 border border-[#f5f4f0]/15 px-3 py-2 font-mono text-[10px] tracking-[0.18em] text-[#9d9b95] uppercase transition-colors hover:border-[#f5f4f0]/40 hover:text-[#f5f4f0] cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Replay Studio Intro</span>
                </button>
              </div>
            </div>

            {/* Quick Stats + Bookings Redirect */}
            <div className="border border-[#f5f4f0]/10 bg-[#0b0b0d] p-6">
              <div className="grid grid-cols-2 gap-5 pb-6 border-b border-[#f5f4f0]/10">
                {ARTIST_PROFILE.stats.map((item) => (
                  <div key={item.label}>
                    <p className="font-editorial text-2xl text-[#f5f4f0]">
                      {item.value}
                    </p>
                    <p className="mt-1 font-mono text-[9px] tracking-[0.2em] text-[#9d9b95] uppercase">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
              <Link
                href="/bookings"
                className="mt-6 w-full inline-flex items-center justify-center gap-2.5 bg-[#f5f4f0] py-3.5 font-mono text-[11px] font-medium tracking-[0.22em] text-[#050505] uppercase transition-colors hover:bg-[#e10600] hover:text-[#f5f4f0]"
              >
                <span>Press & Booking Desk</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
