"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from "lucide-react";
import {
  GALLERY_ITEMS,
  GalleryItem,
  TOUR_DATES,
  TourDate,
} from "@/data/vickyjazz";

export function VisualsAndTourSection() {
  const [selectedTour, setSelectedTour] = useState<TourDate | null>(null);
  const [rsvpEmail, setRsvpEmail] = useState("");
  const [rsvpGuests, setRsvpGuests] = useState("2");
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const activeLightbox: GalleryItem | null =
    lightboxIdx !== null ? GALLERY_ITEMS[lightboxIdx] : null;

  // Keyboard navigation for Cinema Lightbox
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) =>
          i === null ? null : (i + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null
            ? null
            : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx]);

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpEmail.trim()) return;
    setRsvpSubmitted(true);
  };

  const closeTourModal = () => {
    setSelectedTour(null);
    setRsvpSubmitted(false);
    setRsvpEmail("");
  };

  return (
    <>
      {/* SECTION 02 — LIVE TOUR & RESIDENCIES */}
      <section
        id="tour"
        className="relative py-24 sm:py-32 border-b border-[#f5f4f0]/10"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-14">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-[11px] tracking-[0.26em] text-[#e10600]">
                  02
                </span>
                <span className="h-[1px] w-8 bg-[#f5f4f0]/20" />
                <span className="font-mono text-[11px] tracking-[0.26em] text-[#9d9b95] uppercase">
                  ON STAGE · 2026 / 2027 SEASON
                </span>
              </div>
              <h2 className="font-editorial text-5xl sm:text-7xl font-medium tracking-[-0.03em] leading-[0.95] text-[#f5f4f0]">
                Live <span className="italic font-normal">Engagements</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#9d9b95]">
              Intimate late-night club residencies and full brass headline performances.
              Reserve early access for priority front-row seating and soundcheck passes.
            </p>
          </div>

          {/* Swiss-Editorial Tour Schedule Table */}
          <div className="border-t border-[#f5f4f0]/14 divide-y divide-[#f5f4f0]/10">
            {TOUR_DATES.map((show) => {
              const soldOut = show.status === "SOLD OUT";
              return (
                <div
                  key={show.id}
                  className="group grid grid-cols-1 md:grid-cols-12 items-center gap-4 py-6 transition-colors hover:bg-[#0c0c0f] px-3 -mx-3"
                >
                  {/* Date Column */}
                  <div className="md:col-span-2 flex items-baseline gap-3">
                    <span className="font-editorial text-4xl font-medium text-[#f5f4f0] tabular-nums">
                      {show.date}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.22em] text-[#9d9b95] uppercase">
                      {show.monthYear}
                    </span>
                  </div>

                  {/* City & Country */}
                  <div className="md:col-span-3">
                    <p className="text-lg font-medium text-[#f5f4f0] tracking-[-0.01em]">
                      {show.city}
                      <span className="ml-2 font-mono text-[11px] text-[#5d5b57]">
                        {show.country}
                      </span>
                    </p>
                  </div>

                  {/* Venue & Ensemble Billing */}
                  <div className="md:col-span-5">
                    <p className="text-sm sm:text-base text-[#f5f4f0]/90">
                      {show.venue}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] tracking-[0.18em] text-[#9d9b95] uppercase">
                      {show.billing}
                    </p>
                  </div>

                  {/* Action CTA */}
                  <div className="md:col-span-2 flex md:justify-end">
                    {soldOut ? (
                      <span className="font-mono text-[10px] tracking-[0.22em] text-[#5d5b57] uppercase line-through">
                        Sold Out
                      </span>
                    ) : (
                      <button
                        id={`tour-rsvp-${show.id}`}
                        type="button"
                        onClick={() => setSelectedTour(show)}
                        className="inline-flex items-center gap-2 border border-[#f5f4f0]/20 px-4 py-2.5 font-mono text-[10px] tracking-[0.2em] text-[#f5f4f0] uppercase transition-all duration-300 group-hover:border-[#f5f4f0]/60 hover:bg-[#e10600] hover:border-[#e10600] cursor-pointer"
                      >
                        <span>
                          {show.status === "FEW LEFT" ? "Few Left" : show.status}
                        </span>
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03 — MONOCHROME-TO-COLOR VISUAL ARCHIVE */}
      <section
        id="visuals"
        className="relative py-24 sm:py-32 border-b border-[#f5f4f0]/10"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-14">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-[11px] tracking-[0.26em] text-[#e10600]">
                  03
                </span>
                <span className="h-[1px] w-8 bg-[#f5f4f0]/20" />
                <span className="font-mono text-[11px] tracking-[0.26em] text-[#9d9b95] uppercase">
                  CONTACT SHEET · PRESS & STAGE ARCHIVE
                </span>
              </div>
              <h2 className="font-editorial text-5xl sm:text-7xl font-medium tracking-[-0.03em] leading-[0.95] text-[#f5f4f0]">
                Visual <span className="italic font-normal">Atmosphere</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#9d9b95]">
              Monochrome 35mm contact sheets from live arenas and midnight studio
              sessions. Hover any plate to reveal original stage color, or click to inspect
              full-frame.
            </p>
          </div>

          {/* Asymmetric Editorial Contact Sheet Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
            {/* Featured Large Stage Photo (VickyJazz Real Shot) */}
            <button
              id="gallery-card-0"
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="group relative md:col-span-5 overflow-hidden bg-[#0b0b0d] text-left cursor-pointer aspect-[4/5]"
            >
              <img
                src={GALLERY_ITEMS[0].image}
                alt={GALLERY_ITEMS[0].title}
                className="h-full w-full object-cover object-top photo-noir group-hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 50%, rgba(5,5,5,0.9) 100%)",
                }}
              />
              <div className="absolute top-4 right-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[#050505]/80 p-2 text-[#f5f4f0]">
                <Expand className="h-3.5 w-3.5" />
              </div>
              <div className="absolute bottom-5 left-5 right-5">
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#e10600] uppercase">
                  PLATE 01 · {GALLERY_ITEMS[0].year}
                </p>
                <p className="mt-1 font-editorial text-2xl text-[#f5f4f0]">
                  {GALLERY_ITEMS[0].title}
                </p>
                <p className="mt-1 text-xs text-[#9d9b95]">
                  {GALLERY_ITEMS[0].credit}
                </p>
              </div>
            </button>

            {/* Studio Session Wide Landscape */}
            <button
              id="gallery-card-1"
              type="button"
              onClick={() => setLightboxIdx(1)}
              className="group relative md:col-span-7 overflow-hidden bg-[#0b0b0d] text-left cursor-pointer aspect-[4/3] md:aspect-auto md:h-full"
            >
              <img
                src={GALLERY_ITEMS[1].image}
                alt={GALLERY_ITEMS[1].title}
                className="h-full w-full object-cover photo-noir group-hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 48%, rgba(5,5,5,0.9) 100%)",
                }}
              />
              <div className="absolute top-4 right-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[#050505]/80 p-2 text-[#f5f4f0]">
                <Expand className="h-3.5 w-3.5" />
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] text-[#e10600] uppercase">
                    PLATE 02 · {GALLERY_ITEMS[1].year}
                  </p>
                  <p className="mt-1 font-editorial text-2xl text-[#f5f4f0]">
                    {GALLERY_ITEMS[1].title}
                  </p>
                </div>
                <span className="hidden sm:inline font-mono text-[10px] tracking-[0.18em] text-[#9d9b95] uppercase">
                  {GALLERY_ITEMS[1].credit}
                </span>
              </div>
            </button>

            {/* Bottom Three Square Editorial Plates */}
            {GALLERY_ITEMS.slice(2).map((item, idx) => {
              const realIdx = idx + 2;
              return (
                <button
                  key={item.id}
                  id={`gallery-card-${realIdx}`}
                  type="button"
                  onClick={() => setLightboxIdx(realIdx)}
                  className="group relative md:col-span-4 overflow-hidden bg-[#0b0b0d] text-left cursor-pointer aspect-square"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover photo-noir group-hover:scale-[1.04]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 52%, rgba(5,5,5,0.92) 100%)",
                    }}
                  />
                  <div className="absolute top-4 right-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[#050505]/80 p-2 text-[#f5f4f0]">
                    <Expand className="h-3.5 w-3.5" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="font-mono text-[9px] tracking-[0.22em] text-[#e10600] uppercase">
                      PLATE 0{realIdx + 1} · {item.year}
                    </p>
                    <p className="mt-0.5 font-editorial text-xl text-[#f5f4f0]">
                      {item.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* INTERACTIVE TOUR RSVP MODAL */}
      <AnimatePresence>
        {selectedTour && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeTourModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/88 p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-[#0b0b0d] border border-[#f5f4f0]/15 p-7 sm:p-8"
            >
              <button
                type="button"
                onClick={closeTourModal}
                className="absolute top-5 right-5 text-[#9d9b95] hover:text-[#f5f4f0] cursor-pointer"
                aria-label="Close reservation dialog"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-[#e10600] uppercase">
                <Calendar className="h-3.5 w-3.5" />
                <span>
                  {selectedTour.date} {selectedTour.monthYear} · {selectedTour.city}
                </span>
              </div>

              <h3 className="mt-3 font-editorial text-3xl text-[#f5f4f0]">
                {selectedTour.venue}
              </h3>
              <p className="mt-1 text-xs text-[#9d9b95]">{selectedTour.billing}</p>

              {rsvpSubmitted ? (
                <div className="mt-7 border-t border-[#f5f4f0]/10 pt-6">
                  <div className="flex items-center gap-2.5 text-[#f5f4f0]">
                    <span className="flex h-6 w-6 items-center justify-center bg-[#e10600] text-[#f5f4f0]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-mono text-xs tracking-[0.18em] uppercase">
                      Priority Access Confirmed
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-[#9d9b95] leading-relaxed">
                    Ticket link and door details for{" "}
                    <strong className="text-[#f5f4f0]">{rsvpGuests}</strong>{" "}
                    {Number(rsvpGuests) === 1 ? "guest" : "guests"} have been queued
                    for <span className="text-[#f5f4f0]">{rsvpEmail}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={closeTourModal}
                    className="mt-6 w-full bg-[#f5f4f0] py-3 font-mono text-[11px] tracking-[0.2em] text-[#050505] uppercase hover:bg-[#e10600] hover:text-[#f5f4f0] transition-colors cursor-pointer"
                  >
                    Return to Archive
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRsvpSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="rsvp-email"
                      className="block font-mono text-[10px] tracking-[0.2em] text-[#9d9b95] uppercase mb-2"
                    >
                      Email for Priority Access
                    </label>
                    <input
                      id="rsvp-email"
                      type="email"
                      required
                      value={rsvpEmail}
                      onChange={(e) => setRsvpEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full bg-[#050505] border border-[#f5f4f0]/15 px-3.5 py-3 text-sm text-[#f5f4f0] placeholder:text-[#5d5b57] focus:border-[#f5f4f0]/50 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-guests"
                      className="block font-mono text-[10px] tracking-[0.2em] text-[#9d9b95] uppercase mb-2"
                    >
                      Party Size
                    </label>
                    <select
                      id="rsvp-guests"
                      value={rsvpGuests}
                      onChange={(e) => setRsvpGuests(e.target.value)}
                      className="w-full bg-[#050505] border border-[#f5f4f0]/15 px-3.5 py-3 text-sm text-[#f5f4f0] focus:border-[#f5f4f0]/50 focus:outline-none"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="4">4 Guests (Table)</option>
                      <option value="6">VIP Booth (6 Guests)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#f5f4f0] py-3.5 font-mono text-[11px] font-medium tracking-[0.22em] text-[#050505] uppercase transition-colors hover:bg-[#e10600] hover:text-[#f5f4f0] cursor-pointer"
                  >
                    Request Access Pass
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CINEMA PHOTO LIGHTBOX */}
      <AnimatePresence>
        {activeLightbox && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050505]/95 p-6 sm:p-10 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[0.24em] text-[#9d9b95] uppercase">
                PLATE 0{lightboxIdx + 1} / 0{GALLERY_ITEMS.length} ·{" "}
                {activeLightbox.credit}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-[#f5f4f0] uppercase hover:text-[#e10600] cursor-pointer"
              >
                <span>Close</span>
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center my-6 min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + GALLERY_ITEMS.length) %
                      GALLERY_ITEMS.length
                  )
                }
                className="absolute left-0 sm:left-4 z-10 border border-[#f5f4f0]/15 bg-[#050505]/80 p-3 text-[#f5f4f0] hover:border-[#f5f4f0]/50 cursor-pointer"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <img
                src={activeLightbox.image}
                alt={activeLightbox.title}
                className="max-h-[72vh] max-w-[85vw] object-contain shadow-[0_30px_90px_rgba(0,0,0,0.95)]"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % GALLERY_ITEMS.length)
                }
                className="absolute right-0 sm:right-4 z-10 border border-[#f5f4f0]/15 bg-[#050505]/80 p-3 text-[#f5f4f0] hover:border-[#f5f4f0]/50 cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mx-auto max-w-2xl text-center">
              <p className="font-editorial text-2xl sm:text-3xl text-[#f5f4f0]">
                {activeLightbox.title}
              </p>
              <p className="mt-1 text-sm text-[#9d9b95]">{activeLightbox.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
