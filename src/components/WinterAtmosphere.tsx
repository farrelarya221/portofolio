"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { smoothScrollTo } from "./SmoothScroll";

export const SNOW_GUST_EVENT = "snow-gust";
export function triggerSnowGust() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(SNOW_GUST_EVENT));
  }
}

/* 1. Top Reading Progress Bar (<1280px) */
export function ReadingProgressBar() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      setPct(total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      className="reading-progress"
      id="readingProgress"
      style={{ width: `${pct.toFixed(1)}%` }}
      aria-hidden="true"
    />
  );
}

/* 2. Desktop Right-Side Scroll Thermometer (31°C -> -8°C) */
export function ScrollThermometer() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      setProgress(ratio);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const temp = Math.round(31 + (-8 - 31) * progress);
  const freezing = temp <= 0;

  return (
    <div
      className={`thermo${freezing ? " is-freezing" : ""}`}
      style={
        {
          "--level": (1 - progress * 0.82).toFixed(3),
          "--heat": (1 - progress).toFixed(3),
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <span className="thermo-readout">
        <b key={temp} className="thermo-temp">
          {temp}°C
        </b>
      </span>
      <span className="thermo-tube">
        <span className="thermo-mercury">
          <span className="thermo-warm" />
        </span>
        {[0, 1, 2, 3, 4].map((t) => (
          <span
            key={t}
            className="thermo-tick"
            style={{ "--t": t } as React.CSSProperties}
          />
        ))}
      </span>
      <span className="thermo-bulb">
        <span className="thermo-warm" />
      </span>
    </div>
  );
}

/* 3. Hexagonal Gem Scroll-to-Top Button */
export function ScrollTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`scroll-top-btn${show ? " show" : ""}`}
      id="scrollTopBtn"
      aria-label="Scroll to top"
      tabIndex={show ? 0 : -1}
      onClick={() => smoothScrollTo(0)}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}

