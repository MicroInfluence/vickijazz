"use client";

import React, { useEffect, useRef } from "react";
import {
  Cat,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { CatCompanionMode, useAudioEngine } from "@/context/AudioContext";

function formatSeconds(sec: number) {
  if (!Number.isFinite(sec) || sec <= 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function AudioPlayerDock() {
  const {
    currentAlbum,
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    togglePlay,
    nextTrack,
    prevTrack,
    seek,
    setVolume,
    toggleMute,
    catMode,
    setCatMode,
    audioMetricsRef,
  } = useAudioEngine();

  const cycleCatMode = () => {
    const order: CatCompanionMode[] = ["perched", "prowl", "hidden"];
    const next = order[(order.indexOf(catMode) + 1) % order.length];
    setCatMode(next);
  };

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Live 60fps Crimson & Alabaster Audio Spectrum Visualizer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const { bins, isPlaying: playing } = audioMetricsRef.current;
      const barCount = 26;
      const gap = 3;
      const barW = (w - gap * (barCount - 1)) / barCount;

      for (let i = 0; i < barCount; i++) {
        const val = playing ? bins[i + 1] / 255 : 0.05;
        const barH = Math.max(2, val * h * 0.92);
        const x = i * (barW + gap);
        const y = h - barH;

        // Low/bass bars glow surgical crimson; upper harmonics glow crisp alabaster
        ctx.fillStyle =
          playing && val > 0.35
            ? "#e10600"
            : playing
            ? "rgba(245, 244, 240, 0.72)"
            : "rgba(245, 244, 240, 0.18)";
        ctx.fillRect(x, y, barW, barH);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [audioMetricsRef]);

  return (
    <aside
      id="studio-audio-dock"
      aria-label="Persistent music player"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#f5f4f0]/12 bg-[#070709]/92 backdrop-blur-xl"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 h-[76px] flex items-center justify-between gap-4">
        {/* LEFT: Active Album Art + Track Title */}
        <div className="flex items-center gap-3.5 min-w-0 w-[42%] sm:w-[28%]">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden bg-[#121216] border border-[#f5f4f0]/10">
            <img
              src={currentAlbum.coverImage}
              alt={currentAlbum.title}
              className="h-full w-full object-cover"
            />
            {isPlaying && (
              <span className="absolute bottom-1 right-1 h-2 w-2 rounded-full bg-[#e10600]" />
            )}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-[#f5f4f0]">
              {currentTrack.title}
            </p>
            <p className="truncate font-mono text-[10px] tracking-[0.18em] text-[#9d9b95] uppercase">
              {currentAlbum.title} · {currentTrack.bpm} BPM
            </p>
          </div>
        </div>

        {/* CENTER: Transport Controls + Interactive Scrubber */}
        <div className="flex flex-col items-center justify-center flex-1 max-w-md">
          <div className="flex items-center gap-4">
            <button
              id="player-prev-btn"
              type="button"
              onClick={prevTrack}
              aria-label="Previous track"
              className="text-[#9d9b95] transition-colors hover:text-[#f5f4f0] cursor-pointer"
            >
              <SkipBack className="h-4 w-4" />
            </button>

            <button
              id="player-play-pause-btn"
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause" : "Play"}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer ${
                isPlaying
                  ? "bg-[#e10600] text-[#f5f4f0]"
                  : "bg-[#f5f4f0] text-[#050505] hover:bg-[#e10600] hover:text-[#f5f4f0]"
              }`}
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 fill-current" />
              ) : (
                <Play className="h-4 w-4 fill-current ml-0.5" />
              )}
            </button>

            <button
              id="player-next-btn"
              type="button"
              onClick={nextTrack}
              aria-label="Next track"
              className="text-[#9d9b95] transition-colors hover:text-[#f5f4f0] cursor-pointer"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2.5 w-full mt-1.5">
            <span className="font-mono text-[9px] tabular-nums text-[#5d5b57] w-7 text-right">
              {formatSeconds(currentTime)}
            </span>
            <input
              aria-label="Seek track progress"
              type="range"
              min={0}
              max={duration || 10}
              step={0.1}
              value={Math.min(currentTime, duration || 10)}
              onChange={(e) => seek(Number(e.target.value))}
              className="studio-range flex-1"
            />
            <span className="font-mono text-[9px] tabular-nums text-[#5d5b57] w-7">
              {formatSeconds(duration)}
            </span>
          </div>
        </div>

        {/* RIGHT: Live Crimson Visualizer + Volume + Nocturne Mode */}
        <div className="flex items-center justify-end gap-3 sm:gap-4 md:w-[34%]">
          <canvas
            ref={canvasRef}
            width={108}
            height={26}
            aria-label="Live audio frequency spectrum"
            className="hidden lg:block shrink-0"
          />

          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute" : "Mute"}
              className="text-[#9d9b95] hover:text-[#f5f4f0] cursor-pointer"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
            </button>
            <input
              aria-label="Volume"
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="studio-range w-16"
            />
          </div>

          <button
            id="player-cat-mode-btn"
            type="button"
            onClick={cycleCatMode}
            title="Cycle Nocturne companion mode: Perch, Prowl, or Hide"
            aria-label={`Nocturne companion mode: ${catMode}. Click to change.`}
            className={`inline-flex h-9 items-center gap-1.5 border px-2.5 font-mono text-[9px] tracking-[0.18em] uppercase transition-colors cursor-pointer touch-manipulation ${
              catMode === "hidden"
                ? "border-[#f5f4f0]/12 text-[#5d5b57] hover:border-[#f5f4f0]/30 hover:text-[#9d9b95]"
                : "border-[#f5f4f0]/20 text-[#f5f4f0]/85 hover:border-[#e10600]"
            }`}
          >
            <Cat
              className={`h-3.5 w-3.5 ${
                catMode === "hidden"
                  ? "text-[#5d5b57]"
                  : isPlaying
                  ? "text-[#e10600]"
                  : "text-[#f5a623]"
              }`}
            />
            <span className="hidden sm:inline">
              {catMode === "perched"
                ? "Perch"
                : catMode === "prowl"
                ? "Prowl"
                : "Off"}
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}
