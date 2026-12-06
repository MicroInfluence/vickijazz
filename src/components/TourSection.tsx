"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Sparkles,
  Ticket,
} from "lucide-react";
import { TOUR_DATES } from "@/data/vickyjazz";

export function TourSection() {
  const featuredEvent = TOUR_DATES[0];

  return (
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
            <span className="text-[#f5f4f0]">VickiJazz Live 2.0</span>. Tickets
            and passes are available directly through No Stress Entertainment.
            Additional 2027 tour dates and cities will be announced after this show.
          </p>
        </div>

        {/* FEATURED UPCOMING EVENT SPOTLIGHT: VICKIJAZZ LIVE 2.0 */}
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
                  live headline experience at Cherryl Lounge, Nikton Road, Kpansia,
                  Yenagoa, featuring live band instrumentation, fan-favorite catalog
                  cuts, and surprise guest appearances.
                </p>

                {/* Structured Metadata Rows */}
                <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-[#f5f4f0]/10 pt-7">
                  <div>
                    <dt className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#5d5b57] uppercase">
                      <MapPin className="h-3 w-3 text-[#e10600]" />
                      <span>Venue &amp; Location</span>
                    </dt>
                    <dd className="mt-1.5 text-sm sm:text-base text-[#f5f4f0]">
                      {featuredEvent.venue}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#5d5b57] uppercase">
                      <Clock className="h-3 w-3 text-[#e10600]" />
                      <span>Date &amp; Timing</span>
                    </dt>
                    <dd className="mt-1.5 text-sm sm:text-base text-[#f5f4f0]">
                      Wednesday, 23 December 2026
                    </dd>
                    {(featuredEvent.redCarpetTime || featuredEvent.mainEventTime) && (
                      <dd className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.14em] text-[#9d9b95] uppercase">
                        {featuredEvent.redCarpetTime && (
                          <span>
                            Red Carpet:{" "}
                            <strong className="font-medium text-[#f5f4f0]">
                              {featuredEvent.redCarpetTime}
                            </strong>
                          </span>
                        )}
                        {featuredEvent.redCarpetTime && featuredEvent.mainEventTime && (
                          <span className="text-[#e10600]" aria-hidden="true">
                            ·
                          </span>
                        )}
                        {featuredEvent.mainEventTime && (
                          <span>
                            Main Event:{" "}
                            <strong className="font-medium text-[#f5f4f0]">
                              {featuredEvent.mainEventTime}
                            </strong>
                          </span>
                        )}
                      </dd>
                    )}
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

                {/* Official Ticket Tiers */}
                {featuredEvent.ticketTiers && featuredEvent.ticketTiers.length > 0 && (
                  <div className="mt-7 border-t border-[#f5f4f0]/10 pt-6">
                    <p className="font-mono text-[10px] tracking-[0.22em] text-[#5d5b57] uppercase mb-3">
                      Ticket Tiers · Official Pricing
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {featuredEvent.ticketTiers.map((tier) => (
                        <a
                          key={tier.name}
                          href={featuredEvent.ticketUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group border border-[#f5f4f0]/12 bg-[#050505] p-4 transition-colors hover:border-[#e10600] touch-manipulation"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] tracking-[0.2em] text-[#9d9b95] uppercase group-hover:text-[#f5f4f0]">
                              {tier.name}
                            </span>
                            <ArrowUpRight className="h-3 w-3 text-[#e10600] opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                          </div>
                          <p className="mt-2 font-editorial text-2xl sm:text-3xl font-medium text-[#f5f4f0] tracking-[-0.02em]">
                            {tier.price}
                          </p>
                          {tier.note && (
                            <p className="mt-1 font-mono text-[9px] tracking-[0.18em] text-[#5d5b57] uppercase">
                              {tier.note}
                            </p>
                          )}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Event Primary Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-[#f5f4f0]/10">
                {featuredEvent.ticketUrl && (
                  <a
                    id={`tour-tickets-${featuredEvent.id}`}
                    href={featuredEvent.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-[#f5f4f0] px-7 py-4 font-mono text-xs font-medium tracking-[0.2em] text-[#050505] uppercase transition-colors duration-300 hover:bg-[#e10600] hover:text-[#f5f4f0] touch-manipulation"
                  >
                    <Ticket className="h-3.5 w-3.5" />
                    <span>Get Tickets · No Stress Ent.</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}

                <Link
                  href="/bookings"
                  className="inline-flex items-center gap-2.5 border border-[#f5f4f0]/20 px-6 py-4 font-mono text-xs tracking-[0.2em] text-[#f5f4f0] uppercase transition-colors hover:border-[#f5f4f0]/60 touch-manipulation"
                >
                  <span>Sponsorship Desk</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#e10600]" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* NEXT EVENTS: COMING SOON */}
        <div className="mt-12 border-t border-[#f5f4f0]/14 pt-12">
          <div className="border border-[#f5f4f0]/10 bg-[#08080a] p-8 sm:p-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.26em] text-[#e10600] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>NEXT EVENTS · COMING SOON</span>
              </div>
              <h3 className="mt-3 font-editorial text-3xl sm:text-4xl font-medium text-[#f5f4f0]">
                2027 Live Dates &amp; Cities:{" "}
                <span className="italic font-normal text-[#f5f4f0]/80">
                  Coming Soon
                </span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9d9b95] font-light">
                Following VickiJazz Live 2.0 in Bayelsa, the next run of live dates
                across Lagos, Bayelsa, and Nigeria will be announced here first.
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
  );
}
