"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EyeOff, MoonStar } from "lucide-react";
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
  } = useAudioEngine();

  const [whisper, setWhisper] = useState<string | null>(null);
  const [flashCount, setFlashCount] = useState(0);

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

  return (
    <div
      id="nocturne-companion-layer"
      className="pointer-events-none fixed bottom-[76px] right-2 sm:right-5 z-30"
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

      {/* Static Perched Interactive Nocturne */}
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
        className="group pointer-events-auto relative h-[108px] w-[108px] sm:h-[148px] sm:w-[148px] lg:h-[168px] lg:w-[168px] cursor-pointer select-none touch-manipulation focus:outline-none"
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
          afterHoursMode={afterHoursMode}
          interactiveFlash={flashCount}
        />

        {/* Subtle Hover Micro-Controls (Desktop hover only) */}
        <div className="pointer-events-auto absolute bottom-1.5 right-1.5 hidden sm:flex items-center gap-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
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
  );
}
