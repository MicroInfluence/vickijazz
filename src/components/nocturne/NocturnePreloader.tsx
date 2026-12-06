"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useAudioEngine } from "@/context/AudioContext";
import { NocturneCanvas } from "./NocturneCanvas";

export function NocturnePreloader() {
  const { introComplete, completeIntro, audioMetricsRef } = useAudioEngine();
  const [progress, setProgress] = useState(0);
  const [hoveredSound, setHoveredSound] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const pointerRef = useRef({ x: 0, y: 0 });

  const ready = progress >= 100;

  // Fast, crisp 1.85s studio spotlight emergence
  useEffect(() => {
    if (introComplete) return;

    const start = performance.now();
    const duration = 1850;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [introComplete]);

  // Global pointer tracking for Nocturne head parallax + subtle 3D stage tilt
  useEffect(() => {
    if (introComplete) return;
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
      setTilt({ rx: ny * 3.2, ry: nx * 4.5 });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [introComplete]);

  // Escape key dismisses preloader cleanly
  useEffect(() => {
    if (introComplete) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") completeIntro(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [introComplete, completeIntro]);

  const revealFactor = Math.min(1, 0.22 + (progress / 100) * 0.78);

  return (
    <AnimatePresence
      onExitComplete={() => {
        setProgress(0);
        setHoveredSound(false);
      }}
    >
      {!introComplete && (
        <motion.div
          id="nocturne-preloader-stage"
          role="dialog"
          aria-modal="true"
          aria-label="VickiJazz Studio Introduction"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[90] flex h-[100dvh] w-full flex-col justify-between bg-[#050505] text-[#f5f4f0] overflow-hidden"
        >
          {/* Overhead Noir Studio Spotlight & Crimson Accent Aura */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* Soft Alabaster Key Pool */}
            <div
              className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 h-[540px] w-[540px] sm:h-[680px] sm:w-[680px] rounded-full transition-opacity duration-700"
              style={{
                opacity: 0.35 + revealFactor * 0.45,
                background:
                  "radial-gradient(circle, rgba(245,244,240,0.11) 0%, rgba(245,244,240,0.035) 38%, rgba(5,5,5,0) 72%)",
              }}
            />

            {/* Crimson Rim Atmosphere (flares when hovering Enter With Sound) */}
            <div
              className="absolute left-[56%] top-[46%] -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] sm:h-[560px] sm:w-[560px] rounded-full transition-all duration-500"
              style={{
                opacity: hoveredSound ? 0.55 : 0.16 * revealFactor,
                transform: `translate(-50%, -50%) scale(${hoveredSound ? 1.12 : 0.96})`,
                background:
                  "radial-gradient(circle, rgba(225,6,0,0.34) 0%, rgba(225,6,0,0.08) 45%, rgba(5,5,5,0) 74%)",
              }}
            />

            {/* Razor-thin Crimson Horizon Line */}
            <div
              className="absolute left-1/2 bottom-[25%] sm:bottom-[23%] -translate-x-1/2 h-[1px] w-[min(78vw,680px)] transition-opacity duration-500"
              style={{
                opacity: hoveredSound ? 0.85 : 0.35 * revealFactor,
                background:
                  "linear-gradient(90deg, transparent 0%, #e10600 50%, transparent 100%)",
              }}
            />
          </div>

          {/* Centerpiece: Photoreal WebGL Nocturne Stage */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center pb-14 sm:pb-10">
            <div
              className="relative h-[44vh] w-[44vh] max-h-[430px] max-w-[430px] min-h-[240px] min-w-[240px] transition-transform duration-300 ease-out"
              style={{
                perspective: "900px",
                transform: `scale(${0.92 + revealFactor * 0.08}) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              <NocturneCanvas
                audioMetricsRef={audioMetricsRef}
                pointerRef={pointerRef}
                afterHoursMode={hoveredSound}
                previewCrimson={hoveredSound}
                revealProgress={revealFactor}
              />

              {/* Grounded Studio Contact Shadow */}
              <div
                className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 h-8 w-[64%] rounded-full blur-xl"
                style={{
                  background: hoveredSound
                    ? "radial-gradient(ellipse, rgba(225,6,0,0.28) 0%, rgba(0,0,0,0.92) 60%, transparent 100%)"
                    : "radial-gradient(ellipse, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.45) 60%, transparent 100%)",
                }}
              />
            </div>
          </div>

          {/* Top Editorial Bar */}
          <div className="relative z-10 flex items-center justify-between px-5 py-5 sm:px-12 sm:py-8">
            <div className="flex items-center gap-3">
              <span
                className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                  hoveredSound ? "bg-[#e10600] shadow-[0_0_10px_#e10600]" : "bg-[#e10600]"
                }`}
              />
              <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.24em] text-[#9d9b95] uppercase">
                VICKIJAZZ // STUDIO ARCHIVE
              </span>
            </div>

            <button
              id="preloader-skip-btn"
              type="button"
              onClick={() => completeIntro(false)}
              className="min-h-[44px] px-2 font-mono text-[11px] tracking-[0.22em] text-[#9d9b95] uppercase transition-colors hover:text-[#f5f4f0] cursor-pointer touch-manipulation"
            >
              SKIP INTRO →
            </button>
          </div>

          {/* Bottom Editorial Title, Progress Rail & Audio Unlock Controls */}
          <div className="relative z-10 px-5 pb-6 sm:px-12 sm:pb-11">
            <div className="mx-auto max-w-6xl">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.26em] text-[#9d9b95] uppercase mb-2">
                    {ready
                      ? "NOCTURNE · STUDIO GUARDIAN READY"
                      : "CALIBRATING STAGE & ANALOG MASTERS"}
                  </p>
                  <h2 className="font-editorial text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-[#f5f4f0] leading-none">
                    VICKI<span className="italic font-normal text-[#f5f4f0]/90">JAZZ</span>
                  </h2>
                </div>

                {/* Progress Counter OR Enter Controls */}
                <div className="flex flex-col items-start sm:items-end gap-4">
                  {!ready ? (
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[10px] tracking-[0.24em] text-[#9d9b95] uppercase">
                        LOADING
                      </span>
                      <span className="font-mono text-3xl sm:text-4xl font-light tracking-[-0.04em] text-[#f5f4f0] tabular-nums">
                        {String(progress).padStart(3, "0")}
                      </span>
                    </div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="flex flex-wrap items-center gap-3"
                    >
                      <button
                        id="preloader-enter-sound-btn"
                        type="button"
                        onMouseEnter={() => setHoveredSound(true)}
                        onMouseLeave={() => setHoveredSound(false)}
                        onFocus={() => setHoveredSound(true)}
                        onBlur={() => setHoveredSound(false)}
                        onClick={() => completeIntro(true)}
                        className="group inline-flex min-h-[44px] items-center gap-3 bg-[#f5f4f0] px-5 sm:px-6 py-3 text-[11px] sm:text-xs font-medium tracking-[0.2em] text-[#050505] uppercase transition-all duration-300 hover:bg-[#e10600] hover:text-[#f5f4f0] cursor-pointer touch-manipulation"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>Enter With Sound</span>
                      </button>

                      <button
                        id="preloader-enter-silent-btn"
                        type="button"
                        onClick={() => completeIntro(false)}
                        className="inline-flex min-h-[44px] items-center gap-2.5 border border-[#f5f4f0]/20 bg-[#050505]/70 px-5 py-3 text-[11px] sm:text-xs font-medium tracking-[0.2em] text-[#f5f4f0]/85 uppercase backdrop-blur-sm transition-colors hover:border-[#f5f4f0]/55 hover:text-[#f5f4f0] cursor-pointer touch-manipulation"
                      >
                        <VolumeX className="h-3.5 w-3.5" />
                        <span>Enter Silent</span>
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Minimalist Hairline Progress Track */}
              <div className="mt-5 sm:mt-6 h-[1px] w-full bg-[#f5f4f0]/12 overflow-hidden">
                <div
                  className="h-full bg-[#e10600] transition-all duration-150 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
