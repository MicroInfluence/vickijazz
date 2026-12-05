"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { AudioMetrics } from "@/context/AudioContext";

export type CatPoseMode = "prowl" | "seated" | "stretch";

interface BlackCatRigProps {
  mode: CatPoseMode;
  audioMetricsRef: React.MutableRefObject<AudioMetrics>;
  pointerTarget?: React.MutableRefObject<{ x: number; y: number }>;
  afterHoursMode?: boolean;
  onCatClick?: () => void;
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  walkSpeed?: number;
}

/**
 * Generates a fine high-frequency velvety short-coat fur bump map
 * so light scatters like soft matte black American Shorthair fur rather than plastic.
 */
function createShorthairFurBumpMap(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#7c7c7c";
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 24000; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const len = 3 + Math.random() * 8;
    const shade = 70 + Math.floor(Math.random() * 115);
    ctx.strokeStyle = `rgba(${shade}, ${shade}, ${shade}, 0.55)`;
    ctx.lineWidth = 0.65 + Math.random() * 0.55;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 1.1, y + len);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Seamless sculpted feline torso (rump -> supple waist -> tapered chest).
 * Single smooth manifold with zero protruding chest seams.
 */
function buildFelineTorsoGeometry(): THREE.BufferGeometry {
  const rings = 34;
  const radialSegs = 32;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= rings; i++) {
    const t = i / rings; // 0 = rump (-0.64), 1 = front chest (+0.52)
    const z = -0.64 + t * 1.16;

    let rx: number;
    let ry: number;
    let yOffset: number;

    if (t < 0.08) {
      const k = Math.sin((t / 0.08) * (Math.PI / 2));
      rx = 0.012 + k * 0.21;
      ry = 0.012 + k * 0.22;
      yOffset = -0.025;
    } else if (t > 0.9) {
      const k = Math.sin(((1 - t) / 0.1) * (Math.PI / 2));
      rx = 0.012 + k * 0.185;
      ry = 0.012 + k * 0.215;
      yOffset = 0.04;
    } else {
      const haunch = Math.exp(-Math.pow((t - 0.22) / 0.18, 2)) * 0.055;
      const waist = -Math.exp(-Math.pow((t - 0.52) / 0.17, 2)) * 0.032;
      const chest = Math.exp(-Math.pow((t - 0.8) / 0.2, 2)) * 0.036;
      rx = 0.195 + haunch * 0.8 + waist + chest * 0.45;
      ry = 0.215 + haunch * 0.55 + waist * 1.15 + chest * 0.78;
      yOffset = Math.sin(t * Math.PI) * 0.02 + (t - 0.45) * 0.065;
    }

    for (let j = 0; j <= radialSegs; j++) {
      const u = j / radialSegs;
      const theta = u * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      const spineSculpt =
        sinT > 0
          ? 1.0 + 0.03 * Math.pow(sinT, 3)
          : 1.0 - 0.07 * Math.pow(-sinT, 2);

      const x = cosT * rx;
      const y = sinT * ry * spineSculpt + yOffset;

      positions.push(x, y, z);
      uvs.push(u, t);
    }
  }

  const stride = radialSegs + 1;
  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Refined Black American Shorthair head:
 * Balanced compact skull, soft rounded jowls, gentle feline muzzle & subtle brow,
 * modeled cleanly after real shorthair feline anatomy.
 */
function buildFelineHeadGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(0.225, 52, 40);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const nx = v.x / 0.225;
    const ny = v.y / 0.225;
    const nz = v.z / 0.225;

    let x = v.x * 1.03;
    let y = v.y * 0.96;
    let z = v.z * 1.04;

    // Subtle soft shorthair jowls (gentle, natural curve — never sharp or flared)
    if (ny < 0.12 && ny > -0.72 && nz > -0.3) {
      const cheekWeight =
        Math.exp(-Math.pow((ny + 0.2) / 0.42, 2)) *
        Math.exp(-Math.pow((nz - 0.1) / 0.62, 2));
      x *= 1 + cheekWeight * 0.085;
    }

    // Softly flatter forehead crown between ears
    if (ny > 0.62) {
      y -= (ny - 0.62) * 0.022;
    }

    // Refined forward feline muzzle & nose bridge
    if (nz > 0.35) {
      const muzzleMask =
        Math.pow((nz - 0.35) / 0.65, 1.4) *
        Math.exp(-Math.pow((ny + 0.24) / 0.42, 2)) *
        Math.exp(-Math.pow(nx / 0.46, 2));
      z += muzzleMask * 0.095;
      y -= muzzleMask * 0.025;
      x *= 1 - muzzleMask * 0.18;
    }

    // Subtle whisker pads flanking nose
    if (nz > 0.48 && ny < -0.18 && ny > -0.68) {
      const padL = Math.exp(-Math.pow((nx - 0.2) / 0.18, 2));
      const padR = Math.exp(-Math.pow((nx + 0.2) / 0.18, 2));
      const padV = Math.exp(-Math.pow((ny + 0.36) / 0.19, 2));
      const pad = (padL + padR) * padV * Math.max(0, nz - 0.48);
      z += pad * 0.026;
    }

    // Subtle orbital recesses for almond eyes
    const eyeDistL = Math.hypot(nx - 0.36, (ny - 0.02) * 1.2);
    const eyeDistR = Math.hypot(nx + 0.36, (ny - 0.02) * 1.2);
    if (nz > 0.42) {
      const socket =
        Math.exp(-Math.pow(eyeDistL / 0.23, 2)) +
        Math.exp(-Math.pow(eyeDistR / 0.23, 2));
      z -= socket * 0.022 * Math.min(1, (nz - 0.42) * 2.4);
    }

    // Gentle tapered feline chin
    if (ny < -0.58) {
      const chinT = (-ny - 0.58) / 0.42;
      x *= 1 - chinT * 0.32;
      z *= 1 - chinT * 0.08;
    }

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Curved, broad-based pointed American Shorthair ear mesh that nests smoothly on the skull.
 */
