"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import * as THREE from "three";
import { EyeOff, Footprints, MoonStar } from "lucide-react";
import { useAudioEngine } from "@/context/AudioContext";
import { BlackCatRig, CatPoseMode } from "./BlackCatRig";

interface CompanionSceneProps {
  prowlMode: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  onCatInteract: () => void;
  isStretching: boolean;
}

function CompanionCatStage({
  prowlMode,
  pointerRef,
  onCatInteract,
  isStretching,
}: CompanionSceneProps) {
  const { audioMetricsRef, afterHoursMode, scrollMetricsRef } = useAudioEngine();
  const moverRef = useRef<THREE.Group>(null);
  const crimsonLightRef = useRef<THREE.PointLight>(null);

  // Autonomous prowling state along the bottom console ledge
  const prowlState = useRef({
    x: 2.2,
    dir: -1,
    pauseTimer: 0,
    facingYaw: -Math.PI / 2,
  });

  const pose: CatPoseMode = isStretching
    ? "stretch"
    : prowlMode
    ? "prowl"
    : "seated";

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const metrics = audioMetricsRef.current;

    if (crimsonLightRef.current) {
      const targetIntensity = metrics.isPlaying
        ? 4.5 + metrics.bass * 10
        : afterHoursMode
        ? 4.0
        : 1.4;
      crimsonLightRef.current.intensity +=
        (targetIntensity - crimsonLightRef.current.intensity) * Math.min(1, dt * 6);
    }

    if (!moverRef.current) return;

    if (prowlMode) {
      const p = prowlState.current;
      // Add subtle speed boost when user scrolls fast
      const scrollBoost = Math.min(0.8, Math.abs(scrollMetricsRef.current.velocity) * 0.03);
      const speed = 0.85 + scrollBoost;

      if (p.pauseTimer > 0) {
        p.pauseTimer -= dt;
      } else {
        p.x += p.dir * speed * dt;
        const limit = 4.6;
        if (p.x < -limit) {
          p.x = -limit;
          p.dir = 1;
          p.pauseTimer = 0.65;
        } else if (p.x > limit) {
          p.x = limit;
          p.dir = -1;
          p.pauseTimer = 0.65;
        }
      }

      const targetYaw = p.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      p.facingYaw += (targetYaw - p.facingYaw) * Math.min(1, dt * 4.5);

      moverRef.current.position.x = p.x;
      moverRef.current.position.y = -0.62;
      moverRef.current.rotation.y = p.facingYaw;
    } else {
      // Poised perch view — smoothly angle toward center-left of screen
      moverRef.current.position.x += (0 - moverRef.current.position.x) * Math.min(1, dt * 5);
      moverRef.current.position.y = -0.64;
      const targetYaw = -0.26 + pointerRef.current.x * 0.16;
      moverRef.current.rotation.y +=
        (targetYaw - moverRef.current.rotation.y) * Math.min(1, dt * 3.5);
    }
  });

  return (
    <>
      <ambientLight intensity={0.28} color="#eceef5" />

      {/* Crisp Overhead White Key */}
      <spotLight
        position={[0.6, 4.5, 2.2]}
        angle={0.55}
        penumbra={0.9}
        intensity={40}
        color="#ffffff"
      />

      {/* White Studio Contour Rim Light */}
      <directionalLight position={[-3.0, 2.4, -2.2]} intensity={2.6} color="#f8f9ff" />
      <directionalLight position={[2.8, 1.8, -2.0]} intensity={1.6} color="#ffffff" />

      {/* Audio-Reactive Crimson Rim Accent */}
      <pointLight
        ref={crimsonLightRef}
        position={[1.5, 0.8, -1.0]}
        intensity={1.5}
        distance={8}
        color="#e10600"
      />

      <group ref={moverRef} position={[0, -0.64, 0]}>
        <BlackCatRig
          mode={pose}
          audioMetricsRef={audioMetricsRef}
          pointerTarget={pointerRef}
          afterHoursMode={afterHoursMode}
          onCatClick={onCatInteract}
          scale={prowlMode ? 0.72 : 1.05}
          walkSpeed={1.15}
        />
      </group>

      <ContactShadows
        position={[0, -0.64, 0]}
        opacity={0.75}
        scale={prowlMode ? 12 : 3.5}
        blur={2.4}
        far={2}
        color="#000000"
      />
    </>
  );
}

class CompanionFallbackBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function CatCompanion() {
  const {
    introComplete,
    catMode,
    setCatMode,
    isPlaying,
    afterHoursMode,
    toggleAfterHours,
  } = useAudioEngine();

  const pointerRef = useRef({ x: 0, y: 0 });
  const stretchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isStretching, setIsStretching] = useState(false);
  const [whisper, setWhisper] = useState<string | null>(null);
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

  useEffect(() => {
    if (!introComplete || catMode === "hidden") return;
    const onMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [introComplete, catMode]);

  const showWhisper = (msg: string) => {
    setWhisper(msg);
    setTimeout(() => {
      setWhisper((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const handleCatClick = () => {
    setIsStretching(true);
    if (stretchTimerRef.current) clearTimeout(stretchTimerRef.current);
    stretchTimerRef.current = setTimeout(() => setIsStretching(false), 1350);
    toggleAfterHours();
    showWhisper(
      !afterHoursMode
        ? "NOCTURNE · AFTER-HOURS CRIMSON ON"
        : "NOCTURNE · MONOCHROME STUDIO MODE"
    );
  };

  if (!introComplete || catMode === "hidden" || reducedMotion) return null;

  const isProwl = catMode === "prowl";

  return (
    <CompanionFallbackBoundary>
      <div
        id="cat-companion-layer"
        className={
          isProwl
            ? "pointer-events-none fixed bottom-[74px] left-0 right-0 z-30 hidden sm:block h-[138px]"
            : "pointer-events-none fixed bottom-[78px] right-2 sm:right-4 z-30 hidden lg:block w-[166px] h-[166px]"
        }
      >
        {/* Ephemeral Status Whisper above Cat */}
        <AnimatePresence>
          {whisper && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="pointer-events-none absolute -top-7 right-2 whitespace-nowrap bg-[#0b0b0d]/90 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#f5f4f0] uppercase border border-[#f5f4f0]/12 backdrop-blur-md"
            >
              {whisper}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Transparent Borderless 3D Canvas Stage */}
        <div
          className="group relative h-full w-full pointer-events-auto cursor-pointer"
          style={
            !isProwl
              ? {
                  maskImage:
                    "radial-gradient(ellipse 76% 76% at 50% 54%, black 58%, transparent 100%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 76% 76% at 50% 54%, black 58%, transparent 100%)",
                }
              : undefined
          }
          title="Click Nocturne to toggle After-Hours Crimson lighting"
        >
          <Canvas
            dpr={[1, 1.75]}
            camera={
              isProwl
                ? { position: [0, 0.48, 5.1], fov: 28 }
                : { position: [0.42, 0.36, 2.95], fov: 35 }
            }
            gl={{
              alpha: true,
              antialias: true,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.18,
            }}
            style={{ background: "transparent" }}
          >
            <Suspense fallback={null}>
              <CompanionCatStage
                prowlMode={isProwl}
                pointerRef={pointerRef}
                onCatInteract={handleCatClick}
                isStretching={isStretching}
              />
            </Suspense>
          </Canvas>

          {/* Subtle Hover Micro-Controls (Appear cleanly on hover only) */}
          <div className="pointer-events-auto absolute bottom-2 right-2 flex items-center gap-1.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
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
              className="flex items-center gap-1 bg-[#0b0b0d]/90 px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] text-[#f5f4f0]/85 uppercase border border-[#f5f4f0]/14 hover:border-[#f5f4f0]/40 cursor-pointer"
              title={isProwl ? "Sit on perch" : "Let Nocturne walk the ledge"}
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
              className="flex items-center gap-1 bg-[#0b0b0d]/90 px-2 py-1 font-mono text-[9px] tracking-[0.18em] text-[#f5f4f0]/85 uppercase border border-[#f5f4f0]/14 hover:border-[#f5f4f0]/40 cursor-pointer"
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
              className="flex items-center justify-center bg-[#0b0b0d]/90 p-1 text-[#9d9b95] border border-[#f5f4f0]/14 hover:text-[#f5f4f0] cursor-pointer"
              title="Hide Nocturne"
            >
              <EyeOff className="h-2.5 w-2.5" />
            </button>
          </div>
        </div>
      </div>
    </CompanionFallbackBoundary>
  );
}
