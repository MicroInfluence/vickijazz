"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Calendar, Check, X } from "lucide-react";
import { TOUR_DATES, TourDate } from "@/data/vickyjazz";

export function TourSection() {
  const [selectedTour, setSelectedTour] = useState<TourDate | null>(null);
  const [rsvpEmail, setRsvpEmail] = useState("");
  const [rsvpGuests, setRsvpGuests] = useState("2");
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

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
              <h1 className="font-editorial text-5xl sm:text-7xl font-medium tracking-[-0.03em] leading-[0.95] text-[#f5f4f0]">
                Live <span className="italic font-normal">Engagements</span>
              </h1>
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

          {/* Promoter / Private Show CTA */}
          <div className="mt-14 border border-[#f5f4f0]/10 bg-[#0b0b0d] p-7 sm:p-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-[0.24em] text-[#e10600] uppercase">
                FESTIVALS · RESIDENCIES · PRIVATE GALAS
              </p>
              <p className="mt-2 font-editorial text-2xl sm:text-3xl text-[#f5f4f0]">
                Bringing VickyJazz & the brass ensemble to your city?
              </p>
            </div>
            <Link
              href="/bookings"
              className="inline-flex shrink-0 items-center gap-2.5 bg-[#f5f4f0] px-6 py-3.5 font-mono text-[11px] font-medium tracking-[0.2em] text-[#050505] uppercase transition-colors hover:bg-[#e10600] hover:text-[#f5f4f0]"
            >
              <span>Book a Date</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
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
                {selectedTour.venue}
              </h2>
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
                    Return to Tour Dates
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
