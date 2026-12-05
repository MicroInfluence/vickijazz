"use client";

import React, { useState } from "react";
import { Check, Mail, Send } from "lucide-react";
import { ARTIST_PROFILE } from "@/data/vickyjazz";

const INQUIRY_TYPES = [
  "Live Concert / Headline",
  "Festival Booking",
  "Private / Corporate Gala",
  "Press, EPK & Sync Licensing",
];

export function BookingSection() {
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
    <section id="bookings" className="relative pt-32 pb-24 sm:pt-36 sm:pb-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* LEFT: REPRESENTATION & PRODUCTION SPEC */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-[11px] tracking-[0.26em] text-[#e10600]">
                05
              </span>
              <span className="h-[1px] w-8 bg-[#f5f4f0]/20" />
              <span className="font-mono text-[11px] tracking-[0.26em] text-[#9d9b95] uppercase">
                MANAGEMENT & PRESS DESK
              </span>
            </div>

            <h1 className="font-editorial text-5xl sm:text-7xl font-medium tracking-[-0.03em] leading-[0.95] text-[#f5f4f0]">
              Bookings <span className="italic font-normal">&amp; Press</span>
            </h1>

            <p className="mt-6 text-base leading-relaxed text-[#9d9b95] font-light">
              Represented worldwide by {ARTIST_PROFILE.management}. Available for
              headline brass ensemble dates, intimate quartet residencies, international
              festivals, and film/commercial sync licensing.
            </p>

            {/* Direct Contact Lines */}
            <div className="mt-10 space-y-6 border-t border-[#f5f4f0]/10 pt-8">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#5d5b57] uppercase">
                  Worldwide Booking Inquiries
                </p>
                <a
                  href={`mailto:${ARTIST_PROFILE.bookingEmail}`}
                  className="mt-1.5 inline-block font-editorial text-2xl text-[#f5f4f0] hover:text-[#e10600] transition-colors"
                >
                  {ARTIST_PROFILE.bookingEmail}
                </a>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#5d5b57] uppercase">
                  Press, EPK & Sync Licensing
                </p>
                <a
                  href={`mailto:${ARTIST_PROFILE.pressEmail}`}
                  className="mt-1.5 inline-block font-editorial text-2xl text-[#f5f4f0] hover:text-[#e10600] transition-colors"
                >
                  {ARTIST_PROFILE.pressEmail}
                </a>
              </div>

              <div className="border-t border-[#f5f4f0]/10 pt-6">
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#e10600] uppercase">
                  STANDARD LIVE CONFIGURATIONS
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#9d9b95] font-light">
                  <li>· Full Brass Ensemble (7–9 pieces · Festivals & Arenas)</li>
                  <li>· Obsidian Notes Quartet (4 pieces · Jazz Clubs & Residencies)</li>
                  <li>· Unplugged Rhodes & Voice (Duo · Private Galas & Radio)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* RIGHT: DIRECT STUDIO DESK FORM */}
          <div className="lg:col-span-7">
            <div className="bg-[#0b0b0d] border border-[#f5f4f0]/10 p-7 sm:p-10">
              <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#f5f4f0]/10">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.24em] text-[#e10600] uppercase">
                    MANAGEMENT & BOOKINGS
                  </p>
                  <h2 className="mt-2 font-editorial text-3xl sm:text-4xl text-[#f5f4f0]">
                    Direct Studio Desk
                  </h2>
                </div>
                <Mail className="h-5 w-5 text-[#5d5b57]" />
              </div>

              {submitted ? (
                <div className="py-12">
                  <div className="inline-flex h-10 w-10 items-center justify-center bg-[#e10600] text-[#f5f4f0] mb-5">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="font-editorial text-3xl text-[#f5f4f0]">
                    Inquiry Received
                  </h3>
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
  );
}
