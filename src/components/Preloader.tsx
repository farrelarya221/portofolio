"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { PRELOADER_LINES, PROFILE } from "@/data/portfolio";
import { triggerSnowGust } from "./WinterAtmosphere";

const INTRO_SEEN_KEY = "farrel-intro-seen";
export const INTRO_DONE_EVENT = "intro:done";

function paintFrostGlass(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  dpr: number
) {
  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, w, h);

  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "rgba(206, 222, 240, 0.95)");
  bg.addColorStop(1, "rgba(176, 198, 226, 0.97)");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const vignette = ctx.createRadialGradient(
    w / 2,
    h / 2,
    Math.min(w, h) * 0.25,
    w / 2,
    h / 2,
    Math.max(w, h) * 0.75
  );
  vignette.addColorStop(0, "rgba(255, 255, 255, 0)");
  vignette.addColorStop(1, "rgba(120, 150, 190, 0.45)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, w, h);

  const grains = Math.round((w * h) / (1600 * dpr * dpr));
  for (let i = 0; i < grains; i++) {
    ctx.fillStyle = `rgba(255, 255, 255, ${0.15 + Math.random() * 0.4})`;
    const s = (0.6 + Math.random() * 1.6) * dpr;
    ctx.fillRect(Math.random() * w, Math.random() * h, s, s);
  }

  ctx.strokeStyle = "rgba(255, 255, 255, 0.62)";
  ctx.lineCap = "round";

  const branch = (
    x: number,
    y: number,
    ang: number,
    len: number,
    depth: number
  ) => {
    if (depth === 0 || len < 4 * dpr) return;
    const nx = x + Math.cos(ang) * len;
    const ny = y + Math.sin(ang) * len;
    ctx.lineWidth = Math.max(0.6, depth * 0.45) * dpr;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(nx, ny);
    ctx.stroke();
    branch(nx, ny, ang + (Math.random() - 0.5) * 0.5, len * 0.78, depth - 1);
    branch(x + (nx - x) * 0.5, y + (ny - y) * 0.5, ang + 0.9, len * 0.45, depth - 1);
    branch(x + (nx - x) * 0.5, y + (ny - y) * 0.5, ang - 0.9, len * 0.45, depth - 1);
  };

  for (let i = 0; i < 26; i++) {
    const edge = i % 4;
    const t = Math.random();
    const [sx, sy, sa]: [number, number, number] =
      edge === 0
        ? [t * w, 0, Math.PI / 2]
        : edge === 1
          ? [w, t * h, Math.PI]
          : edge === 2
            ? [t * w, h, -Math.PI / 2]
            : [0, t * h, 0];
    branch(sx, sy, sa + (Math.random() - 0.5) * 0.9, (40 + Math.random() * 60) * dpr, 6);
  }
}