/* 4. Full-Viewport Falling Winter Snow Canvas */
export function WinterSnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const layers: [number, number, number, number, number, number][] = [
      [0.7, 1.4, 12, 22, 0.36, 0.48],
      [1.4, 2.6, 26, 44, 0.62, 0.34],
      [3.0, 6.2, 46, 74, 0.92, 0.18],
    ];

    interface Flake {
      x: number;
      y: number;
      r: number;
      vy: number;
      a: number;
      drift: number;
      phase: number;
      sway: number;
      rot: number;
      vrot: number;
      layer: number;
    }

    interface Sparkle {
      x: number;
      y: number;
      s: number;
      t: number;
      sp: number;
    }

    const rand = (min: number, max: number) => min + Math.random() * (max - min);
    const maxR = layers[2][1];

    const makeCrystalSprite = (radius: number, color: string) => {
      const size = Math.ceil((radius + 2) * 2);
      const off = document.createElement("canvas");
      off.width = size;
      off.height = size;
      const c = off.getContext("2d");
      if (!c) return off;
      c.translate(size / 2, size / 2);
      c.strokeStyle = color;
      c.lineWidth = Math.max(0.6, radius * 0.17);
      c.lineCap = "round";
      c.beginPath();
      for (let i = 0; i < 6; i++) {
        c.moveTo(0, 0);
        c.lineTo(0, -radius);
        c.moveTo(0, -radius * 0.52);
        c.lineTo(radius * 0.34, -radius * 0.8);
        c.moveTo(0, -radius * 0.52);
        c.lineTo(-radius * 0.34, -radius * 0.8);
        c.rotate(Math.PI / 3);
      }
      c.stroke();
      return off;
    };

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let sparkles: Sparkle[] = [];
    let snowColor =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--snow")
        .trim() || "#EAF2FA";
    let sprite = makeCrystalSprite(maxR, snowColor);

    const populate = () => {
      const target = Math.max(
        32,
        Math.min(
          width < 700 ? 75 : width < 1200 ? 135 : 200,
          Math.round((width * height) / 11500)
        )
      );
      flakes = [];
      layers.forEach((L, layerIdx) => {
        const count = Math.round(target * L[5]);
        for (let i = 0; i < count; i++) {
          flakes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: rand(L[0], L[1]),
            vy: rand(L[2], L[3]),
            a: L[4] * (0.65 + Math.random() * 0.35),
            drift: rand(0.4, 1.6),
            phase: Math.random() * Math.PI * 2,
            sway: rand(6, 24),
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 1.1,
            layer: layerIdx,
          });
        }
      });
      sparkles = Array.from({ length: Math.round(target * 0.09) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        s: rand(2, 6),
        t: Math.random() * Math.PI * 2,
        sp: rand(0.6, 2.2),
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      populate();
    };

    let gustX = 0;
    let gustUntil = 0;
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      scrollBoost += (y - lastScrollY) * 0.36;
      lastScrollY = y;
    };

    const onGust = () => {
      gustX = (Math.random() < 0.5 ? -1 : 1) * 150;
      gustUntil = performance.now() + 1800;
      scrollBoost -= 260;
    };

    const mutObs = new MutationObserver(() => {
      snowColor =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--snow")
          .trim() || "#EAF2FA";
      sprite = makeCrystalSprite(maxR, snowColor);
    });
    mutObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener(SNOW_GUST_EVENT, onGust);
    resize();

    let rafId = 0;
    let prev = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden) return;
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;

      const breeze = Math.sin(now / 7000) * 16 + Math.sin(now / 2300) * 7;
      if (now > gustUntil) gustX *= 0.96;
      scrollBoost *= 0.9;
      const wind = breeze + gustX;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = snowColor;

      for (const f of flakes) {
        f.y += (f.vy + scrollBoost * 0.6) * dt;
        f.x += wind * f.drift * dt + Math.sin(now / 1000 + f.phase) * f.sway * dt;
        f.rot += f.vrot * dt;

        if (f.y - f.r > height) {
          f.y = -f.r;
          f.x = Math.random() * width;
        } else if (f.y + f.r < 0) {
          f.y = height + f.r;
          f.x = Math.random() * width;
        }
        if (f.x - f.r > width) f.x = -f.r;
        else if (f.x + f.r < 0) f.x = width + f.r;

        ctx.globalAlpha = f.a;
        if (f.layer === 2) {
          const sc = f.r / maxR;
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rot);
          ctx.scale(sc, sc);
          ctx.drawImage(sprite, -sprite.width / 2, -sprite.height / 2);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (const s of sparkles) {
        s.t += s.sp * dt;
        const val = Math.sin(s.t);
        if (val > 0.72) {
          const rad = s.s * val;
          ctx.globalAlpha = (val - 0.72) * 2.4;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y - rad);
          ctx.lineTo(s.x + rad * 0.28, s.y);
          ctx.lineTo(s.x, s.y + rad);
          ctx.lineTo(s.x - rad * 0.28, s.y);
          ctx.closePath();
          ctx.moveTo(s.x - rad, s.y);
          ctx.lineTo(s.x, s.y + rad * 0.28);
          ctx.lineTo(s.x + rad, s.y);
          ctx.lineTo(s.x, s.y - rad * 0.28);
          ctx.closePath();
          ctx.fill();
        } else if (val < -0.98) {
          s.x = Math.random() * width;
          s.y = Math.random() * height;
        }
      }
      ctx.globalAlpha = 1;
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      mutObs.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      window.removeEventListener(SNOW_GUST_EVENT, onGust);
    };
  }, []);

  return <canvas ref={canvasRef} id="winterSnow" aria-hidden="true" />;
}

