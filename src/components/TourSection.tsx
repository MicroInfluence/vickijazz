"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  MapPin,
  Phone,
  Sparkles,
  X,
} from "lucide-react";
import { TOUR_DATES, TourDate } from "@/data/vickyjazz";

export function TourSection() {
  const [selectedTour, setSelectedTour] = useState<TourDate | null>(null);
  const [rsvpEmail, setRsvpEmail] = useState("");
  const [rsvpGuests, setRsvpGuests] = useState("2");
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  const featuredEvent = TOUR_DATES[0];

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
      <section id="tour" className="relative pt-32 pb-24 sm:pt-36 sm:pb-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          {/* Page Header */}
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-14">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-[11px] tracking-[0.26em] text-[#e10600]">
                  02
                </span>
                <span className="h-[1px] w-8 bg-[#f5f4f0]/20" />
                <span className="font-mono text-[11px] tracking-[0.26em] text-[#9d9b95] uppercase">
                  UPCOMING LIVE EVENT · 2026
                </span>
              </div>
              <h1 className="font-editorial text-5xl sm:text-7xl font-medium tracking-[-0.03em] leading-[0.95] text-[#f5f4f0]">
                Live <span className="italic font-normal">Engagements</span>
              </h1>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#9d9b95]">
              Next stop: Bayelsa for headline concert{" "}
              <span className="text-[#f5f4f0]">VickiJazz Live 2.0</span>. Additional
              2027 tour dates and cities will be announced after this show.
            </p>
          </div>

          {/* FEATURED UPCOMING EVENT SPOTLIGHT — VICKIJAZZ LIVE 2.0 */}
          {featuredEvent && (
            <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#f5f4f0]/14 bg-[#0b0b0d] overflow-hidden">
              {/* Event Banner Poster */}
              <div className="lg:col-span-5 relative bg-[#050505] overflow-hidden">
                {featuredEvent.poster && (
                  <img
                    src={featuredEvent.poster}
                    alt={`${featuredEvent.title} official event poster`}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                  />
                )}
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#050505]/85 px-3 py-1.5 backdrop-blur-md border border-[#f5f4f0]/12">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e10600] animate-pulse" />
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#f5f4f0] uppercase">
                    UPCOMING HEADLINE
                  </span>
                </div>
              </div>

              {/* Event Editorial Details */}
              <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 bg-[#e10600] px-3 py-1 font-mono text-[10px] font-medium tracking-[0.22em] text-[#f5f4f0] uppercase">
                      <Calendar className="h-3 w-3" />
                      <span>
                        {featuredEvent.date} {featuredEvent.monthYear}
                      </span>
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.22em] text-[#9d9b95] uppercase">
                      {featuredEvent.city}, {featuredEvent.country}
                    </span>
                  </div>

                  <h2 className="mt-5 font-editorial text-4xl sm:text-6xl font-medium tracking-[-0.03em] leading-[0.95] text-[#f5f4f0]">
                    {featuredEvent.title}
                  </h2>

                  {featuredEvent.presenter && (
                    <p className="mt-3 font-mono text-[11px] tracking-[0.22em] text-[#e10600] uppercase">
                      {featuredEvent.presenter}
                    </p>
                  )}

                  <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#9d9b95] font-light">
                    VickiJazz returns to Bayelsa on December 23, 2026 for an electric
                    live headline experience at Obele Street—featuring live band
                    instrumentation, fan-favorite catalog cuts, and surprise guest
                    appearances.
                  </p>

                  {/* Structured Metadata Rows */}
                  <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-[#f5f4f0]/10 pt-7">
                    <div>
                      <dt className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#5d5b57] uppercase">
                        <MapPin className="h-3 w-3 text-[#e10600]" />
                        <span>Venue &amp; Street</span>
                      </dt>
                      <dd className="mt-1.5 text-sm sm:text-base text-[#f5f4f0]">
                        {featuredEvent.venue}
                      </dd>
                    </div>

                    <div>
                      <dt className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#5d5b57] uppercase">
                        <Clock className="h-3 w-3 text-[#e10600]" />
                        <span>Date</span>
                      </dt>
                      <dd className="mt-1.5 text-sm sm:text-base text-[#f5f4f0]">
                        Wednesday, 23 December 2026
                      </dd>
                    </div>

                    {featuredEvent.inquiriesPhone && (
                      <div className="sm:col-span-2">
                        <dt className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#5d5b57] uppercase">
                          <Phone className="h-3 w-3 text-[#e10600]" />
                          <span>Sponsorship &amp; Inquiries</span>
                        </dt>
                        <dd className="mt-1.5">
                          <a
                            href={`tel:${featuredEvent.inquiriesPhone.replace(/\s+/g, "")}`}
                            className="font-mono text-sm sm:text-base tracking-[0.08em] text-[#f5f4f0] hover:text-[#e10600] transition-colors"
                          >
                            {featuredEvent.inquiriesPhone}
                          </a>
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                {/* Event Primary Actions */}
                <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-[#f5f4f0]/10">
                  <button
                    id={`tour-rsvp-${featuredEvent.id}`}
                    type="button"
                    onClick={() => setSelectedTour(featuredEvent)}
                    className="inline-flex items-center gap-3 bg-[#f5f4f0] px-7 py-4 font-mono text-xs font-medium tracking-[0.2em] text-[#050505] uppercase transition-colors duration-300 hover:bg-[#e10600] hover:text-[#f5f4f0] cursor-pointer"
                  >
                    <span>RSVP / Request Pass</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  <Link
                    href="/bookings"
                    className="inline-flex items-center gap-2.5 border border-[#f5f4f0]/20 px-6 py-4 font-mono text-xs tracking-[0.2em] text-[#f5f4f0] uppercase transition-colors hover:border-[#f5f4f0]/60"
                  >
                    <span>Sponsorship Desk</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#e10600]" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* NEXT EVENTS — COMING SOON */}
          <div className="mt-12 border-t border-[#f5f4f0]/14 pt-12">
            <div className="border border-[#f5f4f0]/10 bg-[#08080a] p-8 sm:p-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.26em] text-[#e10600] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>NEXT EVENTS · COMING SOON</span>
                </div>
                <h3 className="mt-3 font-editorial text-3xl sm:text-4xl font-medium text-[#f5f4f0]">
                  2027 Live Dates &amp; Cities —{" "}
                  <span className="italic font-normal text-[#f5f4f0]/80">
                    Coming Soon
                  </span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9d9b95] font-light">
                  Following VickiJazz Live 2.0 in Bayelsa, the next run of live dates,
                  club sessions, and festival appearances will be announced here first.
                  Promoters and festival curators can reach No Stress Entertainment
                  directly.
                </p>
              </div>

              <Link
                href="/bookings"
                className="inline-flex shrink-0 items-center gap-2.5 border border-[#f5f4f0]/20 bg-[#0b0b0d] px-6 py-3.5 font-mono text-[11px] font-medium tracking-[0.2em] text-[#f5f4f0] uppercase transition-colors hover:border-[#e10600] hover:bg-[#e10600]"
              >
                <span>Book VickiJazz</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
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

              <h2 className="mt-3 font-editorial text-3xl text-[#f5f4f0]">
                {selectedTour.title}
              </h2>
              <p className="mt-1 text-xs text-[#9d9b95]">{selectedTour.venue}</p>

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
                    Event entry details for{" "}
                    <strong className="text-[#f5f4f0]">{rsvpGuests}</strong>{" "}
                    {Number(rsvpGuests) === 1 ? "guest" : "guests"} have been queued
                    for <span className="text-[#f5f4f0]">{rsvpEmail}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={closeTourModal}
                    className="mt-6 w-full bg-[#f5f4f0] py-3 font-mono text-[11px] tracking-[0.2em] text-[#050505] uppercase hover:bg-[#e10600] hover:text-[#f5f4f0] transition-colors cursor-pointer"
                  >
                    Return to Event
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
    </>
  );
}
