"use client";

import React from "react";
import dynamic from "next/dynamic";
import { AudioProvider, useAudioEngine } from "@/context/AudioContext";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { AudioPlayerDock } from "./AudioPlayerDock";

const CatPreloader = dynamic(
  () => import("./three/CatPreloader").then((m) => m.CatPreloader),
  { ssr: false }
);

const CatCompanion = dynamic(
  () => import("./three/CatCompanion").then((m) => m.CatCompanion),
  { ssr: false }
);

function ExperienceShell({ children }: { children: React.ReactNode }) {
  const { afterHoursMode, isPlaying } = useAudioEngine();

  return (
    <SmoothScrollProvider>
      {/* Subtle 35mm Analog Grain & After-Hours Crimson Lighting Wash */}
      <div className="film-grain" aria-hidden="true" />
      <div
        className="after-hours-wash"
        style={{ opacity: afterHoursMode ? 1 : isPlaying ? 0.55 : 0 }}
        aria-hidden="true"
      />

      {/* Act 1: Fullscreen 3D Black American Shorthair Preloader */}
      <CatPreloader />

      {/* Persistent Editorial Navigation */}
      <Navigation />

      {/* Active Page Content */}
      <main className="relative z-10 min-h-screen">{children}</main>

      {/* Shared Editorial Footer */}
      <Footer />

      {/* Act 2: Persistent Interactive 3D Black Cat Companion */}
      <CatCompanion />

      {/* Persistent Studio Console Audio Player */}
      <AudioPlayerDock />
    </SmoothScrollProvider>
  );
}

export function VickyJazzExperience({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AudioProvider>
      <ExperienceShell>{children}</ExperienceShell>
    </AudioProvider>
  );
}