/* 5. Interactive Snowball Splat + Cursor Snowflake Trail */
export function SnowPlayOverlay() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const host = hostRef.current;
    if (!host) return;

    const interactiveSelector =
      'a, button, input, textarea, select, label, summary, [role="button"], [role="dialog"], .cert-lightbox';
    const timers = new Set<number>();
    let lastTrail = 0;

    const makeSpan = (cls: string, vars: Record<string, string> = {}) => {
      const el = document.createElement("span");
      el.className = cls;
      for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, v);
      return el;
    };

    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.defaultPrevented) return;
      const target = e.target as Element | null;
      if (target?.closest(interactiveSelector)) return;
      if (window.getSelection()?.toString()) return;

      const existing = host.querySelectorAll(".splat");
      if (existing.length >= 6) existing[0]?.remove();

      const splat = makeSpan("splat", {
        "--tilt": `${((e.clientX * 7) % 60) - 30}deg`,
      });
      splat.style.left = `${e.clientX}px`;
      splat.style.top = `${e.clientY}px`;

      const bits = Array.from({ length: 10 }, (_, idx) =>
        makeSpan("splat-bit", {
          "--a": `${(360 / 10) * idx + ((idx * 47) % 30) - 15}deg`,
          "--d": `${46 + ((idx * 29) % 42)}px`,
          "--s": `${5 + ((idx * 13) % 7)}px`,
        })
      );

      splat.append(makeSpan("splat-mark"), makeSpan("splat-ball"), ...bits);
      host.appendChild(splat);

      const t = window.setTimeout(() => {
        timers.delete(t);
        splat.remove();
      }, 2600);
      timers.add(t);
    };

    const onMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastTrail < 48) return;
      lastTrail = now;

      const flakes = host.querySelectorAll(".trail-flake");
      if (flakes.length >= 34) flakes[0]?.remove();

      const flake = makeSpan("trail-flake", {
        "--drift": `${((now * 13) % 40) - 20}px`,
        "--spin": `${((now * 7) % 240) - 120}deg`,
      });
      flake.textContent = "❄";
      flake.style.left = `${e.clientX}px`;
      flake.style.top = `${e.clientY}px`;
      flake.addEventListener("animationend", () => flake.remove(), {
        once: true,
      });
      host.appendChild(flake);
    };

    document.addEventListener("click", onClick);
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("mousemove", onMove);
      timers.forEach((t) => window.clearTimeout(t));
      host.replaceChildren();
    };
  }, []);

  return <div ref={hostRef} className="snow-play" aria-hidden="true" />;
}

