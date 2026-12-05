"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Mail, Send } from "lucide-react";
import { ARTIST_PROFILE } from "@/data/vickyjazz";
import { useAudioEngine } from "@/context/AudioContext";

const INQUIRY_TYPES = [
  "Live Concert / Headline",
  "Festival Booking",
  "Private / Corporate Gala",
  "Press, EPK & Sync Licensing",
];

export function StoryAndBookingSection() {
  const { setCatMode, catMode, replayIntro } = useAudioEngine();

  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [cityDate, setCityDate] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <section id="story" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-14">
            {/* LEFT: ARTIST STORY, NOCTURNE MUSE & PRESS ACCLAIM */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-[11px] tracking-[0.26em] text-[#e10600]">
                  04
                </span>
                <span className="h-[1px] w-8 bg-[#f5f4f0]/20" />
                <span className="font-mono text-[11px] tracking-[0.26em] text-[#9d9b95] uppercase">
                  BIOGRAPHY & STUDIO ARCHIVE
                </span>
              </div>

              <h2 className="font-editorial text-5xl sm:text-6xl font-medium tracking-[-0.03em] leading-[0.96] text-[#f5f4f0]">
                Shadow, Brass <span className="italic font-normal">& Soul</span>
              </h2>

              <div className="mt-8 space-y-5 text-base leading-relaxed text-[#9d9b95] font-light">
                {ARTIST_PROFILE.bioParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {/* Subtle Nocturne Studio Muse Editorial Card */}
              <div className="mt-10 border-t border-b border-[#f5f4f0]/10 py-6 flex items-center gap-5">
                <div className="h-20 w-20 shrink-0 overflow-hidden bg-[#0b0b0d]">
                  <img
                    src="/images/album-obsidian-notes.jpg"
                    alt="Nocturne, black American Shorthair studio muse"
                    className="h-full w-full object-cover object-left"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] tracking-[0.22em] text-[#e10600] uppercase">
                    STUDIO EMBLEM · {ARTIST_PROFILE.museBreed}
                  </p>
                  <p className="mt-1 font-editorial text-2xl text-[#f5f4f0]">
                    Nocturne — Interactive 3D Companion
                  </p>
                  <div className="mt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setCatMode(catMode === "prowl" ? "perched" : "prowl")
                      }
                      className="font-mono text-[10px] tracking-[0.2em] text-[#f5f4f0]/80 underline underline-offset-4 decoration-[#e10600] hover:text-[#f5f4f0] uppercase cursor-pointer"
                    >
                      {catMode === "prowl"
                        ? "Return to Studio Perch"
                        : "Walk Across Stage Ledge"}
                    </button>
                    <button
                      type="button"
                      onClick={replayIntro}
                      className="font-mono text-[10px] tracking-[0.2em] text-[#9d9b95] hover:text-[#f5f4f0] uppercase cursor-pointer"
                    >
                      Replay 3D Intro →
                    </button>
                  </div>
                </div>
              </div>

              {/* Press Acclaim Quotes */}
              <div className="mt-10 space-y-6">
                {ARTIST_PROFILE.pressQuotes.map((item) => (
                  <blockquote
                    key={item.publication}
                    className="border-l border-[#e10600] pl-5"
                  >
                    <p className="font-editorial text-xl sm:text-2xl italic text-[#f5f4f0]/92 leading-snug">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <footer className="mt-2 font-mono text-[10px] tracking-[0.24em] text-[#9d9b95] uppercase">
                      — {item.publication}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>

            {/* RIGHT: BOOKINGS, MANAGEMENT & PRESS DESK */}
            <div className="lg:col-span-6">
              <div className="bg-[#0b0b0d] border border-[#f5f4f0]/10 p-7 sm:p-10">
                <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#f5f4f0]/10">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.24em] text-[#e10600] uppercase">
                      MANAGEMENT & BOOKINGS
                    </p>
                    <h3 className="mt-2 font-editorial text-3xl sm:text-4xl text-[#f5f4f0]">
                      Direct Studio Desk
                    </h3>
                  </div>
                  <Mail className="h-5 w-5 text-[#5d5b57]" />
                </div>

                {/* Direct Contact Lines */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 border-b border-[#f5f4f0]/10 text-xs">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-[#5d5b57] uppercase">
                      Booking Inquiries
                    </p>
                    <a
                      href={`mailto:${ARTIST_PROFILE.bookingEmail}`}
                      className="mt-1 inline-block text-[#f5f4f0] hover:text-[#e10600] transition-colors"
                    >
                      {ARTIST_PROFILE.bookingEmail}
                    </a>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-[#5d5b57] uppercase">
                      Press & Licensing
                    </p>
                    <a
                      href={`mailto:${ARTIST_PROFILE.pressEmail}`}
                      className="mt-1 inline-block text-[#f5f4f0] hover:text-[#e10600] transition-colors"
                    >
                      {ARTIST_PROFILE.pressEmail}
                    </a>
                  </div>
                </div>

                {submitted ? (
                  <div className="py-12">
                    <div className="inline-flex h-10 w-10 items-center justify-center bg-[#e10600] text-[#f5f4f0] mb-5">
                      <Check className="h-5 w-5" />
                    </div>
                    <h4 className="font-editorial text-3xl text-[#f5f4f0]">
                      Inquiry Received
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-[#9d9b95]">
                      Thank you, <span className="text-[#f5f4f0]">{name}</span>.{" "}
                      {ARTIST_PROFILE.management} has logged your{" "}
                      <span className="text-[#f5f4f0]">{inquiryType}</span> brief and
                      will respond to <span className="text-[#f5f4f0]">{email}</span>{" "}
                      within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setCityDate("");
                        setMessage("");
                      }}
                      className="mt-7 border border-[#f5f4f0]/20 px-5 py-3 font-mono text-[10px] tracking-[0.22em] text-[#f5f4f0] uppercase hover:border-[#f5f4f0]/60 cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    {/* Inquiry Type Chips */}
                    <div>
                      <span className="block font-mono text-[10px] tracking-[0.22em] text-[#9d9b95] uppercase mb-2.5">
                        Engagement Type
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {INQUIRY_TYPES.map((type) => {
                          const active = inquiryType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setInquiryType(type)}
                              className={`px-3.5 py-2.5 text-left font-mono text-[10px] tracking-[0.15em] uppercase border transition-colors cursor-pointer ${
                                active
                                  ? "border-[#f5f4f0]/55 bg-[#15151a] text-[#f5f4f0]"
                                  : "border-[#f5f4f0]/10 bg-[#050505] text-[#9d9b95] hover:border-[#f5f4f0]/25"
                              }`}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="booking-name"
                          className="block font-mono text-[10px] tracking-[0.2em] text-[#9d9b95] uppercase mb-2"
                        >
                          Name / Promoter
                        </label>
                        <input
                          id="booking-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name or agency"
                          className="w-full bg-[#050505] border border-[#f5f4f0]/14 px-3.5 py-3 text-sm text-[#f5f4f0] placeholder:text-[#5d5b57] focus:border-[#f5f4f0]/50 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-email"
                          className="block font-mono text-[10px] tracking-[0.2em] text-[#9d9b95] uppercase mb-2"
                        >
                          Email
                        </label>
                        <input
                          id="booking-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@agency.com"
                          className="w-full bg-[#050505] border border-[#f5f4f0]/14 px-3.5 py-3 text-sm text-[#f5f4f0] placeholder:text-[#5d5b57] focus:border-[#f5f4f0]/50 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-city-date"
                        className="block font-mono text-[10px] tracking-[0.2em] text-[#9d9b95] uppercase mb-2"
                      >
                        City, Venue & Proposed Date
                      </label>
                      <input
                        id="booking-city-date"
                        type="text"
                        value={cityDate}
                        onChange={(e) => setCityDate(e.target.value)}
                        placeholder="e.g. London · Jazz Cafe · March 2027"
                        className="w-full bg-[#050505] border border-[#f5f4f0]/14 px-3.5 py-3 text-sm text-[#f5f4f0] placeholder:text-[#5d5b57] focus:border-[#f5f4f0]/50 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-message"
                        className="block font-mono text-[10px] tracking-[0.2em] text-[#9d9b95] uppercase mb-2"
                      >
                        Production Notes & Brief
                      </label>
                      <textarea
                        id="booking-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about the set length, live band requirements, or press feature..."
                        className="w-full bg-[#050505] border border-[#f5f4f0]/14 px-3.5 py-3 text-sm text-[#f5f4f0] placeholder:text-[#5d5b57] focus:border-[#f5f4f0]/50 focus:outline-none resize-none"
                      />
                    </div>

                    <button
                      id="booking-submit-btn"
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-3 bg-[#f5f4f0] py-4 font-mono text-xs font-medium tracking-[0.22em] text-[#050505] uppercase transition-colors duration-300 hover:bg-[#e10600] hover:text-[#f5f4f0] cursor-pointer"
                    >
                      <span>Dispatch Booking Brief</span>
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL FOOTER (Padded cleanly above persistent audio console) */}
      <footer className="border-t border-[#f5f4f0]/10 pt-12 pb-32 sm:pb-36">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[#f5f4f0]">
              VICKY<span className="italic font-normal">JAZZ</span>
              <span className="text-[#e10600]">.</span>
            </p>
            <p className="mt-2 font-mono text-[10px] tracking-[0.24em] text-[#5d5b57] uppercase">
              © {new Date().getFullYear()} {ARTIST_PROFILE.management} · ALL RIGHTS
              RESERVED
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {ARTIST_PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.2em] text-[#9d9b95] uppercase transition-colors hover:text-[#f5f4f0]"
              >
                <span>{s.label}</span>
                <ArrowUpRight className="h-3 w-3 text-[#e10600]" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
