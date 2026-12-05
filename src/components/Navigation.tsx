"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, RotateCcw, Volume2, VolumeX, X } from "lucide-react";
import { ARTIST_PROFILE } from "@/data/vickyjazz";
import { useAudioEngine } from "@/context/AudioContext";

const NAV_LINKS = [
  { label: "Discography", href: "/discography" },
  { label: "Tour", href: "/tour" },
  { label: "Visuals", href: "/visuals" },
  { label: "Story", href: "/story" },
  { label: "Bookings", href: "/bookings" },
];

export function Navigation() {
  const pathname = usePathname();
  const { isPlaying, isMuted, toggleMute, togglePlay, replayIntro } = useAudioEngine();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";

  return (
    <>
      <header
        id="main-navigation"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled || !isHome
            ? "bg-[#050505]/86 backdrop-blur-xl border-b border-[#f5f4f0]/10 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-10">
          {/* Editorial Wordmark */}
          <Link
            href="/"
            id="nav-brand-link"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-3 focus:outline-none"
          >
            <span
              className={`h-2 w-2 rounded-full transition-colors duration-500 ${
                isPlaying ? "bg-[#e10600]" : "bg-[#f5f4f0]/40 group-hover:bg-[#e10600]"
              }`}
            />
            <span className="font-editorial text-2xl sm:text-[26px] font-semibold tracking-[-0.02em] text-[#f5f4f0]">
              VICKI<span className="italic font-normal">JAZZ</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative font-mono text-[11px] tracking-[0.22em] uppercase transition-colors after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:h-[1px] after:bg-[#e10600] after:transition-all after:duration-300 ${
                    active
                      ? "text-[#f5f4f0] after:w-full"
                      : "text-[#9d9b95] hover:text-[#f5f4f0] after:w-0 hover:after:w-full"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Studio Utility Controls */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              id="nav-replay-intro-btn"
              type="button"
              onClick={replayIntro}
              title="Replay 3D Black Cat Intro"
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-[#9d9b95] uppercase transition-colors hover:text-[#f5f4f0] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>3D Intro</span>
            </button>

            <button
              id="nav-audio-toggle-btn"
              type="button"
              onClick={() => (isPlaying ? toggleMute() : togglePlay())}
              className="inline-flex items-center gap-2 border border-[#f5f4f0]/15 px-3.5 py-2 font-mono text-[10px] tracking-[0.2em] text-[#f5f4f0] uppercase transition-colors hover:border-[#f5f4f0]/45 cursor-pointer"
              aria-label={isPlaying && !isMuted ? "Mute audio" : "Play audio"}
            >
              {isPlaying && !isMuted ? (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#e10600]" />
                  <span className="hidden sm:inline">Sound On</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-[#9d9b95]" />
                  <span className="hidden sm:inline">Play Sound</span>
                </>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              id="nav-mobile-menu-btn"
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex md:hidden items-center justify-center border border-[#f5f4f0]/15 p-2 text-[#f5f4f0]"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#050505]/98 px-8 pt-28 pb-28 backdrop-blur-xl md:hidden overflow-y-auto"
          >
            <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline gap-4 border-b border-[#f5f4f0]/10 pb-3.5"
              >
                <span className="font-mono text-xs text-[#e10600]">00</span>
                <span
                  className={`font-editorial text-3xl ${
                    pathname === "/" ? "text-[#f5f4f0] italic" : "text-[#9d9b95]"
                  }`}
                >
                  Home
                </span>
              </Link>
              {NAV_LINKS.map((link, idx) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline gap-4 border-b border-[#f5f4f0]/10 pb-3.5"
                  >
                    <span className="font-mono text-xs text-[#e10600]">
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-editorial text-3xl ${
                        active ? "text-[#f5f4f0] italic" : "text-[#f5f4f0]/85"
                      }`}
                    >
                      {link.label}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 space-y-5">
              <div className="flex flex-wrap gap-4 border-t border-[#f5f4f0]/10 pt-5">
                {ARTIST_PROFILE.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.2em] text-[#9d9b95] uppercase hover:text-[#f5f4f0]"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="h-3 w-3 text-[#e10600]" />
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  replayIntro();
                }}
                className="inline-flex w-fit items-center gap-2 font-mono text-xs tracking-[0.22em] text-[#9d9b95] uppercase"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#e10600]" />
                <span>Replay 3D Cat Stage</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
