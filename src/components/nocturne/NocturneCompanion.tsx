"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EyeOff, Footprints, MoonStar } from "lucide-react";
import { useAudioEngine } from "@/context/AudioContext";
import { NocturneCanvas } from "./NocturneCanvas";

export function NocturneCompanion() {
  const {
    introComplete,
    catMode,
    setCatMode,
    isPlaying,
    afterHoursMode,
    toggleAfterHours,
    audioMetricsRef,
    scrollMetricsRef,
  } = useAudioEngine();

  const pointerRef = useRef({ x: 0, y: 0 });
  const [whisper, setWhisper] = useState<string | null>(null);
  const [flashCount, setFlashCount] = useState(0);
  const [prowlX, setProwlX] = useState(82); // viewport % across console ledge
  const [prowlFacingLeft, setProwlFacingLeft] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Track pointer so perched Nocturne follows the visitor subtly
  useEffect(() => {
    if (!introComplete || catMode === "hidden") return;
    const onMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [introComplete, catMode]);

  // Smooth autonomous horizontal glide along audio dock when in "prowl" mode
  useEffect(() => {
    if (!introComplete || catMode !== "prowl" || reducedMotion) return;

    let x = 82;
    let dir = -1;
    let pause = 0;
    let prev = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;

      if (pause > 0) {
        pause -= dt;
      } else {
        const scrollBoost = Math.min(8, Math.abs(scrollMetricsRef.current.velocity) * 0.25);
        x += dir * (5.2 + scrollBoost) * dt;
        if (x <= 8) {
          x = 8;
          dir = 1;
          pause = 0.85;
          setProwlFacingLeft(false);
        } else if (x >= 84) {
          x = 84;
          dir = -1;
          pause = 0.85;
          setProwlFacingLeft(true);
        }
        setProwlX(x);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [introComplete, catMode, reducedMotion, scrollMetricsRef]);

  const showWhisper = (msg: string) => {
    setWhisper(msg);
    setTimeout(() => {
      setWhisper((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const handleCatClick = () => {
    setFlashCount((n) => n + 1);
    toggleAfterHours();
    showWhisper(
      !afterHoursMode
        ? "NOCTURNE · AFTER-HOURS CRIMSON ON"
        : "NOCTURNE · MONOCHROME STUDIO MODE"
    );
  };

  if (!introComplete || catMode === "hidden") return null;

  const isProwl = catMode === "prowl" && !reducedMotion;

  return (
    <div
      id="nocturne-companion-layer"
      className="pointer-events-none fixed bottom-[76px] left-0 right-0 z-30 h-0"
    >
      <div
        className="pointer-events-none absolute bottom-0 transition-transform duration-200 ease-out"
        style={
          isProwl
            ? {
                left: `${prowlX}%`,
                transform: "translateX(-50%)",
              }
            : {
                right: "10px",
              }
        }
      >
        {/* Ephemeral Status Whisper above Nocturne */}
        <AnimatePresence>
          {whisper && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="pointer-events-none absolute -top-8 right-1 whitespace-nowrap bg-[#0b0b0d]/92 px-3 py-1 font-mono text-[9px] sm:text-[10px] tracking-[0.2em] text-[#f5f4f0] uppercase border border-[#f5f4f0]/14 backdrop-blur-md"
            >
              {whisper}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Compact Transparent Interactive Nocturne Hit Area */}
        <div
          role="button"
          tabIndex={0}
          onClick={handleCatClick}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleCatClick();
            }
          }}
          aria-label="Nocturne studio guardian. Activate to toggle After-Hours crimson lighting."
          title="Click Nocturne to toggle After-Hours Crimson lighting"
          className={`group pointer-events-auto relative cursor-pointer select-none touch-manipulation focus:outline-none ${
            isProwl
              ? "h-[112px] w-[112px] sm:h-[138px] sm:w-[138px]"
              : "h-[104px] w-[104px] sm:h-[144px] sm:w-[144px] lg:h-[164px] lg:w-[164px]"
          }`}
        >
          {/* Subtle Obsidian & Crimson Under-Glow */}
          <div
            className="pointer-events-none absolute inset-x-4 bottom-0 h-5 rounded-full blur-md transition-opacity duration-500"
            style={{
              background:
                afterHoursMode || isPlaying
                  ? "radial-gradient(ellipse, rgba(225,6,0,0.42) 0%, rgba(0,0,0,0.85) 68%, transparent 100%)"
                  : "radial-gradient(ellipse, rgba(0,0,0,0.82) 0%, transparent 75%)",
            }}
          />

          <NocturneCanvas
            audioMetricsRef={audioMetricsRef}
            pointerRef={pointerRef}
            afterHoursMode={afterHoursMode}
            flipX={isProwl ? prowlFacingLeft : false}
            interactiveFlash={flashCount}
          />

          {/* Subtle Hover Micro-Controls (Desktop hover, non-intrusive) */}
          <div className="pointer-events-auto absolute bottom-1.5 right-1.5 hidden sm:flex items-center gap-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <button
              id="cat-toggle-prowl-btn"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const next = isProwl ? "perched" : "prowl";
                setCatMode(next);
                showWhisper(
                  next === "prowl"
                    ? "NOCTURNE · PROWLING THE LEDGE"
                    : "NOCTURNE · PERCHED IN STUDIO"
                );
              }}
              className="flex items-center gap-1 bg-[#0b0b0d]/92 px-2 py-1 font-mono text-[9px] tracking-[0.16em] text-[#f5f4f0]/90 uppercase border border-[#f5f4f0]/15 hover:border-[#f5f4f0]/45 cursor-pointer"
              title={isProwl ? "Sit on perch" : "Let Nocturne glide the ledge"}
            >
              <Footprints className="h-2.5 w-2.5 text-[#e10600]" />
              <span>{isProwl ? "Perch" : "Prowl"}</span>
            </button>

            <button
              id="cat-toggle-lighting-btn"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleCatClick();
              }}
              className="flex items-center gap-1 bg-[#0b0b0d]/92 px-1.5 py-1 text-[#f5f4f0]/90 border border-[#f5f4f0]/15 hover:border-[#f5f4f0]/45 cursor-pointer"
              title="Toggle After-Hours Crimson Lighting"
            >
              <MoonStar
                className={`h-2.5 w-2.5 ${
                  afterHoursMode || isPlaying ? "text-[#e10600]" : "text-[#f5a623]"
                }`}
              />
            </button>

            <button
              id="cat-hide-btn"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setCatMode("hidden");
              }}
              className="flex items-center justify-center bg-[#0b0b0d]/92 p-1 text-[#9d9b95] border border-[#f5f4f0]/15 hover:text-[#f5f4f0] cursor-pointer"
              title="Hide Nocturne"
            >
              <EyeOff className="h-2.5 w-2.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
