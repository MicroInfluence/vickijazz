"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll & handle Escape while mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isHome = pathname === "/";

  return (
    <>
      <header
        id="main-navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled || !isHome
            ? "bg-[#050505]/90 backdrop-blur-xl border-b border-[#f5f4f0]/10 py-3.5 sm:py-4"
            : "bg-transparent py-5 sm:py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-10">
          {/* Editorial Wordmark */}
          <Link
            href="/"
            id="nav-brand-link"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-3 focus:outline-none touch-manipulation"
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
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              id="nav-replay-intro-btn"
              type="button"
              onClick={replayIntro}
              title="Replay Nocturne Studio Intro"
              className="hidden lg:inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-[#9d9b95] uppercase transition-colors hover:text-[#f5f4f0] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Intro</span>
            </button>

            <button
              id="nav-audio-toggle-btn"
              type="button"
              onClick={() => (isPlaying ? toggleMute() : togglePlay())}
              className="inline-flex h-10 sm:h-auto items-center gap-2 border border-[#f5f4f0]/15 px-3.5 py-2 font-mono text-[10px] tracking-[0.2em] text-[#f5f4f0] uppercase transition-colors hover:border-[#f5f4f0]/45 cursor-pointer touch-manipulation"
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

            {/* Mobile Hamburger Button (44px touch target, iOS & Android safe) */}
            <button
              id="nav-mobile-menu-btn"
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close Menu" : "Open Menu"}
              className="relative z-10 inline-flex md:hidden h-11 w-11 items-center justify-center border border-[#f5f4f0]/25 bg-[#050505]/85 text-[#f5f4f0] active:border-[#e10600] active:bg-[#e10600] touch-manipulation select-none cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer (portaled to body at z-100 for iOS Safari) */}
      {mounted &&
        mobileOpen &&
        createPortal(
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            data-lenis-prevent
            className="fixed inset-0 z-[100] h-[100dvh] w-full flex flex-col justify-between bg-[#050505] px-6 pb-10 pt-5 md:hidden overflow-y-auto overscroll-contain"
          >
          <div>
            {/* Drawer Top Bar */}
            <div className="flex items-center justify-between pb-6 border-b border-[#f5f4f0]/10">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 touch-manipulation"
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isPlaying ? "bg-[#e10600]" : "bg-[#f5f4f0]/40"
                  }`}
                />
                <span className="font-editorial text-2xl font-semibold tracking-[-0.02em] text-[#f5f4f0]">
                  VICKI<span className="italic font-normal">JAZZ</span>
                </span>
              </Link>

              <button
                id="nav-mobile-close-btn"
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close Menu"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#f5f4f0]/25 bg-[#0b0b0d] text-[#f5f4f0] active:bg-[#e10600] touch-manipulation cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Primary Page Links */}
            <nav className="mt-8 flex flex-col gap-4" aria-label="Mobile pages">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline gap-4 border-b border-[#f5f4f0]/10 pb-3.5 touch-manipulation"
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
                    className="flex items-baseline gap-4 border-b border-[#f5f4f0]/10 pb-3.5 touch-manipulation"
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
          </div>

          {/* Drawer Footer Socials & Management */}
          <div className="mt-10 space-y-5 border-t border-[#f5f4f0]/10 pt-6">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                replayIntro();
              }}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#f5f4f0]/20 px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-[#f5f4f0]/90 uppercase active:border-[#e10600] touch-manipulation cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#e10600]" />
              <span>Replay Nocturne Intro</span>
            </button>

            <p className="font-mono text-[10px] tracking-[0.24em] text-[#5d5b57] uppercase">
              STREAM &amp; FOLLOW · {ARTIST_PROFILE.management}
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-3">
              {ARTIST_PROFILE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.2em] text-[#9d9b95] uppercase hover:text-[#f5f4f0] touch-manipulation"
                >
                  <span>{s.label}</span>
                  <ArrowUpRight className="h-3 w-3 text-[#e10600]" />
                </a>
              ))}
            </div>
          </div>
        </div>,
          document.body
        )}
    </>
  );
}
