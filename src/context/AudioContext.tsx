"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ALBUMS, Album, Track } from "@/data/vickyjazz";

export type CatCompanionMode = "perched" | "prowl" | "hidden";

export interface AudioMetrics {
  bass: number;
  mid: number;
  treble: number;
  energy: number;
  isPlaying: boolean;
  bins: Uint8Array;
}

interface FlattenedTrack {
  album: Album;
  track: Track;
}

interface AudioContextValue {
  currentAlbum: Album;
  currentTrack: Track;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  afterHoursMode: boolean;
  catMode: CatCompanionMode;
  introComplete: boolean;
  audioMetricsRef: React.MutableRefObject<AudioMetrics>;
  scrollMetricsRef: React.MutableRefObject<{ progress: number; velocity: number }>;
  playTrack: (album: Album, track: Track) => void;
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seek: (time: number) => void;
  setVolume: (v: number) => void;
  toggleMute: () => void;
  toggleAfterHours: () => void;
  setCatMode: (mode: CatCompanionMode) => void;
  completeIntro: (withSound: boolean) => void;
  replayIntro: () => void;
}

const ALL_TRACKS: FlattenedTrack[] = ALBUMS.flatMap((album) =>
  album.tracks.map((track) => ({ album, track }))
);

const AudioEngineContext = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [currentAlbum, setCurrentAlbum] = useState<Album>(ALBUMS[0]);
  const [currentTrack, setCurrentTrack] = useState<Track>(ALBUMS[0].tracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.78);
  const [isMuted, setIsMuted] = useState(false);
  const [afterHoursMode, setAfterHoursMode] = useState(false);
  const [catMode, setCatMode] = useState<CatCompanionMode>("perched");
  const [introComplete, setIntroComplete] = useState(false);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceNodeRef = useRef<MediaElementAudioSourceNode | null>(null);
  const rafRef = useRef<number | null>(null);

  const audioMetricsRef = useRef<AudioMetrics>({
    bass: 0,
    mid: 0,
    treble: 0,
    energy: 0,
    isPlaying: false,
    bins: new Uint8Array(64),
  });

  const scrollMetricsRef = useRef({ progress: 0, velocity: 0 });

  // Lazily create Web Audio analyser graph on first user gesture
  const ensureAudioGraph = useCallback(() => {
    if (typeof window === "undefined") return;
    if (!audioElRef.current) {
      const el = new Audio();
      el.crossOrigin = "anonymous";
      el.loop = true;
      el.preload = "auto";
      el.src = currentTrack.audioSrc;
      el.volume = isMuted ? 0 : volume;
      audioElRef.current = el;
    }

    if (!audioCtxRef.current && audioElRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        try {
          const ctx = new AudioCtx();
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 128;
          analyser.smoothingTimeConstant = 0.82;

          const source = ctx.createMediaElementSource(audioElRef.current);
          source.connect(analyser);
          analyser.connect(ctx.destination);

          audioCtxRef.current = ctx;
          analyserRef.current = analyser;
          sourceNodeRef.current = source;
        } catch {
          // Graceful fallback if analyser cannot attach
        }
      }
    }

    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
  }, [currentTrack.audioSrc, isMuted, volume]);

  // Initialize hidden <audio> element once on client
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!audioElRef.current) {
      const el = new Audio(ALBUMS[0].tracks[0].audioSrc);
      el.crossOrigin = "anonymous";
      el.loop = true;
      el.preload = "metadata";
      el.volume = 0.78;
      audioElRef.current = el;
    }

    const el = audioElRef.current;

    const onTimeUpdate = () => setCurrentTime(el.currentTime || 0);
    const onLoadedMetadata = () => setDuration(el.duration || 0);
    const onPlay = () => {
      setIsPlaying(true);
      audioMetricsRef.current.isPlaying = true;
    };
    const onPause = () => {
      setIsPlaying(false);
      audioMetricsRef.current.isPlaying = false;
    };

    el.addEventListener("timeupdate", onTimeUpdate);
    el.addEventListener("loadedmetadata", onLoadedMetadata);
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);

    return () => {
      el.removeEventListener("timeupdate", onTimeUpdate);
      el.removeEventListener("loadedmetadata", onLoadedMetadata);
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
    };
  }, []);

  // 60fps FFT sampling loop writing straight to ref (zero React re-renders)
  useEffect(() => {
    const sample = () => {
      const analyser = analyserRef.current;
      const metrics = audioMetricsRef.current;

      if (analyser && metrics.isPlaying) {
        const data = metrics.bins;
        analyser.getByteFrequencyData(data as Uint8Array<ArrayBuffer>);

        // Bass: bins 0..6, Mid: bins 7..22, Treble: bins 23..48
        let bassSum = 0;
        for (let i = 0; i < 7; i++) bassSum += data[i];
        let midSum = 0;
        for (let i = 7; i < 23; i++) midSum += data[i];
        let trebleSum = 0;
        for (let i = 23; i < 48; i++) trebleSum += data[i];

        const rawBass = bassSum / (7 * 255);
        const rawMid = midSum / (16 * 255);
        const rawTreble = trebleSum / (25 * 255);

        metrics.bass = metrics.bass * 0.65 + rawBass * 0.35;
        metrics.mid = metrics.mid * 0.7 + rawMid * 0.3;
        metrics.treble = metrics.treble * 0.7 + rawTreble * 0.3;
        metrics.energy = Math.min(1, metrics.bass * 0.55 + metrics.mid * 0.35 + metrics.treble * 0.25);
      } else {
        metrics.bass *= 0.88;
        metrics.mid *= 0.88;
        metrics.treble *= 0.88;
        metrics.energy *= 0.88;
        for (let i = 0; i < metrics.bins.length; i++) {
          metrics.bins[i] = Math.floor(metrics.bins[i] * 0.85);
        }
      }

      rafRef.current = requestAnimationFrame(sample);
    };

    rafRef.current = requestAnimationFrame(sample);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const playTrack = useCallback(
    (album: Album, track: Track) => {
      ensureAudioGraph();
      const el = audioElRef.current;
      if (!el) return;

      const isSameTrack = track.id === currentTrack.id;
      setCurrentAlbum(album);
      setCurrentTrack(track);

      if (isSameTrack) {
        if (el.paused) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
        return;
      }

      el.src = track.audioSrc;
      el.currentTime = 0;
      el.play().catch(() => {});
    },
    [currentTrack.id, ensureAudioGraph]
  );

  const togglePlay = useCallback(() => {
    ensureAudioGraph();
    const el = audioElRef.current;
    if (!el) return;
    if (!el.src) {
      el.src = currentTrack.audioSrc;
    }
    if (el.paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [currentTrack.audioSrc, ensureAudioGraph]);

  const nextTrack = useCallback(() => {
    const idx = ALL_TRACKS.findIndex((item) => item.track.id === currentTrack.id);
    const next = ALL_TRACKS[(idx + 1) % ALL_TRACKS.length];
    ensureAudioGraph();
    setCurrentAlbum(next.album);
    setCurrentTrack(next.track);
    if (audioElRef.current) {
      audioElRef.current.src = next.track.audioSrc;
      audioElRef.current.currentTime = 0;
      audioElRef.current.play().catch(() => {});
    }
  }, [currentTrack.id, ensureAudioGraph]);

  const prevTrack = useCallback(() => {
    const idx = ALL_TRACKS.findIndex((item) => item.track.id === currentTrack.id);
    const prev = ALL_TRACKS[(idx - 1 + ALL_TRACKS.length) % ALL_TRACKS.length];
    ensureAudioGraph();
    setCurrentAlbum(prev.album);
    setCurrentTrack(prev.track);
    if (audioElRef.current) {
      audioElRef.current.src = prev.track.audioSrc;
      audioElRef.current.currentTime = 0;
      audioElRef.current.play().catch(() => {});
    }
  }, [currentTrack.id, ensureAudioGraph]);

  const seek = useCallback((time: number) => {
    const el = audioElRef.current;
    if (!el) return;
    el.currentTime = time;
    setCurrentTime(time);
  }, []);

  const setVolume = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(1, v));
    setVolumeState(clamped);
    setIsMuted(clamped === 0);
    if (audioElRef.current) {
      audioElRef.current.volume = clamped;
    }
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (audioElRef.current) {
        audioElRef.current.volume = next ? 0 : volume;
      }
      return next;
    });
  }, [volume]);

  const toggleAfterHours = useCallback(() => {
    setAfterHoursMode((prev) => !prev);
  }, []);

  const completeIntro = useCallback(
    (withSound: boolean) => {
      setIntroComplete(true);
      if (withSound) {
        ensureAudioGraph();
        const el = audioElRef.current;
        if (el) {
          el.src = ALBUMS[0].tracks[0].audioSrc;
          el.volume = isMuted ? 0 : volume;
          el.play().catch(() => {});
        }
      }
    },
    [ensureAudioGraph, isMuted, volume]
  );

  const replayIntro = useCallback(() => {
    setIntroComplete(false);
  }, []);

  const value = useMemo<AudioContextValue>(
    () => ({
      currentAlbum,
      currentTrack,
      isPlaying,
      currentTime,
      duration,
      volume,
      isMuted,
      afterHoursMode,
      catMode,
      introComplete,
      audioMetricsRef,
      scrollMetricsRef,
      playTrack,
      togglePlay,
      nextTrack,
      prevTrack,
      seek,
      setVolume,
      toggleMute,
      toggleAfterHours,
      setCatMode,
      completeIntro,
      replayIntro,
    }),
    [
      currentAlbum,
      currentTrack,
      isPlaying,
      currentTime,
      duration,
      volume,
      isMuted,
      afterHoursMode,
      catMode,
      introComplete,
      playTrack,
      togglePlay,
      nextTrack,
      prevTrack,
      seek,
      setVolume,
      toggleMute,
      toggleAfterHours,
      completeIntro,
      replayIntro,
    ]
  );

  return (
    <AudioEngineContext.Provider value={value}>
      {children}
    </AudioEngineContext.Provider>
  );
}

export function useAudioEngine() {
  const ctx = useContext(AudioEngineContext);
  if (!ctx) {
    throw new Error("useAudioEngine must be used within an AudioProvider");
  }
  return ctx;
}
