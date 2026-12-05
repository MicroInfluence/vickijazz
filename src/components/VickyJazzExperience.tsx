"use client";

import React from "react";
import dynamic from "next/dynamic";
import { AudioProvider, useAudioEngine } from "@/context/AudioContext";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { Navigation } from "./Navigation";
import { HeroSection } from "./HeroSection";
import { DiscographySection } from "./DiscographySection";
import { VisualsAndTourSection } from "./VisualsAndTourSection";
import { StoryAndBookingSection } from "./StoryAndBookingSection";
import { AudioPlayerDock } from "./AudioPlayerDock";

const CatPreloader = dynamic(
  () => import("./three/CatPreloader").then((m) => m.CatPreloader),
  { ssr: false }
);

const CatCompanion = dynamic(
  () => import("./three/CatCompanion").then((m) => m.CatCompanion),
  { ssr: false }
);

function ExperienceShell() {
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

      {/* Main Editorial Architecture */}
      <Navigation />

      <main className="relative z-10">
        <HeroSection />
        <DiscographySection />
        <VisualsAndTourSection />
        <StoryAndBookingSection />
      </main>

      {/* Act 2: Persistent Interactive 3D Black Cat Companion */}
      <CatCompanion />

      {/* Persistent Studio Console Audio Player */}
      <AudioPlayerDock />
    </SmoothScrollProvider>
  );
}

export function VickyJazzExperience() {
  return (
    <AudioProvider>
      <ExperienceShell />
    </AudioProvider>
  );
}
