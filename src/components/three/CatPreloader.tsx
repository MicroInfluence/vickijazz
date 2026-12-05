"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Sparkles } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import * as THREE from "three";
import { Volume2, VolumeX } from "lucide-react";
import { useAudioEngine } from "@/context/AudioContext";
import { BlackCatRig, CatPoseMode } from "./BlackCatRig";

interface PreloaderSceneProps {
  progress: number;
  ready: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  hoveredSound: boolean;
}

function PreloaderStudioStage({
  progress,
  ready,
  pointerRef,
  hoveredSound,
}: PreloaderSceneProps) {
  const { audioMetricsRef } = useAudioEngine();
  const catGroupRef = useRef<THREE.Group>(null);
  const crimsonRimRef = useRef<THREE.PointLight>(null);

  // Subtle local metrics override so hovering "ENTER WITH SOUND" previews the crimson eye pulse!
  const previewMetricsRef = useRef({
    bass: 0,
    mid: 0,
    treble: 0,
    energy: 0,
    isPlaying: false,
    bins: new Uint8Array(64),
  });

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();

    // Sync real audio metrics or gentle crimson preview when hovering sound CTA
    const real = audioMetricsRef.current;
    previewMetricsRef.current.isPlaying = real.isPlaying || hoveredSound;
    previewMetricsRef.current.bass = hoveredSound
      ? 0.55 + Math.sin(t * 5.2) * 0.25
      : real.bass;
    previewMetricsRef.current.energy = hoveredSound ? 0.6 : real.energy;

    // Cat advances smoothly from darkness (z = -2.4) into center white spotlight (z = 0.25)
    if (catGroupRef.current) {
      const walkProgress = Math.min(1, progress / 88);
      const targetZ = THREE.MathUtils.lerp(-2.3, 0.25, walkProgress);
      catGroupRef.current.position.z +=
        (targetZ - catGroupRef.current.position.z) * Math.min(1, dt * 3.8);

      // Gentle turn from dramatic profile/3-quarter view toward frontal gaze as it settles
      const targetRotY = ready ? 0.14 + pointerRef.current.x * 0.14 : 0.36;
      catGroupRef.current.rotation.y +=
        (targetRotY - catGroupRef.current.rotation.y) * Math.min(1, dt * 2.5);
    }

    // Subtle cinematic camera dolly breathing (framed cleanly from paws to ear tips)
    const targetCamX = ready
      ? 0.58 + pointerRef.current.x * 0.34
      : 1.25 - (progress / 100) * 0.65;
    const targetCamY = ready
      ? 1.06 + pointerRef.current.y * 0.1
      : 1.02;
    const targetCamZ = ready ? 3.85 : 4.25;

    state.camera.position.x +=
      (targetCamX - state.camera.position.x) * Math.min(1, dt * 2.2);
    state.camera.position.y +=
      (targetCamY - state.camera.position.y) * Math.min(1, dt * 2.2);
    state.camera.position.z +=
      (targetCamZ - state.camera.position.z) * Math.min(1, dt * 2.2);
    state.camera.lookAt(0, 0.72, 0.15);

    // Pulse back crimson rim light on sound button hover
    if (crimsonRimRef.current) {
      const targetIntensity = hoveredSound ? 8.5 + Math.sin(t * 6) * 2.5 : 3.2;
      crimsonRimRef.current.intensity +=
        (targetIntensity - crimsonRimRef.current.intensity) * Math.min(1, dt * 4);
    }
  });

  const pose: CatPoseMode = ready ? "seated" : "prowl";

  return (
    <>
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#050505", 4.5, 11]} />

      {/* Dramatic Noir Three-Point Studio Lighting */}
      <ambientLight intensity={0.22} color="#e6e6ee" />

      {/* Stark Overhead White Spotlight */}
      <spotLight
        position={[0.4, 5.2, 1.4]}
        angle={0.44}
        penumbra={0.85}
        intensity={48}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Razor-Sharp Cool White Left Rim Light (carves black fur contour) */}
      <spotLight
        position={[-3.4, 2.5, -1.8]}
        angle={0.6}
        penumbra={0.7}
        intensity={38}
        color="#f5f7ff"
      />

      {/* Crisp Right Edge Backlight */}
      <directionalLight position={[2.6, 2.2, -2.5]} intensity={1.9} color="#eceef5" />

      {/* Surgical Crimson Accent Rim Light */}
      <pointLight
        ref={crimsonRimRef}
        position={[1.8, 0.85, -1.25]}
        intensity={3.2}
        distance={6}
        color="#e10600"
      />

      {/* Subtle Soft Front Fill for Facial Features */}
      <pointLight position={[0, 1.2, 2.8]} intensity={1.4} distance={6} color="#f5f4f0" />

      {/* Sculpted 3D Black American Shorthair Cat */}
      <group ref={catGroupRef} position={[0, 0, -2.3]}>
        <BlackCatRig
          mode={pose}
          audioMetricsRef={previewMetricsRef}
          pointerTarget={pointerRef}
          afterHoursMode={hoveredSound}
          scale={1.08}
          walkSpeed={1.05}
        />
      </group>

      {/* Atmospheric Spotlight Dust Motes */}
      <Sparkles
        count={48}
        scale={[5.5, 3.2, 5.5]}
        position={[0, 1.4, 0]}
        size={1.2}
        speed={0.22}
        opacity={0.32}
        color="#f5f4f0"
      />

      {/* Matte Obsidian Studio Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[28, 28]} />
        <meshStandardMaterial
          color="#060608"
          roughness={0.34}
          metalness={0.45}
        />
      </mesh>

      {/* Razor-thin Crimson Stage Horizon Line */}
      <mesh position={[0, 0.004, -1.85]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8.5, 0.012]} />
        <meshBasicMaterial color="#e10600" transparent opacity={0.55} />
      </mesh>

      <ContactShadows
        position={[0, 0.005, 0.2]}
        opacity={0.85}
        scale={6}
        blur={2.2}
        far={2.5}
        color="#000000"
      />
    </>
  );
}

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function CatPreloader() {
  const { introComplete, completeIntro } = useAudioEngine();
  const [progress, setProgress] = useState(0);
  const [hoveredSound, setHoveredSound] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const ready = progress >= 100;

  // Drive cinematic 2.4s walk-in progress purely inside RAF callbacks
  useEffect(() => {
    if (introComplete) return;

    const start = performance.now();
    const duration = 2400;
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

  // Global mouse tracking inside preloader so the cat's eyes track you immediately
  useEffect(() => {
    if (introComplete) return;
    const onMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [introComplete]);

  return (
    <AnimatePresence>
      {!introComplete && (
        <motion.div
          id="cat-preloader-stage"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050505] text-[#f5f4f0] overflow-hidden"
        >
          {/* Full-Bleed 3D WebGL Black American Shorthair Stage */}
          <div className="absolute inset-0">
            <WebGLErrorBoundary
              fallback={
                <div className="relative h-full w-full flex items-center justify-center bg-[#050505]">
                  <img
                    src="/images/album-obsidian-notes.jpg"
                    alt="Nocturne Black Shorthair"
                    className="max-h-[70vh] object-contain opacity-85"
                  />
                </div>
              }
            >
              <Canvas
                shadows
                dpr={[1, 2]}
                camera={{ position: [1.15, 1.05, 3.55], fov: 36 }}
                gl={{
                  antialias: true,
                  toneMapping: THREE.ACESFilmicToneMapping,
                  toneMappingExposure: 1.15,
                }}
              >
                <Suspense fallback={null}>
                  <PreloaderStudioStage
                    progress={progress}
                    ready={ready}
                    pointerRef={pointerRef}
                    hoveredSound={hoveredSound}
                  />
                </Suspense>
              </Canvas>
            </WebGLErrorBoundary>

            {/* Subtle Edge Vignette */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 48%, transparent 32%, rgba(5,5,5,0.82) 100%)",
              }}
            />
          </div>

          {/* Top Editorial Bar */}
          <div className="relative z-10 flex items-center justify-between px-6 py-6 sm:px-12 sm:py-8">
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e10600]" />
              <span className="font-mono text-[11px] tracking-[0.26em] text-[#9d9b95] uppercase">
                VICKYJAZZ // ARCHIVE EDITION IV
              </span>
            </div>

            <button
              id="preloader-skip-btn"
              type="button"
              onClick={() => completeIntro(false)}
              className="font-mono text-[11px] tracking-[0.22em] text-[#9d9b95] uppercase transition-colors hover:text-[#f5f4f0] cursor-pointer"
            >
              SKIP INTRO →
            </button>
          </div>

          {/* Bottom Editorial Title, Progress Rail & Audio Unlock Controls */}
          <div className="relative z-10 px-6 pb-8 sm:px-12 sm:pb-12">
            <div className="mx-auto max-w-6xl">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.28em] text-[#9d9b95] uppercase mb-2">
                    {ready
                      ? "NOCTURNE · STUDIO GUARDIAN READY"
                      : "CALIBRATING 3D STAGE & ANALOG MASTERS"}
                  </p>
                  <h2 className="font-editorial text-4xl sm:text-6xl font-medium tracking-[-0.03em] text-[#f5f4f0] leading-none">
                    VICKY<span className="italic font-normal text-[#f5f4f0]/90">JAZZ</span>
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
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="flex flex-wrap items-center gap-3"
                    >
                      <button
                        id="preloader-enter-sound-btn"
                        type="button"
                        onMouseEnter={() => setHoveredSound(true)}
                        onMouseLeave={() => setHoveredSound(false)}
                        onClick={() => completeIntro(true)}
                        className="group inline-flex items-center gap-3 bg-[#f5f4f0] px-6 py-3.5 text-xs font-medium tracking-[0.2em] text-[#050505] uppercase transition-all duration-300 hover:bg-[#e10600] hover:text-[#f5f4f0] cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>Enter With Sound</span>
                      </button>

                      <button
                        id="preloader-enter-silent-btn"
                        type="button"
                        onClick={() => completeIntro(false)}
                        className="inline-flex items-center gap-2.5 border border-[#f5f4f0]/20 bg-[#050505]/60 px-5 py-3.5 text-xs font-medium tracking-[0.2em] text-[#f5f4f0]/80 uppercase backdrop-blur-sm transition-colors hover:border-[#f5f4f0]/50 hover:text-[#f5f4f0] cursor-pointer"
                      >
                        <VolumeX className="h-3.5 w-3.5" />
                        <span>Enter Silent</span>
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Minimalist Hairline Progress Track */}
              <div className="mt-6 h-[1px] w-full bg-[#f5f4f0]/12 overflow-hidden">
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
