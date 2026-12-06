"use client";

import React from "react";
import { AudioProvider, useAudioEngine } from "@/context/AudioContext";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { AudioPlayerDock } from "./AudioPlayerDock";
import { NocturnePreloader } from "./nocturne/NocturnePreloader";
import { NocturneCompanion } from "./nocturne/NocturneCompanion";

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

      {/* Act 1: Photoreal Nocturne Studio Preloader */}
      <NocturnePreloader />

      {/* Persistent Editorial Navigation */}
      <Navigation />

      {/* Active Page Content */}
      <main className="relative z-10 min-h-screen">{children}</main>

      {/* Shared Editorial Footer */}
      <Footer />

      {/* Act 2: Subtle On-Page Photoreal Nocturne Guardian */}
      <NocturneCompanion />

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
