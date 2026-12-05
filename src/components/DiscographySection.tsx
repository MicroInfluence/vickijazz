"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Disc3, Pause, Play } from "lucide-react";
import { ALBUMS, Album } from "@/data/vickyjazz";
import { useAudioEngine } from "@/context/AudioContext";

export function DiscographySection() {
  const { currentAlbum, currentTrack, isPlaying, playTrack } = useAudioEngine();
  const [selectedAlbumId, setSelectedAlbumId] = useState<string>(ALBUMS[0].id);
  const [sleeveHovered, setSleeveHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const activeAlbum: Album =
    ALBUMS.find((a) => a.id === selectedAlbumId) ?? ALBUMS[0];

  const isSelectedAlbumPlaying = isPlaying && currentAlbum.id === activeAlbum.id;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 12 });
  };

  const resetTilt = () => {
    setSleeveHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      id="discography"
      className="relative pt-32 pb-24 sm:pt-36 sm:pb-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-[11px] tracking-[0.26em] text-[#e10600]">
                01
              </span>
              <span className="h-[1px] w-8 bg-[#f5f4f0]/20" />
              <span className="font-mono text-[11px] tracking-[0.26em] text-[#9d9b95] uppercase">
                THE VINYL VAULT · DISCOGRAPHY
              </span>
            </div>
            <h1 className="font-editorial text-5xl sm:text-7xl font-medium tracking-[-0.03em] leading-[0.95] text-[#f5f4f0]">
              Selected <span className="italic font-normal">Albums</span>
            </h1>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#9d9b95]">
            Official VickiJazz releases pressed in obsidian, alabaster, and crimson.
            Click any track to audition live audio through the studio console &amp; 3D
            Nocturne, or stream full masters on Spotify &amp; Apple Music.
          </p>
        </div>

        {/* Interactive 4-Album Architectural Shelf Selector */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-16"
          role="tablist"
          aria-label="VickiJazz Albums"
        >
          {ALBUMS.map((album, idx) => {
            const isSelected = album.id === activeAlbum.id;
            const isPlayingThis = isPlaying && currentAlbum.id === album.id;

            return (
              <button
                key={album.id}
                id={`album-tab-${album.id}`}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setSelectedAlbumId(album.id)}
                className={`group relative text-left p-4 sm:p-5 transition-all duration-400 cursor-pointer border ${
                  isSelected
                    ? "bg-[#121216] border-[#f5f4f0]/30"
                    : "bg-[#09090b] border-[#f5f4f0]/8 hover:border-[#f5f4f0]/20 hover:bg-[#0e0e12]"
                }`}
              >
                {/* Thin Top Active Crimson Bar */}
                <span
                  className={`absolute top-0 left-0 h-[2px] bg-[#e10600] transition-all duration-500 ${
                    isSelected ? "w-full" : "w-0 group-hover:w-1/3"
                  }`}
                />

                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#9d9b95]">
                    {album.catalogNo} · 0{idx + 1}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#5d5b57]">
                    {album.year}
                  </span>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden bg-[#050505]">
                    <img
                      src={album.coverImage}
                      alt={album.title}
                      className={`h-full w-full object-cover transition-all duration-500 ${
                        isSelected
                          ? "grayscale-0 scale-105"
                          : "grayscale group-hover:grayscale-0"
                      }`}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-editorial text-xl font-medium text-[#f5f4f0]">
                      {album.title}
                    </p>
                    <p className="truncate font-mono text-[10px] tracking-[0.16em] text-[#9d9b95] uppercase mt-0.5">
                      {isPlayingThis ? "● NOW SPINNING" : `${album.tracks.length} TRACKS`}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Album Showcase Stage (Vinyl + Full Tracklist) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeAlbum.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start"
          >
            {/* LEFT: 3D-Tilt Album Jacket + Sliding Spinning 12" Vinyl Disc */}
            <div className="lg:col-span-5">
              <div
                className="relative mx-auto max-w-[380px] sm:max-w-[430px] lg:max-w-none pr-10 sm:pr-20"
                style={{ perspective: "1100px" }}
                onMouseEnter={() => setSleeveHovered(true)}
                onMouseMove={handleMouseMove}
                onMouseLeave={resetTilt}
              >
                {/* Sliding 12" Obsidian Vinyl Disc Behind Sleeve */}
                <div
                  className={`pointer-events-none absolute top-[4%] right-0 aspect-square w-[82%] rounded-full vinyl-disc transition-transform duration-700 ease-out ${
                    sleeveHovered || isSelectedAlbumPlaying
                      ? "translate-x-2 sm:translate-x-4"
                      : "-translate-x-12 sm:-translate-x-20 opacity-85"
                  }`}
                >
                  {/* Spinning Groove Sheen & Label */}
                  <div
                    className={`relative h-full w-full rounded-full ${
                      isSelectedAlbumPlaying
                        ? "animate-vinyl-spin"
                        : "animate-vinyl-paused"
                    }`}
                  >
                    <div className="absolute inset-0 rounded-full vinyl-sheen" />
                    {/* Authentic Record Center Label */}
                    <div
                      className="absolute left-1/2 top-1/2 h-[33%] w-[33%] -translate-x-1/2 -translate-y-1/2 rounded-full flex flex-col items-center justify-center text-center p-2 border border-black/40"
                      style={{ backgroundColor: activeAlbum.vinylAccent }}
                    >
                      <span className="font-mono text-[7px] tracking-[0.2em] text-[#050505] font-semibold uppercase">
                        {activeAlbum.catalogNo}
                      </span>
                      <span className="h-2.5 w-2.5 rounded-full bg-[#050505] my-1" />
                      <span className="font-mono text-[6px] tracking-[0.18em] text-[#050505]/90 uppercase">
                        33 RPM
                      </span>
                    </div>
                  </div>
                </div>

                {/* Tactile 3D-Tilting Jacket */}
                <div
                  className="relative z-10 aspect-square w-[86%] overflow-hidden bg-[#0b0b0d] shadow-[0_30px_70px_rgba(0,0,0,0.9)] transition-transform duration-300 ease-out"
                  style={{
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  }}
                >
                  <img
                    src={activeAlbum.coverImage}
                    alt={`${activeAlbum.title} album cover artwork`}
                    className="h-full w-full object-cover"
                  />

                  {/* Subtle Gloss Sleeve Edge Highlight */}
                  <div className="pointer-events-none absolute inset-0 border border-[#f5f4f0]/12" />

                  {/* Play Album Center Overlay Trigger */}
                  <button
                    id={`album-play-cover-${activeAlbum.id}`}
                    type="button"
                    onClick={() => playTrack(activeAlbum, activeAlbum.tracks[0])}
                    className="absolute bottom-4 left-4 inline-flex items-center gap-2.5 bg-[#050505]/88 px-4 py-2.5 text-[11px] font-mono tracking-[0.2em] text-[#f5f4f0] uppercase backdrop-blur-md transition-colors hover:bg-[#e10600] cursor-pointer"
                  >
                    {isSelectedAlbumPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5 fill-current" />
                        <span>Pause Wax</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>Spin Record</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Liner Notes & Pressing Credits */}
              <div className="mt-9 pt-7 border-t border-[#f5f4f0]/10 space-y-5">
                <p className="text-sm leading-relaxed text-[#9d9b95]">
                  {activeAlbum.linerNotes}
                </p>

                <dl className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.2em] text-[#5d5b57] uppercase">
                      Producer
                    </dt>
                    <dd className="mt-1 text-[#f5f4f0]/90">{activeAlbum.producer}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.2em] text-[#5d5b57] uppercase">
                      Format / Runtime
                    </dt>
                    <dd className="mt-1 text-[#f5f4f0]/90">
                      {activeAlbum.runtime} · {activeAlbum.year}
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="font-mono text-[10px] tracking-[0.2em] text-[#5d5b57] uppercase">
                      Recorded At
                    </dt>
                    <dd className="mt-1 text-[#f5f4f0]/90">{activeAlbum.recordedAt}</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* RIGHT: Album Metadata, Interactive Tracklist & Streaming Links */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-[#f5f4f0]/12">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.24em] text-[#e10600] uppercase">
                    {activeAlbum.catalogNo} · {activeAlbum.subtitle}
                  </p>
                  <h3 className="mt-2 font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-[#f5f4f0]">
                    {activeAlbum.title}
                  </h3>
                </div>

                <span className="font-mono text-[11px] tracking-[0.2em] text-[#9d9b95] uppercase">
                  {activeAlbum.format}
                </span>
              </div>

              {/* Interactive Tracklist */}
              <div className="divide-y divide-[#f5f4f0]/8">
                {activeAlbum.tracks.map((track) => {
                  const isCurrent = currentTrack.id === track.id;
                  const isRowPlaying = isCurrent && isPlaying;

                  return (
                    <div
                      key={track.id}
                      className={`group flex items-center justify-between gap-3 px-3 -mx-3 transition-colors ${
                        isCurrent ? "bg-[#121216]" : "hover:bg-[#0c0c0f]"
                      }`}
                    >
                      <button
                        id={`track-row-${track.id}`}
                        type="button"
                        onClick={() => playTrack(activeAlbum, track)}
                        className="flex flex-1 min-w-0 items-center justify-between gap-4 py-4.5 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          {/* Track Number / Play / Equalizer Indicator */}
                          <div className="w-8 shrink-0 flex items-center justify-center">
                            {isRowPlaying ? (
                              <span className="flex items-end gap-[2px] h-3.5">
                                <span className="w-[2px] bg-[#e10600] animate-[pulse_0.6s_ease-in-out_infinite] h-full" />
                                <span className="w-[2px] bg-[#e10600] animate-[pulse_0.85s_ease-in-out_infinite] h-2" />
                                <span className="w-[2px] bg-[#e10600] animate-[pulse_0.5s_ease-in-out_infinite] h-3" />
                              </span>
                            ) : (
                              <>
                                <span
                                  className={`font-mono text-xs group-hover:hidden ${
                                    isCurrent ? "text-[#e10600]" : "text-[#5d5b57]"
                                  }`}
                                >
                                  {track.number}
                                </span>
                                <Play className="hidden group-hover:block h-3.5 w-3.5 text-[#f5f4f0] fill-current" />
                              </>
                            )}
                          </div>

                          <div className="min-w-0">
                            <p
                              className={`truncate text-base sm:text-lg font-medium transition-colors ${
                                isCurrent
                                  ? "text-[#f5f4f0]"
                                  : "text-[#f5f4f0]/85 group-hover:text-[#f5f4f0]"
                              }`}
                            >
                              {track.title}
                              {track.featuring && (
                                <span className="ml-2 font-editorial italic text-sm text-[#9d9b95]">
                                  feat. {track.featuring}
                                </span>
                              )}
                            </p>
                            <p className="font-mono text-[10px] tracking-[0.18em] text-[#5d5b57] uppercase mt-0.5">
                              {track.key} · {track.bpm} BPM
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 shrink-0">
                          <span className="hidden sm:inline font-mono text-[10px] tracking-[0.2em] text-[#9d9b95] uppercase opacity-0 transition-opacity group-hover:opacity-100">
                            {isRowPlaying ? "Playing" : "Preview"}
                          </span>
                          <span className="font-mono text-xs tabular-nums text-[#9d9b95]">
                            {track.duration}
                          </span>
                        </div>
                      </button>

                      {track.spotifyTrackUrl && (
                        <a
                          href={track.spotifyTrackUrl}
                          target="_blank"
                          rel="noreferrer"
                          title={`Open ${track.title} on Spotify`}
                          aria-label={`Open ${track.title} on Spotify`}
                          className="shrink-0 p-2 text-[#5d5b57] hover:text-[#e10600] transition-colors"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Streaming Platform Links Bar */}
              <div className="mt-8 pt-6 border-t border-[#f5f4f0]/10 flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#9d9b95] uppercase">
                  <Disc3 className="h-3.5 w-3.5 text-[#e10600]" />
                  <span>Stream Full Record</span>
                </span>

                <div className="flex flex-wrap items-center gap-2.5">
                  {[
                    { name: "Spotify", url: activeAlbum.streaming.spotify },
                    { name: "Apple Music", url: activeAlbum.streaming.appleMusic },
                    { name: "YouTube Music", url: activeAlbum.streaming.youtubeMusic },
                    { name: "Audiomack", url: activeAlbum.streaming.audiomack },
                    { name: "YouTube", url: activeAlbum.streaming.youtube },
                  ].map((platform) => (
                    <a
                      key={platform.name}
                      href={platform.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[#f5f4f0]/14 px-3.5 py-2 font-mono text-[10px] tracking-[0.18em] text-[#f5f4f0]/80 uppercase transition-colors hover:border-[#f5f4f0]/50 hover:text-[#f5f4f0]"
                    >
                      <span>{platform.name}</span>
                      <ArrowUpRight className="h-3 w-3 text-[#e10600]" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Official Embedded Spotify Player */}
              <div className="mt-7 border border-[#f5f4f0]/10 bg-[#0b0b0d] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#9d9b95] uppercase">
                    OFFICIAL SPOTIFY STREAM · FULL TRACKS
                  </span>
                  <a
                    href={activeAlbum.streaming.spotify}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.18em] text-[#e10600] uppercase hover:text-[#f5f4f0] transition-colors"
                  >
                    <span>Open App</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
                <iframe
                  title={`Spotify player for ${activeAlbum.title}`}
                  src={activeAlbum.spotifyEmbedUrl}
                  width="100%"
                  height={activeAlbum.tracks.length > 1 ? 352 : 152}
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="rounded-none border-0 bg-[#050505]"
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