function buildFelineEarGeometry(): THREE.BufferGeometry {
  const geo = new THREE.ConeGeometry(0.105, 0.22, 22, 12, false);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const h = (v.y + 0.11) / 0.22;
    v.z *= 0.56;
    // Softly concave front pinna
    if (v.z > 0 && h > 0.1 && h < 0.86) {
      const cup = Math.sin(h * Math.PI) * (1 - Math.min(1, Math.abs(v.x) / 0.085));
      v.z -= cup * 0.032;
    }
    // Natural softly rounded feline ear tip
    if (h > 0.84) {
      v.y -= (h - 0.84) * 0.036;
    }
    v.z -= Math.pow(h, 2) * 0.02;
    pos.setXYZ(i, v.x, v.y + 0.09, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Smooth tapered limb segment with integrated rounded end caps (eliminates tube seams).
 */
function buildTaperedLimbGeometry(
  topR: number,
  botR: number,
  length: number
): THREE.BufferGeometry {
  const geo = new THREE.CylinderGeometry(topR, botR, length, 20, 8);
  geo.translate(0, -length / 2, 0);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Custom GLSL shader for HD Feline Iris:
 * - Natural golden-amber radial iris fibers (matching images.jpg)
 * - Smooth audio-reactive morph toward glowing crimson (#E10600) when music plays
 * - Dynamic vertical slit pupil + studio catchlights + natural eyelid blink
 */
const EYE_VERTEX_SHADER = /* glsl */ `
  varying vec3 vLocalPos;
  varying vec3 vNormal;
  varying vec3 vViewPos;

  void main() {
    vLocalPos = normalize(position);
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const EYE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uCrimsonMix;
  uniform float uBass;
  uniform float uPupilWidth;
  uniform float uBlink;
  uniform float uTime;

  varying vec3 vLocalPos;
  varying vec3 vNormal;
  varying vec3 vViewPos;

  void main() {
    if (vLocalPos.z < 0.05) {
      gl_FragColor = vec4(0.02, 0.02, 0.025, 1.0);
      return;
    }

    vec2 p = vLocalPos.xy / 0.82;

    // Smooth almond feline eyelid mask + natural blink
    float almondBound = (1.0 - 0.22 * p.x * p.x) * (1.0 - uBlink * 1.06);
    if (abs(p.y) > almondBound) {
      gl_FragColor = vec4(0.02, 0.02, 0.024, 1.0);
      return;
    }

    float r = length(p);
    float angle = atan(p.y, p.x);

    float fiber1 = sin(angle * 36.0 + sin(r * 15.0) * 1.3) * 0.5 + 0.5;
    float fiber2 = sin(angle * 76.0 - r * 18.0 + uTime * 0.25) * 0.5 + 0.5;
    float fibers = mix(fiber1, fiber2, 0.45);

    // Authentic Golden-Amber iris (matching American Shorthair reference)
    vec3 amberInner = vec3(1.0, 0.88, 0.34);
    vec3 amberMid   = vec3(0.96, 0.64, 0.04);
    vec3 amberOuter = vec3(0.48, 0.21, 0.01);

    // Molten Crimson iris (when VickiJazz tracks play)
    vec3 redInner   = vec3(1.0, 0.34, 0.14);
    vec3 redMid     = vec3(0.92, 0.03, 0.01);
    vec3 redOuter   = vec3(0.24, 0.0, 0.01);

    vec3 innerCol = mix(amberInner, redInner, uCrimsonMix);
    vec3 midCol   = mix(amberMid, redMid, uCrimsonMix);
    vec3 outerCol = mix(amberOuter, redOuter, uCrimsonMix);

    vec3 iris = mix(innerCol, midCol, smoothstep(0.14, 0.54, r));
    iris = mix(iris, outerCol, smoothstep(0.54, 0.92, r));
    iris *= (0.84 + 0.32 * fibers);

    // Dark feline limbal ring
    float limbal = smoothstep(0.75, 0.96, r);
    iris = mix(iris, vec3(0.015, 0.015, 0.018), limbal);

    // Vertical pointed feline slit pupil
    float slitX = p.x / max(0.06, uPupilWidth);
    float slitY = p.y / 0.65;
    float slitShape = slitX * slitX + slitY * slitY * (1.0 + 0.5 * slitX * slitX);
    float pupilMask = 1.0 - smoothstep(0.76, 0.95, slitShape);

    vec3 col = mix(iris, vec3(0.01, 0.01, 0.012), pupilMask);

    // Luminosity boost with music bass pulse
    float glowBoost = 1.12 + uCrimsonMix * (0.28 + uBass * 0.55);
    col *= glowBoost;

    // Crisp dual studio catchlight reflections
    vec2 specPos1 = p - vec2(-0.24, 0.25);
    float catchlight1 = exp(-dot(specPos1, specPos1) * 44.0);
    vec2 specPos2 = p - vec2(0.28, -0.2);
    float catchlight2 = exp(-dot(specPos2, specPos2) * 90.0) * 0.35;

    vec3 V = normalize(vViewPos);
    float fresnel = pow(1.0 - max(0.0, dot(normalize(vNormal), V)), 3.0);

    col += vec3(1.0, 0.99, 0.97) * (catchlight1 * 0.95 + catchlight2);
    col += mix(vec3(0.22), vec3(0.55, 0.04, 0.03), uCrimsonMix) * fresnel * 0.32;

    float upperShadow = smoothstep(0.32, 0.88, p.y);
    col *= (1.0 - upperShadow * 0.44);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function BlackCatRig({
  mode,
  audioMetricsRef,
  pointerTarget,
  afterHoursMode = false,
  onCatClick,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  walkSpeed = 1,
}: BlackCatRigProps) {
  const rootRef = useRef<THREE.Group>(null);
  const bodyPivotRef = useRef<THREE.Group>(null);
  const neckRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const earLRef = useRef<THREE.Group>(null);
  const earRRef = useRef<THREE.Group>(null);

  const flUpperRef = useRef<THREE.Group>(null);
  const flLowerRef = useRef<THREE.Group>(null);
  const frUpperRef = useRef<THREE.Group>(null);
  const frLowerRef = useRef<THREE.Group>(null);
  const blUpperRef = useRef<THREE.Group>(null);
  const blLowerRef = useRef<THREE.Group>(null);
  const brUpperRef = useRef<THREE.Group>(null);
  const brLowerRef = useRef<THREE.Group>(null);

  const tailSegRefs = useRef<(THREE.Group | null)[]>([]);

  const crimsonMixRef = useRef(0);
  const blinkTimerRef = useRef(2.4);
  const blinkProgressRef = useRef(0);
  const stretchPulseRef = useRef(0);
  const headYawRef = useRef(0);
  const headPitchRef = useRef(0);
  const earTwitchRef = useRef({ timer: 3.1, side: 1, amt: 0 });
  const modeBlendRef = useRef(mode === "seated" ? 1 : 0);

  const {
    torsoGeo,
    headGeo,
    earGeo,
    neckGeo,
    upperLegGeo,
    lowerLegGeo,
    hindThighGeo,
    hindShinGeo,
    pawGeo,
    noseGeo,
    whiskerGeos,
    coatMat,
    innerEarMat,
    noseMat,
    whiskerMat,
    eyeShaderMat,
  } = useMemo(() => {
    const furBump = createShorthairFurBumpMap();

    // Plush matte-velvet short black coat (zero plastic gloss; silhouette carved by velvet sheen)
    const coatMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#0b0b0e"),
      roughness: 0.86,
      metalness: 0.0,
      sheen: 1.0,
      sheenRoughness: 0.56,
      sheenColor: new THREE.Color("#5b5d6c"),
      clearcoat: 0.0,
      bumpMap: furBump,
      bumpScale: 0.02,
    });

    const earInnerMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#151113"),
      roughness: 0.94,
      metalness: 0.0,
    });

    const noseMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#1a1719"),
      roughness: 0.36,
      metalness: 0.02,
      clearcoat: 0.35,
      clearcoatRoughness: 0.3,
    });

    const whiskerMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#dcdbd7"),
      roughness: 0.45,
      metalness: 0.05,
      transparent: true,
      opacity: 0.34,
    });

    const eyeMaterial = new THREE.ShaderMaterial({
      vertexShader: EYE_VERTEX_SHADER,
      fragmentShader: EYE_FRAGMENT_SHADER,
      uniforms: {
        uCrimsonMix: { value: 0.0 },
        uBass: { value: 0.0 },
        uPupilWidth: { value: 0.21 },
        uBlink: { value: 0.0 },
        uTime: { value: 0.0 },
      },
    });

    const makeWhisker = (side: number, idx: number) => {
      const ySpread = (idx - 1) * 0.02;
      const zSpread = idx * 0.008;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.068, -0.066 + ySpread, 0.22 - zSpread),
        new THREE.Vector3(side * 0.165, -0.072 + ySpread * 1.4, 0.23 - zSpread),
        new THREE.Vector3(side * 0.285, -0.1 + ySpread * 1.85, 0.175 - zSpread),
      ]);
      return new THREE.TubeGeometry(curve, 12, 0.002, 5, false);
    };

    const wGeos = [
      makeWhisker(1, 0),
      makeWhisker(1, 1),
      makeWhisker(1, 2),
      makeWhisker(-1, 0),
      makeWhisker(-1, 1),
      makeWhisker(-1, 2),
    ];

    const pawSphere = new THREE.SphereGeometry(0.054, 16, 12);
    pawSphere.scale(0.96, 0.56, 1.42);

    const noseShape = new THREE.SphereGeometry(0.026, 14, 12);
    noseShape.scale(1.18, 0.76, 0.8);

    return {
      torsoGeo: buildFelineTorsoGeometry(),
      headGeo: buildFelineHeadGeometry(),
      earGeo: buildFelineEarGeometry(),
      neckGeo: new THREE.CylinderGeometry(0.118, 0.165, 0.3, 24),
      upperLegGeo: buildTaperedLimbGeometry(0.076, 0.056, 0.35),
      lowerLegGeo: buildTaperedLimbGeometry(0.055, 0.04, 0.35),
      hindThighGeo: buildTaperedLimbGeometry(0.105, 0.064, 0.37),
      hindShinGeo: buildTaperedLimbGeometry(0.06, 0.041, 0.35),
      pawGeo: pawSphere,
      noseGeo: noseShape,
      whiskerGeos: wGeos,
      coatMat: coatMaterial,
      innerEarMat: earInnerMaterial,
      noseMat: noseMaterial,
      whiskerMat: whiskerMaterial,
      eyeShaderMat: eyeMaterial,
    };
  }, []);

  useEffect(() => {
    return () => {
      torsoGeo.dispose();
      headGeo.dispose();
      earGeo.dispose();
      neckGeo.dispose();
      upperLegGeo.dispose();
      lowerLegGeo.dispose();
      hindThighGeo.dispose();
      hindShinGeo.dispose();
      pawGeo.dispose();
      noseGeo.dispose();
      whiskerGeos.forEach((g) => g.dispose());
      coatMat.bumpMap?.dispose();
      coatMat.dispose();
      innerEarMat.dispose();
      noseMat.dispose();
      whiskerMat.dispose();
      eyeShaderMat.dispose();
    };
  }, [
    torsoGeo,
    headGeo,
    earGeo,
    neckGeo,
    upperLegGeo,
    lowerLegGeo,
    hindThighGeo,
    hindShinGeo,
    pawGeo,
    noseGeo,
    whiskerGeos,
    coatMat,
    innerEarMat,
    noseMat,
    whiskerMat,
    eyeShaderMat,
  ]);

  const coatMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const eyeShaderMatRef = useRef<THREE.ShaderMaterial | null>(null);

  useEffect(() => {
    coatMatRef.current = coatMat;
    eyeShaderMatRef.current = eyeShaderMat;
  }, [coatMat, eyeShaderMat]);

  useEffect(() => {
    if (mode === "stretch") {
      stretchPulseRef.current = 1.0;
    }
  }, [mode]);

  const handlePointerClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    stretchPulseRef.current = 1.0;
    onCatClick?.();
  };

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();
    const metrics = audioMetricsRef.current;

    // 1. Golden-Amber -> Pulsing Crimson eye transition
    const targetCrimson = metrics.isPlaying
      ? Math.min(1.0, 0.65 + metrics.bass * 0.5 + metrics.energy * 0.25)
      : afterHoursMode
      ? 0.48
      : 0.0;

    crimsonMixRef.current +=
      (targetCrimson - crimsonMixRef.current) * Math.min(1, dt * 4.5);

    const activeCoat = coatMatRef.current;
    if (activeCoat) {
      const sheenR = 0.36 + crimsonMixRef.current * 0.48;
      const sheenG = 0.37 - crimsonMixRef.current * 0.26;
      const sheenB = 0.43 - crimsonMixRef.current * 0.32;
      activeCoat.sheenColor.setRGB(sheenR, sheenG, sheenB);
    }

    // 2. Natural feline eyelid blinking
    blinkTimerRef.current -= dt;
    if (blinkTimerRef.current <= 0) {
      blinkProgressRef.current += dt * 11.5;
      if (blinkProgressRef.current >= Math.PI) {
        blinkProgressRef.current = 0;
        blinkTimerRef.current = 2.6 + Math.random() * 4.2;
      }
    }
    const blinkAmt = Math.sin(blinkProgressRef.current);

    const activeEye = eyeShaderMatRef.current;
    if (activeEye) {
      activeEye.uniforms.uCrimsonMix.value = crimsonMixRef.current;
      activeEye.uniforms.uBass.value = metrics.bass;
      activeEye.uniforms.uTime.value = t;
      activeEye.uniforms.uBlink.value = blinkAmt;
      const targetPupil =
        0.2 + metrics.bass * 0.14 + stretchPulseRef.current * 0.12;
      activeEye.uniforms.uPupilWidth.value +=
        (targetPupil - activeEye.uniforms.uPupilWidth.value) * Math.min(1, dt * 8);
    }

    if (stretchPulseRef.current > 0.001) {
      stretchPulseRef.current = Math.max(0, stretchPulseRef.current - dt * 0.75);
    }
    const stretchCurve = Math.sin(stretchPulseRef.current * Math.PI);

    // 3. Smooth transition between Prowl (0) and Regal Seated (1)
    const targetSeated = mode === "seated" ? 1 : 0;
    modeBlendRef.current +=
      (targetSeated - modeBlendRef.current) * Math.min(1, dt * 4.2);
    const seated = modeBlendRef.current;
    const prowling = 1 - seated;

    // 4. Spine, breathing & gait
    const walkFreq = 4.6 * walkSpeed;
    const phase = t * walkFreq;
    const breath = Math.sin(t * 2.0) * 0.01;
    const musicGroove = metrics.isPlaying
      ? Math.sin(t * 6.2) * metrics.bass * 0.042
      : 0;

    if (bodyPivotRef.current) {
      const baseY = THREE.MathUtils.lerp(0.7, 0.45, seated);
      const walkBob = prowling * Math.abs(Math.sin(phase)) * 0.03;
      bodyPivotRef.current.position.y =
        baseY + walkBob + breath - stretchCurve * 0.06;

      const basePitch = THREE.MathUtils.lerp(0.0, -0.56, seated);
      bodyPivotRef.current.rotation.x = basePitch + stretchCurve * 0.34;
      bodyPivotRef.current.rotation.z = prowling * Math.sin(phase) * 0.042;
    }

    // 5. Neck & Head cursor tracking
    const ptrX = pointerTarget?.current.x ?? 0;
    const ptrY = pointerTarget?.current.y ?? 0;
    const desiredYaw = THREE.MathUtils.clamp(ptrX * 0.56, -0.6, 0.6);
    const desiredPitch = THREE.MathUtils.clamp(-ptrY * 0.3, -0.28, 0.28);

    headYawRef.current +=
      (desiredYaw - headYawRef.current) * Math.min(1, dt * 5.2);
    headPitchRef.current +=
      (desiredPitch - headPitchRef.current) * Math.min(1, dt * 5.2);

    if (neckRef.current) {
      const neckComp = THREE.MathUtils.lerp(0.24, 0.54, seated);
      neckRef.current.rotation.x =
        neckComp - stretchCurve * 0.26 + musicGroove * 0.45;
      neckRef.current.rotation.y = headYawRef.current * 0.34;
    }

    if (headRef.current) {
      headRef.current.rotation.y = headYawRef.current * 0.66;
      headRef.current.rotation.x =
        headPitchRef.current - 0.14 + musicGroove * 1.05 - stretchCurve * 0.1;
      headRef.current.rotation.z = -headYawRef.current * 0.1;
    }

    // 6. Natural ear swivel & twitch
    earTwitchRef.current.timer -= dt;
    if (earTwitchRef.current.timer <= 0) {
      earTwitchRef.current.amt = 1.0;
      earTwitchRef.current.side = Math.random() > 0.5 ? 1 : -1;
      earTwitchRef.current.timer = 2.0 + Math.random() * 4.5;
    }
    earTwitchRef.current.amt = Math.max(0, earTwitchRef.current.amt - dt * 5.0);
    const twitchVal = Math.sin(earTwitchRef.current.amt * Math.PI) * 0.22;

    if (earLRef.current && earRRef.current) {
      const alertPerk = metrics.bass * 0.14 + stretchCurve * 0.16;
      earLRef.current.rotation.z =
        0.26 - alertPerk + (earTwitchRef.current.side > 0 ? twitchVal : 0);
      earRRef.current.rotation.z =
        -0.26 + alertPerk - (earTwitchRef.current.side < 0 ? twitchVal : 0);
      earLRef.current.rotation.y = -0.16 + headYawRef.current * 0.18;
      earRRef.current.rotation.y = 0.16 + headYawRef.current * 0.18;
    }

    // 7. Diagonal Quadruped Walk vs. Regal Seated Pose
    const flSwing = Math.sin(phase) * 0.42 * prowling;
    const flKnee = Math.max(0, -Math.cos(phase)) * 0.55 * prowling;
    const frSwing = Math.sin(phase + Math.PI) * 0.42 * prowling;
    const frKnee = Math.max(0, -Math.cos(phase + Math.PI)) * 0.55 * prowling;

    const brSwing = Math.sin(phase + 0.35) * 0.44 * prowling;
    const brHock = Math.max(0, Math.cos(phase + 0.35)) * 0.44 * prowling;
    const blSwing = Math.sin(phase + Math.PI + 0.35) * 0.44 * prowling;
    const blHock = Math.max(0, Math.cos(phase + Math.PI + 0.35)) * 0.44 * prowling;

    // Forelegs slide slightly closer together & straight down when sitting regally
    if (flUpperRef.current && flLowerRef.current) {
      flUpperRef.current.position.x = THREE.MathUtils.lerp(0.115, 0.088, seated);
      flUpperRef.current.rotation.x =
        THREE.MathUtils.lerp(flSwing, 0.52, seated) - stretchCurve * 0.55;
      flLowerRef.current.rotation.x = THREE.MathUtils.lerp(-flKnee, 0.04, seated);
    }
    if (frUpperRef.current && frLowerRef.current) {
      frUpperRef.current.position.x = THREE.MathUtils.lerp(-0.115, -0.088, seated);
      frUpperRef.current.rotation.x =
        THREE.MathUtils.lerp(frSwing, 0.52, seated) - stretchCurve * 0.55;
      frLowerRef.current.rotation.x = THREE.MathUtils.lerp(-frKnee, 0.04, seated);
    }

    // Hindlegs tuck softly wide when seated
    if (blUpperRef.current && blLowerRef.current) {
      blUpperRef.current.position.x = THREE.MathUtils.lerp(0.135, 0.16, seated);
      blUpperRef.current.rotation.x = THREE.MathUtils.lerp(
        blSwing - 0.16,
        1.0,
        seated
      );
      blLowerRef.current.rotation.x = THREE.MathUtils.lerp(
        0.3 + blHock,
        -1.15,
        seated
      );
    }
    if (brUpperRef.current && brLowerRef.current) {
      brUpperRef.current.position.x = THREE.MathUtils.lerp(-0.135, -0.16, seated);
      brUpperRef.current.rotation.x = THREE.MathUtils.lerp(
        brSwing - 0.16,
        1.0,
        seated
      );
      brLowerRef.current.rotation.x = THREE.MathUtils.lerp(
        0.3 + brHock,
        -1.15,
        seated
      );
    }

    // 8. Hypnotic Articulated Feline Tail (curls gracefully around side when seated)
    const tailFreq = metrics.isPlaying ? 3.1 + metrics.energy * 1.8 : 1.65;
    const tailAmp = metrics.isPlaying ? 0.13 + metrics.bass * 0.11 : 0.075;
    for (let i = 0; i < tailSegRefs.current.length; i++) {
      const seg = tailSegRefs.current[i];
      if (!seg) continue;
      if (i === 0) {
        seg.rotation.x =
          THREE.MathUtils.lerp(0.38, 0.72, seated) - stretchCurve * 0.62;
        seg.rotation.y = Math.sin(t * tailFreq) * tailAmp * 1.3 + seated * 0.65;
      } else {
        const wave = Math.sin(t * tailFreq - i * 0.5);
        seg.rotation.y = wave * tailAmp * (1 + i * 0.09) + seated * 0.18;
        seg.rotation.x =
          THREE.MathUtils.lerp(-0.11, -0.02, seated) +
          Math.cos(t * tailFreq * 0.7 - i * 0.4) * 0.04;
      }
    }
  });

  const renderTailChain = (index: number, total: number): React.ReactNode => {
    if (index >= total) return null;
    const frac = index / total;
    const segLen = 0.115;
    const radiusTop = THREE.MathUtils.lerp(0.048, 0.02, frac);
    const radiusBot = THREE.MathUtils.lerp(0.044, 0.017, (index + 1) / total);

    return (
      <group
        key={`tail-${index}`}
        ref={(el) => {
          tailSegRefs.current[index] = el;
        }}
        position={index === 0 ? [0, 0.02, -0.6] : [0, 0, -segLen * 0.88]}
      >
        <mesh
          material={coatMat}
          rotation={[Math.PI / 2, 0, 0]}
          position={[0, 0, -segLen / 2]}
          castShadow
        >
          <cylinderGeometry args={[radiusBot, radiusTop, segLen, 14]} />
        </mesh>
        {index === total - 1 && (
          <mesh material={coatMat} position={[0, 0, -segLen]}>
            <sphereGeometry args={[radiusBot, 10, 10]} />
          </mesh>
        )}
        {renderTailChain(index + 1, total)}
      </group>
    );
  };

  return (
    <group
      ref={rootRef}
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={handlePointerClick}
    >
      {/* Seamless Torso Pivot */}
      <group ref={bodyPivotRef} position={[0, 0.7, 0]}>
        <mesh geometry={torsoGeo} material={coatMat} castShadow receiveShadow />

        {/* Neck & Sculpted American Shorthair Head */}
        <group ref={neckRef} position={[0, 0.11, 0.41]}>
          <mesh
            geometry={neckGeo}
            material={coatMat}
            position={[0, 0.12, 0.03]}
            rotation={[0.2, 0, 0]}
            castShadow
          />

          <group ref={headRef} position={[0, 0.3, 0.11]}>
            <mesh geometry={headGeo} material={coatMat} castShadow receiveShadow />

            {/* Glossy Dark Rhinarium (Nose) */}
            <mesh
              geometry={noseGeo}
              material={noseMat}
              position={[0, -0.052, 0.282]}
            />

            {/* Luminous Almond Golden-Amber -> Pulsing Crimson Eyes */}
            <mesh
              position={[0.086, 0.008, 0.194]}
              rotation={[0, 0.2, -0.1]}
              scale={[1.22, 0.94, 0.82]}
              material={eyeShaderMat}
            >
              <sphereGeometry args={[0.05, 28, 24]} />
            </mesh>
            <mesh
              position={[-0.086, 0.008, 0.194]}
              rotation={[0, -0.2, 0.1]}
              scale={[1.22, 0.94, 0.82]}
              material={eyeShaderMat}
            >
              <sphereGeometry args={[0.05, 28, 24]} />
            </mesh>

            {/* Fine Curved Silver-Lit Whiskers */}
            {whiskerGeos.map((wGeo, i) => (
              <mesh key={`whisker-${i}`} geometry={wGeo} material={whiskerMat} />
            ))}

            {/* Pointed American Shorthair Ears */}
            <group
              ref={earLRef}
              position={[0.125, 0.142, -0.01]}
              rotation={[0.12, -0.16, 0.26]}
            >
              <mesh geometry={earGeo} material={coatMat} castShadow />
              <mesh
                geometry={earGeo}
                material={innerEarMat}
                scale={[0.62, 0.7, 0.42]}
                position={[0, 0.008, 0.022]}
              />
            </group>

            <group
              ref={earRRef}
              position={[-0.125, 0.142, -0.01]}
              rotation={[0.12, 0.16, -0.26]}
            >
              <mesh geometry={earGeo} material={coatMat} castShadow />
              <mesh
                geometry={earGeo}
                material={innerEarMat}
                scale={[0.62, 0.7, 0.42]}
                position={[0, 0.008, 0.022]}
              />
            </group>
          </group>
        </group>

        {/* FRONT LEFT LEG (with smooth shoulder & knee joint blends) */}
        <group ref={flUpperRef} position={[0.115, 0.01, 0.34]}>
          <mesh material={coatMat} scale={[1, 1.15, 1.15]}>
            <sphereGeometry args={[0.078, 16, 14]} />
          </mesh>
          <mesh geometry={upperLegGeo} material={coatMat} castShadow />
          <group ref={flLowerRef} position={[0, -0.34, 0]}>
            <mesh material={coatMat}>
              <sphereGeometry args={[0.055, 14, 12]} />
            </mesh>
            <mesh geometry={lowerLegGeo} material={coatMat} castShadow />
            <mesh
              geometry={pawGeo}
              material={coatMat}
              position={[0, -0.34, 0.032]}
              castShadow
            />
          </group>
        </group>

        {/* FRONT RIGHT LEG */}
        <group ref={frUpperRef} position={[-0.115, 0.01, 0.34]}>
          <mesh material={coatMat} scale={[1, 1.15, 1.15]}>
            <sphereGeometry args={[0.078, 16, 14]} />
          </mesh>
          <mesh geometry={upperLegGeo} material={coatMat} castShadow />
          <group ref={frLowerRef} position={[0, -0.34, 0]}>
            <mesh material={coatMat}>
              <sphereGeometry args={[0.055, 14, 12]} />
            </mesh>
            <mesh geometry={lowerLegGeo} material={coatMat} castShadow />
            <mesh
              geometry={pawGeo}
              material={coatMat}
              position={[0, -0.34, 0.032]}
              castShadow
            />
          </group>
        </group>

        {/* BACK LEFT HINDLEG */}
        <group ref={blUpperRef} position={[0.135, -0.01, -0.4]}>
          <mesh material={coatMat} position={[0, -0.02, 0.02]} scale={[0.92, 1.12, 1.24]}>
            <sphereGeometry args={[0.125, 18, 16]} />
          </mesh>
          <mesh geometry={hindThighGeo} material={coatMat} castShadow />
          <group ref={blLowerRef} position={[0, -0.35, -0.015]}>
            <mesh material={coatMat}>
              <sphereGeometry args={[0.06, 14, 12]} />
            </mesh>
            <mesh geometry={hindShinGeo} material={coatMat} castShadow />
            <mesh
              geometry={pawGeo}
              material={coatMat}
              position={[0, -0.34, 0.034]}
              castShadow
            />
          </group>
        </group>

        {/* BACK RIGHT HINDLEG */}
        <group ref={brUpperRef} position={[-0.135, -0.01, -0.4]}>
          <mesh material={coatMat} position={[0, -0.02, 0.02]} scale={[0.92, 1.12, 1.24]}>
            <sphereGeometry args={[0.125, 18, 16]} />
          </mesh>
          <mesh geometry={hindThighGeo} material={coatMat} castShadow />
          <group ref={brLowerRef} position={[0, -0.35, -0.015]}>
            <mesh material={coatMat}>
              <sphereGeometry args={[0.06, 14, 12]} />
            </mesh>
            <mesh geometry={hindShinGeo} material={coatMat} castShadow />
            <mesh
              geometry={pawGeo}
              material={coatMat}
              position={[0, -0.34, 0.034]}
              castShadow
            />
          </group>
        </group>

        {/* ARTICULATED 9-SEGMENT FELINE TAIL */}
        {renderTailChain(0, 9)}
      </group>
    </group>
  );
}