export function Preloader() {
  // Stage 1: Letter-drop splash loader (enjuen #loadingScreen)
  const [splashLoaded, setSplashLoaded] = useState(false);
  const [splashRemoved, setSplashRemoved] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);

  // Stage 2: Interactive Frosted Glass Wipe (enjuen .intro)
  const [stage, setStage] = useState<"frost" | "melt" | "done">("frost");
  const [wipeRatio, setWipeRatio] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const skipBtnRef = useRef<HTMLButtonElement>(null);
  const wipeState = useRef<{
    last: { x: number; y: number } | null;
    pressed: boolean;
    cells: Set<number>;
  }>({ last: null, pressed: false, cells: new Set() });

  useEffect(() => {
    try {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        sessionStorage.getItem(INTRO_SEEN_KEY) === "1"
      ) {
        setStage("done");
      }
    } catch {
      // keep default
    }

    const msgTimer = window.setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % PRELOADER_LINES.length);
    }, 360);

    const dismissTimer = window.setTimeout(() => {
      setSplashLoaded(true);
      window.setTimeout(() => setSplashRemoved(true), 280);
    }, 1500);

    return () => {
      window.clearInterval(msgTimer);
      window.clearTimeout(dismissTimer);
    };
  }, []);

  const triggerMelt = useCallback(() => {
    setStage((prev) => (prev === "frost" ? "melt" : prev));
  }, []);

  // Lock body scroll while frost intro is active
  useEffect(() => {
    if (stage === "done") return;
    document.documentElement.classList.add("intro-playing");
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.classList.remove("intro-playing");
      document.body.style.overflow = "";
    };
  }, [stage]);

  // Draw frosted glass canvas
  useEffect(() => {
    if (stage !== "frost") return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      paintFrostGlass(ctx, canvas.width, canvas.height, dpr);
      wipeState.current.cells.clear();
      setWipeRatio(0);
    };

    setup();
    window.addEventListener("resize", setup);
    return () => window.removeEventListener("resize", setup);
  }, [stage]);

  // Keyboard shortcuts to skip frost intro
  useEffect(() => {
    if (stage !== "frost" || !splashRemoved) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
        e.preventDefault();
        triggerMelt();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [stage, splashRemoved, triggerMelt]);

  // Transition melt -> done
  useEffect(() => {
    if (stage !== "melt") return;
    triggerSnowGust();
    const t = window.setTimeout(() => setStage("done"), 900);
    return () => window.clearTimeout(t);
  }, [stage]);

  // Notify Hero snow globe once intro finishes
  useEffect(() => {
    if (stage === "done" && splashRemoved) {
      try {
        sessionStorage.setItem(INTRO_SEEN_KEY, "1");
      } catch {
        // ignore
      }
      window.dispatchEvent(new Event(INTRO_DONE_EVENT));
    }
  }, [stage, splashRemoved]);

  const wipeAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || stage !== "frost") return;

    const cols = 32;
    const rows = 20;
    const threshold = 0.42;

    const scale = canvas.width / window.innerWidth;
    const x = clientX * scale;
    const y = clientY * scale;
    const radius =
      Math.max(46, Math.min(window.innerWidth, window.innerHeight) * 0.085) *
      scale;
    const prev = wipeState.current.last ?? { x, y };

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = radius * 2;
    ctx.shadowColor = "#000";
    ctx.shadowBlur = radius * 0.6;
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(x + 0.01, y);
    ctx.stroke();
    ctx.shadowBlur = 0;

    wipeState.current.last = { x, y };

    const cellW = canvas.width / cols;
    const cellH = canvas.height / rows;
    const steps = Math.max(1, Math.ceil(Math.hypot(x - prev.x, y - prev.y) / (radius / 2)));

    for (let s = 0; s <= steps; s++) {
      const sx = prev.x + ((x - prev.x) * s) / steps;
      const sy = prev.y + ((y - prev.y) * s) / steps;
      for (
        let cx = Math.floor((sx - radius) / cellW);
        cx <= Math.floor((sx + radius) / cellW);
        cx++
      ) {
        for (
          let cy = Math.floor((sy - radius) / cellH);
          cy <= Math.floor((sy + radius) / cellH);
          cy++
        ) {
          if (cx < 0 || cy < 0 || cx >= cols || cy >= rows) continue;
          if (Math.hypot((cx + 0.5) * cellW - sx, (cy + 0.5) * cellH - sy) <= radius) {
            wipeState.current.cells.add(cy * cols + cx);
          }
        }
      }
    }

    const frac = wipeState.current.cells.size / (cols * rows);
    const norm = Math.min(1, frac / threshold);
    setWipeRatio(norm);
    if (frac >= threshold) triggerMelt();
  };

  return (
    <>
      {/* Stage 1: Letter-drop dark loading screen (enjuen #loadingScreen) */}
      {!splashRemoved && (
        <div
          className={`loading-screen${splashLoaded ? " loaded" : ""}`}
          id="loadingScreen"
          aria-hidden="true"
        >
          <div className="loader-content">
            <div className="loader-name-big">
              {PROFILE.heroLetters.map((ch, idx) => (
                <span key={idx}>{ch}</span>
              ))}
              <span className="ld-dot">.</span>
            </div>
            <div
              className="loader-bottom"
              style={{ opacity: 1, animation: "none" }}
            >
              <div
                className="loader-messages"
                style={{ width: "260px", height: "1.5em" }}
              >
                <p
                  className="loader-msg"
                  style={{
                    opacity: 1,
                    transform: "none",
                    position: "static",
                    color: "#2EF2E0",
                    fontSize: "0.75rem",
                  }}
                >
                  {PRELOADER_LINES[msgIndex]}
                </p>
              </div>
              <div className="loader-dots">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stage 2: Interactive Frosted Glass Wipe Intro (enjuen .intro) */}
      {stage !== "done" && (
        <div
          className={`intro intro--${stage}${wipeRatio > 0 ? " is-wiping" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label="Welcome"
          onPointerDown={(e) => {
            wipeState.current.pressed = true;
            wipeState.current.last = null;
            wipeAt(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (e.pointerType === "mouse" || wipeState.current.pressed) {
              wipeAt(e.clientX, e.clientY);
            }
          }}
          onPointerUp={(e) => {
            wipeState.current.pressed = false;
            if (e.pointerType !== "mouse") wipeState.current.last = null;
          }}
          onPointerCancel={() => {
            wipeState.current.pressed = false;
            wipeState.current.last = null;
          }}
          onPointerLeave={() => {
            wipeState.current.last = null;
          }}
        >
          <canvas ref={canvasRef} className="intro-frost" aria-hidden="true" />
          <div
            className="intro-stage"
            style={{ opacity: Math.max(0, 1 - wipeRatio * 1.8) }}
          >
            <p className="intro-name">{PROFILE.fullName}</p>
            <p className="intro-hint">Usap kaca berembun untuk masuk · Wipe the glass</p>
          </div>
          <span className="intro-line" aria-hidden="true">
            <span style={{ transform: `scaleX(${wipeRatio})` }} />
          </span>
          <button
            ref={skipBtnRef}
            type="button"
            className="intro-enter"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={triggerMelt}
          >
            Skip
          </button>
        </div>
      )}
    </>
  );
}
