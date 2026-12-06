"use client";

import React, { useEffect, useRef, useState } from "react";
import type { AudioMetrics } from "@/context/AudioContext";

export interface NocturneCanvasProps {
  audioMetricsRef: React.MutableRefObject<AudioMetrics>;
  afterHoursMode?: boolean;
  previewCrimson?: boolean;
  revealProgress?: number; // 0..1 emergence from darkness
  interactiveFlash?: number; // increment to trigger instant crimson blink flash
  onAssetReady?: () => void;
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

// Photoreal static/perched Black American Shorthair shader
// Preserves the exact photographed pupils & catchlights while tinting irises golden -> crimson #E10600
const FRAGMENT_SHADER = `
precision highp float;

varying vec2 vUv;

uniform sampler2D uTexture;
uniform float uTime;
uniform float uBass;
uniform float uEnergy;
uniform float uCrimsonMix;
uniform float uBlink;
uniform float uReveal;
uniform float uAfterHours;

const vec2 LEFT_EYE  = vec2(0.5985, 0.1701);
const vec2 LEFT_RAD  = vec2(0.0235, 0.0195);
const vec2 RIGHT_EYE = vec2(0.7091, 0.1673);
const vec2 RIGHT_RAD = vec2(0.0245, 0.0195);

float ellipseDist(vec2 p, vec2 c, vec2 r) {
  return length((p - c) / r);
}

void main() {
  vec2 uv = vUv;

  // Cat stays solidly static/perched with only subtle nocturnal chest breathing
  float chestZone = exp(-dot((uv - vec2(0.57, 0.54)) / vec2(0.24, 0.26), (uv - vec2(0.57, 0.54)) / vec2(0.24, 0.26)));
  float breathWave = sin(uTime * 1.45) * 0.0028 * (1.0 + uEnergy * 0.35);
  vec2 sampleUv = uv - (uv - vec2(0.57, 0.54)) * chestZone * breathWave;

  vec4 tex = texture2D(uTexture, sampleUv);
  float alpha = tex.a;

  if (alpha < 0.01) {
    gl_FragColor = vec4(0.0);
    return;
  }

  vec3 col = tex.rgb;
  col = pow(max(col, vec3(0.0001)), vec3(1.04)) * 1.06;

  // Silhouette edge rim light: cool alabaster key + audio-reactive surgical crimson rim
  vec2 px = vec2(1.0 / 538.0);
  float aLeft  = texture2D(uTexture, sampleUv + vec2(-px.x * 2.5, -px.y * 1.4)).a;
  float aRight = texture2D(uTexture, sampleUv + vec2( px.x * 2.8, -px.y * 1.2)).a;
  float aTop   = texture2D(uTexture, sampleUv + vec2(0.0, -px.y * 2.5)).a;

  float leftRim  = clamp(alpha - aLeft, 0.0, 1.0);
  float topRim   = clamp(alpha - aTop, 0.0, 1.0);
  float rightRim = clamp(alpha - aRight, 0.0, 1.0);

  col += vec3(0.88, 0.90, 0.96) * (leftRim * 0.22 + topRim * 0.24) * uReveal;

  float rimCrimsonPower = 0.14 + uAfterHours * 0.34 + uCrimsonMix * 0.42 + uBass * 0.55;
  col += vec3(0.882, 0.024, 0.0) * rightRim * rimCrimsonPower * uReveal;

  // ---- REAL EYE IRIS TINT (Preserves exact bold photographed slit pupils & catchlights) ----
  float dL = ellipseDist(sampleUv, LEFT_EYE, LEFT_RAD);
  float dR = ellipseDist(sampleUv, RIGHT_EYE, RIGHT_RAD);
  float eyeMask = max(1.0 - smoothstep(0.72, 1.08, dL), 1.0 - smoothstep(0.72, 1.08, dR));

  // Isolate golden-amber iris pixels only; jet-black slit pupils & white specular dots stay untouched
  float irisChroma = smoothstep(0.09, 0.26, col.r - col.b) * smoothstep(0.04, 0.18, col.g - col.b);
  float irisMask = eyeMask * irisChroma;

  if (irisMask > 0.001) {
    float lum = dot(col, vec3(0.35, 0.52, 0.13));

    // Luminous golden-amber at rest
    vec3 goldenIris = vec3(1.0, 0.67, 0.13) * (0.95 + lum * 0.72);

    // Molten surgical crimson #E10600 synced to audio bass / After-Hours
    float bassPulse = 1.0 + uBass * 0.85 + sin(uTime * 4.2) * 0.06 * uCrimsonMix;
    vec3 crimsonIris = vec3(0.95, 0.055, 0.012) * (1.05 + lum * 0.95) * bassPulse;
    crimsonIris += vec3(1.0, 0.22, 0.08) * smoothstep(0.42, 0.78, lum) * (0.28 + uBass * 0.45);

    col = mix(col, mix(goldenIris, crimsonIris, clamp(uCrimsonMix, 0.0, 1.0)), irisMask);
  }

  // Soft ocular tapetum halo around both eyes
  float eyeGlow = (exp(-dL * dL * 1.45) + exp(-dR * dR * 1.45)) * (1.0 - uBlink * 0.92);
  vec3 glowColor = mix(vec3(0.96, 0.65, 0.14), vec3(0.882, 0.024, 0.0), clamp(uCrimsonMix, 0.0, 1.0));
  col += glowColor * eyeGlow * (0.07 + uCrimsonMix * 0.18 + uBass * 0.26) * uReveal;

  // ---- NATURAL FELINE EYELID BLINK ----
  if (uBlink > 0.005) {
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
    vec3 furLid = vec3(0.068, 0.068, 0.078) * (0.85 + 0.25 * uReveal);
    col = mix(col, furLid, lidMask);
  }

  // Reveal emergence (eyes awaken slightly ahead of fur)
  float furReveal = smoothstep(0.0, 1.0, uReveal);
  float eyeEarlyReveal = clamp(uReveal * 1.85 + 0.15, 0.0, 1.0);
  col *= mix(furReveal, eyeEarlyReveal, clamp(eyeMask * 0.85, 0.0, 1.0));

  // Seamless paw seating at bottom edge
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
  afterHoursMode = false,
  previewCrimson = false,
  revealProgress = 1,
  interactiveFlash = 0,
  onAssetReady,
  className = "",
}: NocturneCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onAssetReadyRef = useRef(onAssetReady);
  const [glReady, setGlReady] = useState(false);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    onAssetReadyRef.current = onAssetReady;
  }, [onAssetReady]);

  const propsRef = useRef({
    afterHoursMode,
    previewCrimson,
    revealProgress,
  });

  useEffect(() => {
    propsRef.current.afterHoursMode = afterHoursMode;
    propsRef.current.previewCrimson = previewCrimson;
    propsRef.current.revealProgress = revealProgress;
  }, [afterHoursMode, previewCrimson, revealProgress]);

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
    const uBass = gl.getUniformLocation(program, "uBass");
    const uEnergy = gl.getUniformLocation(program, "uEnergy");
    const uCrimsonMix = gl.getUniformLocation(program, "uCrimsonMix");
    const uBlink = gl.getUniformLocation(program, "uBlink");
    const uReveal = gl.getUniformLocation(program, "uReveal");
    const uAfterHours = gl.getUniformLocation(program, "uAfterHours");

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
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
    let firstFrameDrawn = false;
    let disposed = false;

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      if (!disposed) {
        setGlReady(false);
        setFallbackMode(true);
      }
    };
    canvas.addEventListener("webglcontextlost", handleContextLost);

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.src = "/images/nocturne-cutout.png";
    img.onload = () => {
      if (disposed) return;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      textureReady = true;
      onAssetReadyRef.current?.();
    };
    img.onerror = () => {
      if (!disposed) {
        setFallbackMode(true);
        onAssetReadyRef.current?.();
      }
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

    let smoothCrimson = 0;
    let smoothAfterHours = 0;
    let smoothReveal = propsRef.current.revealProgress;

    let nextBlinkAt = 2.8 + Math.random() * 2.5;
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

        if (flashTimerRef.current > 0) {
          flashTimerRef.current = Math.max(0, flashTimerRef.current - dt * 1.45);
        }

        const audioActive = metrics.isPlaying
          ? Math.min(1, 0.58 + metrics.bass * 0.72 + metrics.energy * 0.3)
          : 0;
        const previewActive = p.previewCrimson ? 0.92 : 0;
        const afterHoursActive = p.afterHoursMode ? 0.78 : 0;
        const targetCrimson = Math.max(
          audioActive,
          previewActive,
          afterHoursActive,
          flashTimerRef.current
        );
        smoothCrimson += (targetCrimson - smoothCrimson) * Math.min(1, dt * 6.0);

        const targetAfter = p.afterHoursMode || p.previewCrimson ? 1 : 0;
        smoothAfterHours += (targetAfter - smoothAfterHours) * Math.min(1, dt * 4.5);

        smoothReveal += (p.revealProgress - smoothReveal) * Math.min(1, dt * 5.0);

        if (!blinking && (elapsed >= nextBlinkAt || flashTimerRef.current > 0.88)) {
          blinking = true;
          blinkProgress = 0;
          nextBlinkAt = elapsed + 4.0 + Math.random() * 3.4;
        }

        let blinkVal = 0;
        if (blinking) {
          blinkProgress += dt * 4.2;
          if (blinkProgress >= 1) {
            blinking = false;
            blinkVal = 0;
          } else {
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
        gl.uniform1f(uBass, effectiveBass);
        gl.uniform1f(uEnergy, effectiveEnergy);
        gl.uniform1f(uCrimsonMix, smoothCrimson);
        gl.uniform1f(uBlink, blinkVal);
        gl.uniform1f(uReveal, smoothReveal);
        gl.uniform1f(uAfterHours, smoothAfterHours);

        gl.drawArrays(gl.TRIANGLES, 0, 6);

        if (!firstFrameDrawn) {
          firstFrameDrawn = true;
          setGlReady(true);
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      gl.deleteTexture(texture);
      gl.deleteBuffer(posBuf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [audioMetricsRef]);

  return (
    <div className={`relative h-full w-full select-none ${className}`}>
      {/* Immediate eager image base so Nocturne never renders blank while WebGL initializes or if context drops */}
      <img
        src="/images/nocturne-cutout.png"
        alt="Nocturne, black American Shorthair studio guardian"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        onLoad={() => onAssetReadyRef.current?.()}
        style={{ opacity: glReady && !fallbackMode ? 0 : Math.max(0.25, revealProgress) }}
        className="h-full w-full object-contain select-none transition-opacity duration-200"
        draggable={false}
      />

      {!fallbackMode && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{ opacity: glReady ? 1 : 0 }}
          className="absolute inset-0 h-full w-full block select-none transition-opacity duration-200"
        />
      )}
    </div>
  );
}