/* 6. Hero Winter Aurora Borealis Canvas */
export function HeroAuroraCanvas({
  hostRef,
}: {
  hostRef: React.RefObject<HTMLElement | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (
      !window.matchMedia("(min-width: 720px)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const bands = [
      { hue: "61,255,162", amp: 0.16, freq: 0.9, speed: 0.00013, width: 0.17, y: 0, alpha: 0.42 },
      { hue: "46,242,224", amp: 0.11, freq: 1.4, speed: 0.00019, width: 0.12, y: 0.06, alpha: 0.34 },
      { hue: "155,123,255", amp: 0.2, freq: 0.65, speed: 0.00009, width: 0.22, y: 0.03, alpha: 0.3 },
      { hue: "255,79,216", amp: 0.08, freq: 2.1, speed: 0.00026, width: 0.08, y: 0.1, alpha: 0.26 },
    ];

    let w = 1;
    let h = 1;
    let grads: CanvasGradient[] = [];

    const resize = () => {
      const rect = host.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.ceil(rect.height * 0.35));
      canvas.width = w;
      canvas.height = h;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      grads = bands.map((b) => {
        const span = h * 0.62;
        const base = b.y * h;
        const g = ctx.createLinearGradient(0, base - span * 0.1, 0, base + span * b.width * 4);
        g.addColorStop(0, `rgba(${b.hue},0)`);
        g.addColorStop(0.45, `rgba(${b.hue},${b.alpha})`);
        g.addColorStop(1, `rgba(${b.hue},0)`);
        return g;
      });
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    let rafId = 0;
    let lastDraw = 0;

    const draw = (now: number) => {
      rafId = requestAnimationFrame(draw);
      if (now - lastDraw < 33 || document.hidden) return;
      lastDraw = now;

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      const topY = h * 0.62;
      const step = Math.max(14, w / 32);

      bands.forEach((b, idx) => {
        ctx.beginPath();
        ctx.moveTo(-step, -topY);
        for (let x = -step; x <= w + step; x += step) {
          const t = now * b.speed;
          const ang = (x / w) * Math.PI * 2 * b.freq;
          const wave =
            Math.sin(ang + t) * 0.6 +
            Math.sin(ang * 1.9 - t * 1.4) * 0.28 +
            Math.sin(ang * 0.5 + t * 0.7) * 0.12;
          ctx.lineTo(x, (b.y + wave * b.amp) * h);
        }
        ctx.lineTo(w + step, -topY);
        ctx.closePath();
        ctx.fillStyle = grads[idx] ?? "transparent";
        ctx.fill();
      });
      ctx.globalCompositeOperation = "source-over";
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [hostRef]);

  return <canvas ref={canvasRef} className="winter-aurora" aria-hidden="true" />;
}

/* 7. Decorative Helpers: GiantWord, SectMotif, SnowCap, FrostCorner, WinterScene */
export function GiantWord({
  text,
  reverse = false,
}: {
  text: string;
  reverse?: boolean;
}) {
  return (
    <span
      className={`giant-word${reverse ? " giant-word--reverse" : ""}`}
      aria-hidden="true"
    >
      {text}
    </span>
  );
}

export function SectMotif() {
  return <div className="sect-motif" aria-hidden="true" />;
}

export function SnowCap({ index }: { index: number }) {
  return (
    <span
      className="snow-cap"
      aria-hidden="true"
      style={
        {
          "--cap-shift": `${(index * 53) % 240}px`,
          "--cap-depth": (0.8 + (index % 4) * 0.12).toFixed(2),
        } as React.CSSProperties
      }
    />
  );
}

const FROST_PATTERNS = [
  {
    spine: "M3 95 L36 60 L64 32 L95 3",
    twigs: ["M36 60 L24 47", "M36 60 L49 51", "M64 32 L52 19", "M64 32 L78 25"],
    hairs: [
      "M18 78 L10 67",
      "M18 78 L28 70",
      "M50 46 L43 34",
      "M50 46 L61 40",
      "M80 17 L73 7",
      "M80 17 L90 12",
    ],
  },
  {
    spine: "M5 96 L31 70 L58 42 L94 7",
    twigs: ["M31 70 L19 59", "M31 70 L42 63", "M58 42 L47 29", "M58 42 L71 35"],
    hairs: [
      "M17 83 L9 73",
      "M44 56 L37 45",
      "M44 56 L55 50",
      "M75 25 L68 14",
      "M75 25 L86 20",
    ],
  },
  {
    spine: "M2 93 L38 58 L68 28 L96 3",
    twigs: ["M38 58 L27 44", "M38 58 L51 51", "M68 28 L57 15", "M68 28 L81 23"],
    hairs: [
      "M21 74 L13 63",
      "M21 74 L31 68",
      "M54 42 L47 30",
      "M54 42 L65 37",
      "M83 14 L77 5",
    ],
  },
];

export function FrostCorner({ index }: { index: number }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pattern = FROST_PATTERNS[index % FROST_PATTERNS.length];
  const side = index % 2 ? "right" : "left";

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    svg.querySelectorAll("path").forEach((p) => {
      const len = typeof p.getTotalLength === "function" ? p.getTotalLength() : 100;
      p.style.strokeDasharray = String(len);
      p.style.strokeDashoffset = String(len);
    });
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          svg.classList.add("is-grown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.1 }
    );
    io.observe(svg);
    return () => io.disconnect();
  }, []);

  return (
    <svg
      ref={svgRef}
      className={`frost-corner frost-corner--${side}`}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <path d={pattern.spine} className="frost-spine" style={{ transitionDelay: "0s" }} />
      {pattern.twigs.map((d, i) => (
        <path
          key={d}
          d={d}
          className="frost-twig"
          style={{ transitionDelay: `${0.45 + i * 0.08}s` }}
        />
      ))}
      {pattern.hairs.map((d, i) => (
        <path
          key={d}
          d={d}
          className="frost-hair"
          style={{ transitionDelay: `${0.95 + i * 0.07}s` }}
        />
      ))}
    </svg>
  );
}

const ICICLES_PATH =
  "M40 12 L47 12 L43.5 58 Z M96 12 L101 12 L98.5 36 Z M150 12 L159 12 L154.5 78 Z M214 12 L220 12 L217 44 Z M268 12 L276 12 L272 68 Z M330 12 L335 12 L332.5 30 Z M392 12 L400 12 L396 72 Z M452 12 L458 12 L455 40 Z M510 12 L519 12 L514.5 84 Z M578 12 L584 12 L581 34 Z M640 12 L648 12 L644 62 Z M706 12 L711 12 L708.5 28 Z M764 12 L773 12 L768.5 76 Z M830 12 L836 12 L833 42 Z M890 12 L898 12 L894 66 Z M952 12 L957 12 L954.5 32 Z M1012 12 L1021 12 L1016.5 80 Z M1082 12 L1088 12 L1085 46 Z M1142 12 L1150 12 L1146 60 Z";
const FROST_ARM =
  "M0 0 L0 -140 M0 -46 L30 -74 M0 -46 L-30 -74 M0 -84 L22 -106 M0 -84 L-22 -106 M0 -116 L14 -130 M0 -116 L-14 -130";

