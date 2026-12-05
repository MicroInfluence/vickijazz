"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, Disc3, Film, Pause, Play, Sparkles } from "lucide-react";
import { ALBUMS, ARTIST_PROFILE } from "@/data/vickyjazz";
import { useAudioEngine } from "@/context/AudioContext";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const {
    currentTrack,
    isPlaying,
    playTrack,
    introComplete,
    catMode,
    setCatMode,
  } = useAudioEngine();

  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [revealColor, setRevealColor] = useState(false);
  const [videoPaused, setVideoPaused] = useState(false);

  const flagshipAlbum = ALBUMS[0];
  const flagshipTrack = flagshipAlbum.tracks[0];
  const isFlagshipPlaying = isPlaying && currentTrack.id === flagshipTrack.id;

  // Ensure muted autoplay on desktop & mobile (including cached/hydrated video)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }

    const attemptPlay = () => {
      video.muted = true;
      video.play().catch(() => {});
    };

    attemptPlay();
    video.addEventListener("loadeddata", attemptPlay);
    video.addEventListener("canplay", attemptPlay);

    // Fallback unlock on first tap/click if mobile browser deferred autoplay
    const unlockOnGesture = () => {
      if (video.paused) {
        attemptPlay();
      }
      window.removeEventListener("touchstart", unlockOnGesture);
      window.removeEventListener("pointerdown", unlockOnGesture);
    };
    window.addEventListener("touchstart", unlockOnGesture, { passive: true });
    window.addEventListener("pointerdown", unlockOnGesture, { passive: true });

    return () => {
      video.removeEventListener("loadeddata", attemptPlay);
      video.removeEventListener("canplay", attemptPlay);
      window.removeEventListener("touchstart", unlockOnGesture);
      window.removeEventListener("pointerdown", unlockOnGesture);
    };
  }, []);

  const toggleHeroVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setVideoPaused(false)).catch(() => {});
    } else {
      video.pause();
      setVideoPaused(true);
    }
  };

  // Editorial GSAP entrance & subtle portrait scroll parallax
  useEffect(() => {
    if (!introComplete || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-reveal",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      if (portraitWrapRef.current) {
        gsap.to(portraitWrapRef.current, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (videoWrapRef.current) {
        gsap.to(videoWrapRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [introComplete]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-24 sm:pt-32 sm:pb-28 overflow-hidden border-b border-[#f5f4f0]/10"
    >
      {/* Full-Bleed B&W Editorial Video Backdrop */}
      <div
        ref={videoWrapRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-12 inset-x-0 overflow-hidden bg-[#050505]"
      >
        <video
          ref={videoRef}
          src={ARTIST_PROFILE.heroVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onPlay={() => setVideoPaused(false)}
          onPause={() => setVideoPaused(true)}
          className="absolute inset-0 h-full w-full object-cover object-center scale-[1.03] video-noir opacity-100"
        />

        {/* Editorial Noir Scrim for crisp typography contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(5,5,5,0.72) 0%, rgba(5,5,5,0.44) 48%, rgba(5,5,5,0.28) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(5,5,5,0.58) 0%, transparent 22%, transparent 68%, rgba(5,5,5,0.96) 100%)",
          }}
        />
      </div>

      {/* Subtle Ambient Stage Spotlight Depth */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          background: isPlaying
            ? "radial-gradient(ellipse 68% 55% at 72% 38%, rgba(245,244,240,0.06) 0%, rgba(225,6,0,0.09) 42%, transparent 74%)"
            : "radial-gradient(ellipse 68% 55% at 72% 38%, rgba(245,244,240,0.06) 0%, rgba(225,6,0,0.04) 42%, transparent 74%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT EDITORIAL COLUMN */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Clean Editorial Metadata Line (No Biscuit Pill) */}
            <div className="hero-reveal flex items-center gap-4 mb-6">
              <span className="h-[1px] w-10 bg-[#e10600]" />
              <span className="font-mono text-[11px] tracking-[0.26em] text-[#9d9b95] uppercase">
                {ARTIST_PROFILE.location} · EDITION IV
              </span>
            </div>

            {/* Monumental Tightly-Tracked H1 */}
            <h1 className="hero-reveal font-editorial text-[clamp(3.3rem,8.4vw,7.4rem)] font-medium leading-[0.92] tracking-[-0.04em] text-[#f5f4f0] whitespace-nowrap">
              VICKI<span className="italic font-normal text-[#f5f4f0]/95">JAZZ</span>
              <span className="text-[#e10600]">.</span>
            </h1>

            <p className="hero-reveal mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-[#9d9b95] font-light">
              {ARTIST_PROFILE.bioLead}
            </p>

            {/* Tactile Primary & Secondary Actions */}
            <div className="hero-reveal mt-10 flex flex-wrap items-center gap-4">
              <button
                id="hero-play-flagship-btn"
                type="button"
                onClick={() => playTrack(flagshipAlbum, flagshipTrack)}
                className="group inline-flex items-center gap-3.5 bg-[#f5f4f0] px-7 py-4 text-xs font-medium tracking-[0.2em] text-[#050505] uppercase transition-all duration-300 hover:bg-[#e10600] hover:text-[#f5f4f0] cursor-pointer"
              >
                {isFlagshipPlaying ? (
                  <Pause className="h-3.5 w-3.5 fill-current" />
                ) : (
                  <Play className="h-3.5 w-3.5 fill-current" />
                )}
                <span>
                  {isFlagshipPlaying
                    ? `Pause ${flagshipTrack.title}`
                    : `Listen: ${flagshipTrack.title}`}
                </span>
              </button>

              <Link
                id="hero-explore-discography-link"
                href="/discography"
                className="group inline-flex items-center gap-3 border border-[#f5f4f0]/20 px-7 py-4 text-xs font-medium tracking-[0.2em] text-[#f5f4f0] uppercase transition-colors hover:border-[#f5f4f0]/60"
              >
                <Disc3 className="h-3.5 w-3.5 text-[#e10600] transition-transform duration-500 group-hover:rotate-90" />
                <span>Explore Discography</span>
              </Link>
            </div>

            {/* Subtle Companion Mode Shortcut Row */}
            <div className="hero-reveal mt-12 pt-7 border-t border-[#f5f4f0]/10 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {ARTIST_PROFILE.stats.map((item) => (
                <div key={item.label}>
                  <p className="font-editorial text-2xl sm:text-3xl font-medium text-[#f5f4f0] tracking-[-0.02em]">
                    {item.value}
                  </p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-[#9d9b95] uppercase">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT EDITORIAL STAGE PORTRAIT (VickiJazz Real Photo) */}
          <div className="lg:col-span-5 relative">
            <div
              ref={portraitWrapRef}
              className="hero-reveal group relative mx-auto max-w-[460px] lg:max-w-none"
            >
              {/* Crisp Offset Architectural Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0b0b0d]">
                <img
                  src={ARTIST_PROFILE.heroPhoto}
                  alt="VickiJazz performing live on stage with band"
                  className={`h-full w-full object-cover object-top scale-[1.01] group-hover:scale-[1.04] photo-noir ${
                    revealColor ? "photo-color-active" : ""
                  }`}
                />

                {/* Dramatic Bottom & Top Dark Studio Fade */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(5,5,5,0.28) 0%, transparent 25%, transparent 62%, rgba(5,5,5,0.92) 100%)",
                  }}
                />

                {/* Top-Left Minimal Recording Stamp */}
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#050505]/75 px-3 py-1.5 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e10600]" />
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#f5f4f0]/90 uppercase">
                    LIVE ARCHIVE · 2026
                  </span>
                </div>

                {/* Top-Right Noir / Original Color Toggle */}
                <button
                  id="hero-color-toggle-btn"
                  type="button"
                  onClick={() => setRevealColor((prev) => !prev)}
                  className="absolute top-4 right-4 bg-[#050505]/75 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-[#9d9b95] uppercase backdrop-blur-md transition-colors hover:text-[#f5f4f0] cursor-pointer"
                >
                  {revealColor ? "B&W Noir" : "Stage Color"}
                </button>

                {/* Bottom Caption Inside Frame */}
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.22em] text-[#e10600] uppercase">
                      NEW RELEASE OUT NOW
                    </p>
                    <p className="mt-1 font-editorial text-2xl italic text-[#f5f4f0]">
                      {flagshipAlbum.title}
                    </p>
                  </div>
                  <span className="font-mono text-[9px] tracking-[0.18em] text-[#9d9b95] uppercase">
                    {ARTIST_PROFILE.heroCredit}
                  </span>
                </div>
              </div>

              {/* Interactive Nocturne Companion Toggle Note below Portrait */}
              <div className="mt-4 flex items-center justify-between text-[#9d9b95]">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase">
                  STUDIO MUSE · NOCTURNE (3D)
                </span>
                <button
                  id="hero-cat-prowl-trigger"
                  type="button"
                  onClick={() =>
                    setCatMode(catMode === "prowl" ? "perched" : "prowl")
                  }
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-[#f5f4f0]/80 uppercase transition-colors hover:text-[#e10600] cursor-pointer"
                >
                  <Sparkles className="h-3 w-3 text-[#e10600]" />
                  <span>
                    {catMode === "prowl"
                      ? "Call Cat to Perch"
                      : "Let Cat Prowl Ledge"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Anchor Cue */}
      <div className="relative z-10 mx-auto mt-12 w-full max-w-7xl px-6 sm:px-10 flex items-center justify-between">
        <a
          href="#chapters"
          className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-[#9d9b95] uppercase transition-colors hover:text-[#f5f4f0]"
        >
          <span>SCROLL TO EXPLORE ARCHIVE</span>
          <ArrowDownRight className="h-3.5 w-3.5 text-[#e10600]" />
        </a>

        <div className="flex items-center gap-5">
          <button
            id="hero-video-toggle-btn"
            type="button"
            onClick={toggleHeroVideo}
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#9d9b95] uppercase transition-colors hover:text-[#f5f4f0] cursor-pointer"
          >
            <Film className="h-3 w-3 text-[#e10600]" />
            <span>{videoPaused ? "Play B&W Reel" : "Pause B&W Reel"}</span>
          </button>
          <span className="hidden sm:inline font-mono text-[10px] tracking-[0.22em] text-[#5d5b57] uppercase">
            33⅓ RPM · STEREO ANALOG MASTER
          </span>
        </div>
      </div>
    </section>
  );
}
