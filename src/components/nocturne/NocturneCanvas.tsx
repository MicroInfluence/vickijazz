"use client";

import React, { useEffect, useRef, useState } from "react";
import type { AudioMetrics } from "@/context/AudioContext";

export interface NocturneCanvasProps {
  audioMetricsRef: React.MutableRefObject<AudioMetrics>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  afterHoursMode?: boolean;
  previewCrimson?: boolean;
  revealProgress?: number; // 0..1 emergence from darkness
  flipX?: boolean;
  interactiveFlash?: number; // increment to trigger instant crimson blink flash
  className?: string;
}

const VERTEX_SHADER = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = vec2(aPosition.x * 0.5 + 0.5, 0.5 - aPosition.y * 0.5);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

// Photoreal 2.5D Black American Shorthair shader
// Exact measured eye UVs from public/images/nocturne-cutout.png (538x538)
const FRAGMENT_SHADER = `
precision highp float;

varying vec2 vUv;

uniform sampler2D uTexture;
uniform float uTime;
uniform vec2 uPointer;
uniform float uBass;
uniform float uEnergy;
uniform float uCrimsonMix;
uniform float uBlink;
uniform float uReveal;
uniform float uFlipX;
uniform float uAfterHours;

const vec2 LEFT_EYE = vec2(0.5967, 0.1701);
const vec2 LEFT_RAD = vec2(0.0235, 0.0195);
const vec2 RIGHT_EYE = vec2(0.7072, 0.1664);
const vec2 RIGHT_RAD = vec2(0.0245, 0.0195);

float ellipseDist(vec2 p, vec2 c, vec2 r) {
  vec2 d = (p - c) / r;
  return length(d);
}

void main() {
  vec2 uv = vUv;
  if (uFlipX > 0.5) {
    uv.x = 1.0 - uv.x;
  }

  // Soft 2.5D depth profile: head/muzzle closest, chest mid, rear flank/tail back
  float headZone = exp(-dot((uv - vec2(0.64, 0.18)) / vec2(0.24, 0.20), (uv - vec2(0.64, 0.18)) / vec2(0.24, 0.20)));
  float chestZone = exp(-dot((uv - vec2(0.60, 0.52)) / vec2(0.26, 0.30), (uv - vec2(0.60, 0.52)) / vec2(0.26, 0.30)));
  float depth = clamp(0.18 + chestZone * 0.45 + headZone * 0.58, 0.0, 1.0);

  // Subtle nocturnal chest breathing (inhale/exhale)
  float breathWave = sin(uTime * 1.48) * 0.0055 * (1.0 + uEnergy * 0.45);
  vec2 fromChest = uv - vec2(0.57, 0.52);
  uv -= fromChest * chestZone * breathWave;

  // Subtle feline ear micro-twitch every ~6.5s
  float twitchCycle = mod(uTime, 6.8);
  float twitchPulse = smoothstep(5.95, 6.08, twitchCycle) * (1.0 - smoothstep(6.08, 6.32, twitchCycle));
  float rightEarZone = exp(-dot((uv - vec2(0.76, 0.055)) / vec2(0.075, 0.065), (uv - vec2(0.76, 0.055)) / vec2(0.075, 0.065)));
  uv.x += rightEarZone * twitchPulse * 0.0065;
  uv.y += rightEarZone * twitchPulse * 0.003;

  // Subtle tail-tip sway in lower-left quadrant
  float tailZone = smoothstep(0.46, 0.18, uv.x) * smoothstep(0.66, 0.88, uv.y);
  float tailSway = sin(uTime * 1.15 + uEnergy * 1.6) * 0.0065;
  uv.x += tailZone * tailSway;
  uv.y += tailZone * cos(uTime * 1.15) * 0.0025;

  // Smooth 2.5D head-tracking parallax following pointer
  vec2 ptr = uPointer;
  if (uFlipX > 0.5) ptr.x = -ptr.x;
  vec2 parallax = vec2(-ptr.x, ptr.y) * depth * 0.015;
  vec2 sampleUv = uv + parallax;

  if (sampleUv.x < 0.0 || sampleUv.x > 1.0 || sampleUv.y < 0.0 || sampleUv.y > 1.0) {
    gl_FragColor = vec4(0.0);
    return;
  }

  // Ocular iris/pupil micro-tracking inside eye sockets
  float dLeftBase = ellipseDist(sampleUv, LEFT_EYE, LEFT_RAD * 1.15);
  float dRightBase = ellipseDist(sampleUv, RIGHT_EYE, RIGHT_RAD * 1.15);
  float inEyeSocket = max(1.0 - smoothstep(0.65, 1.05, dLeftBase), 1.0 - smoothstep(0.65, 1.05, dRightBase));
  vec2 eyeTrackShift = vec2(-ptr.x, ptr.y) * 0.0024 * inEyeSocket;

  vec4 tex = texture2D(uTexture, sampleUv + eyeTrackShift);
  float alpha = tex.a;

  if (alpha < 0.01) {
    // Still allow ultra-soft external crimson eye bloom very near the eyes if needed
    gl_FragColor = vec4(0.0);
    return;
  }

  vec3 col = tex.rgb;

  // Subtle obsidian studio contrast polish on black fur
  col = pow(max(col, vec3(0.0001)), vec3(1.04)) * 1.06;

  // Silhouette edge detection for alabaster key rim + audio-reactive crimson rim
  vec2 px = vec2(1.0 / 538.0);
  float aLeft = texture2D(uTexture, sampleUv + vec2(-px.x * 2.5, -px.y * 1.5)).a;
  float aRight = texture2D(uTexture, sampleUv + vec2(px.x * 2.8, -px.y * 1.2)).a;
  float aTop = texture2D(uTexture, sampleUv + vec2(0.0, -px.y * 2.5)).a;

  float leftRim = clamp(alpha - aLeft, 0.0, 1.0);
  float topRim = clamp(alpha - aTop, 0.0, 1.0);
  float rightRim = clamp(alpha - aRight, 0.0, 1.0);

  // Cool studio alabaster contour light on top/left edge
  col += vec3(0.88, 0.90, 0.96) * (leftRim * 0.22 + topRim * 0.24) * uReveal;

  // Surgical crimson rim accent on right edge (intensifies with bass & After-Hours)
  float rimCrimsonPower = 0.14 + uAfterHours * 0.34 + uCrimsonMix * 0.42 + uBass * 0.55;
  col += vec3(0.882, 0.024, 0.0) * rightRim * rimCrimsonPower * uReveal;

  // Subtle crimson ambient bounce on upper coat when After-Hours or music active
  col += vec3(0.882, 0.024, 0.0) * (uAfterHours * 0.025 + uBass * 0.035) * headZone;

  // ---- EXACT EYE IRIS TRANSFORMATION (Golden-Amber -> Surgical Crimson #E10600) ----
  float dL = ellipseDist(sampleUv, LEFT_EYE, LEFT_RAD);
  float dR = ellipseDist(sampleUv, RIGHT_EYE, RIGHT_RAD);
  float eyeZoneL = 1.0 - smoothstep(0.72, 1.08, dL);
  float eyeZoneR = 1.0 - smoothstep(0.72, 1.08, dR);
  float eyeMask = max(eyeZoneL, eyeZoneR);

  // Isolate golden-amber iris pixels while preserving jet-black slit pupil & white specular dot
  float warmRB = col.r - col.b;
  float warmGB = col.g - col.b;
  float irisChroma = smoothstep(0.09, 0.26, warmRB) * smoothstep(0.04, 0.18, warmGB);
  float irisMask = eyeMask * irisChroma;

  if (irisMask > 0.001) {
    float lum = dot(col, vec3(0.35, 0.52, 0.13));

    // Luminous golden-amber at rest (boosts clarity in dark UI)
    vec3 goldenIris = vec3(1.0, 0.67, 0.13) * (0.95 + lum * 0.72);

    // Molten surgical crimson #E10600 with scarlet hot core on heavy bass
    float bassPulse = 1.0 + uBass * 0.85 + sin(uTime * 4.2) * 0.06 * uCrimsonMix;
    vec3 crimsonIris = vec3(0.95, 0.055, 0.012) * (1.05 + lum * 0.95) * bassPulse;
    crimsonIris += vec3(1.0, 0.22, 0.08) * smoothstep(0.42, 0.78, lum) * (0.28 + uBass * 0.45);

    vec3 targetIris = mix(goldenIris, crimsonIris, clamp(uCrimsonMix, 0.0, 1.0));
    col = mix(col, targetIris, irisMask);
  }

  // Soft ocular tapetum glow halo around eyes when music or crimson mode active
  float glowL = exp(-dL * dL * 1.45);
  float glowR = exp(-dR * dR * 1.45);
  float eyeGlow = (glowL + glowR) * (1.0 - uBlink * 0.92);
  vec3 glowColor = mix(vec3(0.96, 0.65, 0.14), vec3(0.882, 0.024, 0.0), clamp(uCrimsonMix, 0.0, 1.0));
  col += glowColor * eyeGlow * (0.08 + uCrimsonMix * 0.18 + uBass * 0.26) * uReveal;

  // ---- REALISTIC FELINE EYELID BLINK ----
  if (uBlink > 0.005) {
    // Upper eyelid descends 75%, lower lid rises 25% to meet in a natural almond crease
    float lidL = 0.0;
    if (dL < 1.25) {
      float relY = (sampleUv.y - LEFT_EYE.y) / LEFT_RAD.y;
      float upperClose = smoothstep(0.0, 0.22, (uBlink * 1.55 - 0.95) - relY);
      float lowerClose = smoothstep(0.0, 0.22, relY - (0.95 - uBlink * 0.55));
      lidL = max(upperClose, lowerClose) * (1.0 - smoothstep(0.82, 1.18, dL));
    }
    float lidR = 0.0;
    if (dR < 1.25) {
      float relY = (sampleUv.y - RIGHT_EYE.y) / RIGHT_RAD.y;
      float upperClose = smoothstep(0.0, 0.22, (uBlink * 1.55 - 0.95) - relY);
      float lowerClose = smoothstep(0.0, 0.22, relY - (0.95 - uBlink * 0.55));
      lidR = max(upperClose, lowerClose) * (1.0 - smoothstep(0.82, 1.18, dR));
    }
    float lidMask = clamp(max(lidL, lidR), 0.0, 1.0);
    // Obsidian velvet eyelid with subtle fine crease
    vec3 furLid = vec3(0.068, 0.068, 0.078) * (0.85 + 0.25 * uReveal);
    col = mix(col, furLid, lidMask);
  }

  // Reveal emergence curve (eyes glimmer slightly ahead of fur!)
  float furReveal = smoothstep(0.0, 1.0, uReveal);
  float eyeEarlyReveal = clamp(uReveal * 1.85 + 0.15, 0.0, 1.0);
  float finalBrightness = mix(furReveal, eyeEarlyReveal, clamp(eyeMask * 0.85, 0.0, 1.0));
  col *= finalBrightness;

  // Softly fade bottom 1.2% contact edge so paws seat seamlessly onto dark console
  float bottomSeat = smoothstep(1.0, 0.988, uv.y);
  alpha *= mix(0.92, 1.0, bottomSeat);

  gl_FragColor = vec4(col * alpha, alpha);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function NocturneCanvas({
  audioMetricsRef,
  pointerRef,
  afterHoursMode = false,
  previewCrimson = false,
  revealProgress = 1,
  flipX = false,
  interactiveFlash = 0,
  className = "",
}: NocturneCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  // Live reactive props kept in refs so RAF loop never restarts
  const propsRef = useRef({
    afterHoursMode,
    previewCrimson,
    revealProgress,
    flipX,
  });

  useEffect(() => {
    propsRef.current.afterHoursMode = afterHoursMode;
    propsRef.current.previewCrimson = previewCrimson;
    propsRef.current.revealProgress = revealProgress;
    propsRef.current.flipX = flipX;
  }, [afterHoursMode, previewCrimson, revealProgress, flipX]);

  // Instant blink + crimson flash state when clicked
  const flashTimerRef = useRef(0);
  useEffect(() => {
    if (interactiveFlash > 0) {
      flashTimerRef.current = 1.0;
    }
  }, [interactiveFlash]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      powerPreference: "high-performance",
    });

    if (!gl) {
      const id = window.requestAnimationFrame(() => setFallbackMode(true));
      return () => window.cancelAnimationFrame(id);
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      const id = window.requestAnimationFrame(() => setFallbackMode(true));
      return () => window.cancelAnimationFrame(id);
    }

    const program = gl.createProgram();
    if (!program) {
      const id = window.requestAnimationFrame(() => setFallbackMode(true));
      return () => window.cancelAnimationFrame(id);
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const id = window.requestAnimationFrame(() => setFallbackMode(true));
      return () => window.cancelAnimationFrame(id);
    }

    gl.useProgram(program);

    const posBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTexture = gl.getUniformLocation(program, "uTexture");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uPointer = gl.getUniformLocation(program, "uPointer");
    const uBass = gl.getUniformLocation(program, "uBass");
    const uEnergy = gl.getUniformLocation(program, "uEnergy");
    const uCrimsonMix = gl.getUniformLocation(program, "uCrimsonMix");
    const uBlink = gl.getUniformLocation(program, "uBlink");
    const uReveal = gl.getUniformLocation(program, "uReveal");
    const uFlipX = gl.getUniformLocation(program, "uFlipX");
    const uAfterHours = gl.getUniformLocation(program, "uAfterHours");

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    // Transparent 1x1 placeholder until image arrives
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([0, 0, 0, 0])
    );

    let textureReady = false;
    let disposed = false;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = "/images/nocturne-cutout.png";
    img.onload = () => {
      if (disposed) return;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      textureReady = true;
    };
    img.onerror = () => {
      if (!disposed) setFallbackMode(true);
    };

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(2, Math.round(rect.width * dpr));
      const targetH = Math.max(2, Math.round(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(canvas);

    // Smooth interpolated state
    const smoothPtr = { x: 0, y: 0 };
    let smoothCrimson = 0;
    let smoothAfterHours = 0;
    let smoothReveal = propsRef.current.revealProgress;

    // Natural feline blink scheduler
    let nextBlinkAt = 2.6 + Math.random() * 2.4;
    let blinkProgress = 0;
    let blinking = false;

    const startTime = performance.now();
    let prevNow = startTime;
    let rafId = 0;

    const render = (now: number) => {
      if (disposed) return;
      const dt = Math.min((now - prevNow) / 1000, 0.05);
      prevNow = now;
      const elapsed = (now - startTime) / 1000;

      if (textureReady) {
        const metrics = audioMetricsRef.current;
        const p = propsRef.current;

        // Smooth pointer tracking
        smoothPtr.x += (pointerRef.current.x - smoothPtr.x) * Math.min(1, dt * 6.5);
        smoothPtr.y += (pointerRef.current.y - smoothPtr.y) * Math.min(1, dt * 6.5);

        // Click flash decay
        if (flashTimerRef.current > 0) {
          flashTimerRef.current = Math.max(0, flashTimerRef.current - dt * 1.45);
        }

        // Compute target crimson iris mix
        const audioActive = metrics.isPlaying ? Math.min(1, 0.58 + metrics.bass * 0.72 + metrics.energy * 0.3) : 0;
        const previewActive = p.previewCrimson ? 0.92 : 0;
        const afterHoursActive = p.afterHoursMode ? 0.78 : 0;
        const targetCrimson = Math.max(audioActive, previewActive, afterHoursActive, flashTimerRef.current);
        smoothCrimson += (targetCrimson - smoothCrimson) * Math.min(1, dt * 6.0);

        const targetAfter = p.afterHoursMode || p.previewCrimson ? 1 : 0;
        smoothAfterHours += (targetAfter - smoothAfterHours) * Math.min(1, dt * 4.5);

        smoothReveal += (p.revealProgress - smoothReveal) * Math.min(1, dt * 5.0);

        // Realistic feline blink trigger (also blink cleanly on interactive click)
        if (!blinking && (elapsed >= nextBlinkAt || flashTimerRef.current > 0.88)) {
          blinking = true;
          blinkProgress = 0;
          nextBlinkAt = elapsed + 4.0 + Math.random() * 3.4;
        }

        let blinkVal = 0;
        if (blinking) {
          blinkProgress += dt * 4.2; // ~240ms crisp feline blink
          if (blinkProgress >= 1) {
            blinking = false;
            blinkVal = 0;
          } else {
            // Fast close, silky open
            blinkVal =
              blinkProgress < 0.38
                ? blinkProgress / 0.38
                : 1 - (blinkProgress - 0.38) / 0.62;
            blinkVal = blinkVal * blinkVal * (3 - 2 * blinkVal);
          }
        }

        const effectiveBass = p.previewCrimson
          ? 0.48 + Math.sin(elapsed * 5.4) * 0.24
          : Math.max(metrics.bass, flashTimerRef.current * 0.7);
        const effectiveEnergy = p.previewCrimson
          ? 0.55
          : Math.max(metrics.energy, flashTimerRef.current * 0.5);

        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

        gl.useProgram(program);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.uniform1i(uTexture, 0);
        gl.uniform1f(uTime, elapsed);
        gl.uniform2f(uPointer, smoothPtr.x, smoothPtr.y);
        gl.uniform1f(uBass, effectiveBass);
        gl.uniform1f(uEnergy, effectiveEnergy);
        gl.uniform1f(uCrimsonMix, smoothCrimson);
        gl.uniform1f(uBlink, blinkVal);
        gl.uniform1f(uReveal, smoothReveal);
        gl.uniform1f(uFlipX, p.flipX ? 1.0 : 0.0);
        gl.uniform1f(uAfterHours, smoothAfterHours);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      gl.deleteTexture(texture);
      gl.deleteBuffer(posBuf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [audioMetricsRef, pointerRef]);

  if (fallbackMode) {
    return (
      <img
        src="/images/nocturne-cutout.png"
        alt="Nocturne, black American Shorthair studio guardian"
        className={`h-full w-full object-contain select-none ${
          flipX ? "-scale-x-100" : ""
        } ${className}`}
        draggable={false}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-label="Nocturne, interactive black American Shorthair studio guardian"
      className={`h-full w-full block select-none ${className}`}
    />
  );
}