export function WinterScene({
  kind,
}: {
  kind: "peaks" | "floes" | "icicles" | "frostStar";
}) {
  const viewBoxes = {
    peaks: "0 0 1200 260",
    floes: "0 0 1200 220",
    icicles: "0 0 1200 90",
    frostStar: "0 0 300 300",
  };

  return (
    <svg
      className={`scene scene-${kind}`}
      viewBox={viewBoxes[kind]}
      preserveAspectRatio={kind === "frostStar" ? "xMidYMid meet" : "none"}
      aria-hidden="true"
      focusable="false"
    >
      {kind === "peaks" && (
        <>
          <path
            className="sc-far"
            d="M0 260 L0 150 L120 60 L210 128 L300 42 L430 150 L520 96 L640 180 L760 70 L880 160 L990 88 L1110 170 L1200 120 L1200 260 Z"
          />
          <path className="sc-snow" d="M300 42 L262 80 L282 86 L300 76 L320 90 L342 80 Z" />
          <path className="sc-snow" d="M760 70 L726 104 L746 110 L762 100 L780 112 L800 102 Z" />
          <path className="sc-snow" d="M120 60 L90 94 L108 98 L122 90 L138 100 L156 92 Z" />
          <path
            className="sc-near"
            d="M0 260 L0 204 L150 140 L290 212 L420 158 L560 226 L700 166 L850 230 L1000 172 L1140 228 L1200 196 L1200 260 Z"
          />
        </>
      )}
      {kind === "floes" && (
        <>
          <path
            className="sc-far"
            d="M0 220 L0 176 L180 160 L300 182 L470 158 L640 184 L820 162 L1000 186 L1200 164 L1200 220 Z"
          />
          <path className="sc-near" d="M60 206 L188 186 L268 206 L210 222 L92 220 Z" />
          <path className="sc-near" d="M330 198 L470 176 L556 200 L470 216 L352 212 Z" />
          <path className="sc-near" d="M620 204 L742 182 L830 204 L748 220 L634 218 Z" />
          <path className="sc-near" d="M880 196 L1012 174 L1108 198 L1016 216 L896 212 Z" />
          <path
            className="sc-crack"
            d="M188 186 L230 170 M470 176 L512 160 M742 182 L788 166 M1012 174 L1054 158"
          />
        </>
      )}
      {kind === "icicles" && (
        <>
          <path className="sc-near" d="M0 0 L1200 0 L1200 14 L0 14 Z" />
          <path className="sc-near" d={ICICLES_PATH} />
        </>
      )}
      {kind === "frostStar" && (
        <g className="sc-star" transform="translate(150 150)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <g key={deg} className="sc-arm" transform={deg ? `rotate(${deg})` : undefined}>
              <path d={FROST_ARM} />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

/* 8. Interactive 3D Rotating Faceted Aurora Ice Crystal (About Section Right Visual) */
export function AboutCrystalCanvas() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Double-ring faceted bipyramid crystal geometry
    const vertices: [number, number, number][] = [
      [0, 1.55, 0], // top apex 0
      [0, -1.55, 0], // bottom apex 1
    ];
    const sides = 6;
    for (let i = 0; i < sides; i++) {
      const a = (i / sides) * Math.PI * 2;
      vertices.push([Math.cos(a) * 0.92, 0.42, Math.sin(a) * 0.92]); // upper crown 2..7
    }
    for (let i = 0; i < sides; i++) {
      const a = ((i + 0.5) / sides) * Math.PI * 2;
      vertices.push([Math.cos(a) * 0.92, -0.42, Math.sin(a) * 0.92]); // lower crown 8..13
    }

    const faces: [number, number, number, string][] = [];
    const palette = [
      "61,255,162",
      "46,242,224",
      "155,123,255",
      "255,79,216",
      "139,163,197",
      "46,242,224",
    ];
    for (let i = 0; i < sides; i++) {
      const next = (i + 1) % sides;
      // Top pyramid
      faces.push([0, 2 + i, 2 + next, palette[i % palette.length]]);
      // Middle belt triangles
      faces.push([2 + i, 8 + i, 2 + next, palette[(i + 1) % palette.length]]);
      faces.push([2 + next, 8 + i, 8 + next, palette[(i + 2) % palette.length]]);
      // Bottom pyramid
      faces.push([1, 8 + next, 8 + i, palette[(i + 3) % palette.length]]);
    }

    let width = 1;
    let height = 1;
    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(240, rect.width);
      height = Math.max(240, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    let rotY = 0.4;
    let rotX = -0.22;
    let targetVX = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        rotY += dx * 0.012;
        rotX = Math.max(-1.1, Math.min(1.1, rotX + dy * 0.01));
        lastX = e.clientX;
        lastY = e.clientY;
      } else {
        const rect = wrap.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        targetVX = nx * 0.02;
      }
    };
    const onUp = () => {
      dragging = false;
    };

    wrap.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);

    const motes = Array.from({ length: 24 }, (_, i) => ({
      angle: (i / 24) * Math.PI * 2,
      rad: 0.95 + (i % 5) * 0.16,
      yOff: ((i % 7) - 3) * 0.25,
      speed: 0.35 + (i % 4) * 0.14,
      size: 1.8 + (i % 3) * 1.1,
    }));

    let rafId = 0;
    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (document.hidden) return;

      if (!dragging) {
        rotY += 0.007 + targetVX;
      }
      const bob = Math.sin(now * 0.0018) * 10;

      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2 + bob;
      const scale = Math.min(width, height) * 0.26;

      // Ambient aurora core glow
      const glow = ctx.createRadialGradient(cx, cy, scale * 0.1, cx, cy, scale * 1.55);
      glow.addColorStop(0, "rgba(46, 242, 224, 0.32)");
      glow.addColorStop(0.45, "rgba(155, 123, 255, 0.16)");
      glow.addColorStop(1, "rgba(2, 18, 47, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.55, 0, Math.PI * 2);
      ctx.fill();

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const project = ([x, y, z]: [number, number, number]) => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const persp = 4 / (4 - z2 * 0.55);
        return {
          px: cx + x1 * scale * persp,
          py: cy - y2 * scale * persp,
          z: z2,
          x3: x1,
          y3: y2,
        };
      };

      const pts = vertices.map(project);

      // Sort faces painter's algorithm
      const sorted = faces
        .map(([a, b, c, rgb]) => {
          const pa = pts[a];
          const pb = pts[b];
          const pc = pts[c];
          // Normal lighting
          const ux = pb.x3 - pa.x3;
          const uy = pb.y3 - pa.y3;
          const uz = pb.z - pa.z;
          const vx = pc.x3 - pa.x3;
          const vy = pc.y3 - pa.y3;
          const vz = pc.z - pa.z;
          const nx = uy * vz - uz * vy;
          const ny = uz * vx - ux * vz;
          const nz = ux * vy - uy * vx;
          const nLen = Math.hypot(nx, ny, nz) || 1;
          const light = Math.max(0.15, (nx * -0.35 + ny * 0.55 + nz * 0.75) / nLen);
          return {
            pa,
            pb,
            pc,
            rgb,
            depth: (pa.z + pb.z + pc.z) / 3,
            light,
          };
        })
        .sort((f1, f2) => f1.depth - f2.depth);

      for (const f of sorted) {
        ctx.beginPath();
        ctx.moveTo(f.pa.px, f.pa.py);
        ctx.lineTo(f.pb.px, f.pb.py);
        ctx.lineTo(f.pc.px, f.pc.py);
        ctx.closePath();

        const alpha = 0.16 + f.light * 0.44;
        ctx.fillStyle = `rgba(${f.rgb}, ${alpha.toFixed(3)})`;
        ctx.fill();

        ctx.strokeStyle = `rgba(234, 242, 250, ${(0.25 + f.light * 0.55).toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // Orbiting frost motes
      for (const m of motes) {
        const a = m.angle + now * 0.0007 * m.speed;
        const p = project([
          Math.cos(a) * m.rad * 1.25,
          m.yOff + Math.sin(now * 0.002 + m.angle) * 0.14,
          Math.sin(a) * m.rad * 1.25,
        ]);
        ctx.fillStyle = "rgba(220, 245, 255, 0.8)";
        ctx.beginPath();
        ctx.arc(p.px, p.py, m.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      wrap.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      id="aboutCrystal"
      className="about-crystal-wrap cursor-grab active:cursor-grabbing"
      title="Drag to spin the Aurora Ice Crystal"
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
    </div>
  );
}
