"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Compass, GraduationCap, Sparkles } from "lucide-react";
import { JOURNEY_STOPS, PROFILE } from "@/data/portfolio";
import { smoothScrollTo } from "./SmoothScroll";
import { GiantWord, SectMotif, WinterScene } from "./WinterAtmosphere";

// Quadratic Bezier curve from Gemolong, Sragen (505, 162) -> past Solo/Merapi/Klaten (422, 376) -> Sleman, Yogyakarta (256, 548)
const P0 = { x: 505, y: 162 };
const P1 = { x: 426, y: 382 };
const P2 = { x: 256, y: 548 };

function evalQuadBezier(t: number) {
  const u = 1 - t;
  const x = u * u * P0.x + 2 * u * t * P1.x + t * t * P2.x;
  const y = u * u * P0.y + 2 * u * t * P1.y + t * t * P2.y;
  const dx = 2 * u * (P1.x - P0.x) + 2 * t * (P2.x - P1.x);
  const dy = 2 * u * (P1.y - P0.y) + 2 * t * (P2.y - P1.y);
  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
  return { x, y, angleDeg };
}

const ROUTE_PATH = `M ${P0.x} ${P0.y} Q ${P1.x} ${P1.y} ${P2.x} ${P2.y}`;

// Central Java & DIY stylized landmass polygon (north highlands down to Southern Indian Ocean Parangtritis/Gunungkidul coast)
const JAVA_DIY_LAND =
  "M -60 -40 L 740 -40 L 740 675 L 675 688 L 610 698 L 548 712 L 492 706 L 440 715 L 385 696 L 330 682 L 285 674 L 238 666 L 195 654 L 142 642 L 82 630 L 20 622 L -60 615 Z";

// DIY border contour inside Central Java
const DIY_BORDER =
  "M 142 642 L 166 565 L 208 492 L 272 412 L 325 470 L 368 518 L 445 556 L 492 706";

// Real regional rivers: Bengawan Solo (Sragen/Solo) & Kali Opak / Kali Progo (Sleman/Jogja)
const RIVERS = [
  "M 390 245 Q 455 225 508 192 Q 565 155 660 128", // Bengawan Solo near Sragen & Gemolong
  "M 272 405 Q 268 485 262 552 Q 254 615 242 666", // Kali Code / Opak past Sleman & Jogja
  "M 205 350 Q 178 468 165 556 Q 155 604 146 642", // Kali Progo
];

// Mountain peaks (Merbabu, Merapi, Lawu, Menoreh, Gunungkidul)
const PEAKS: { x: number; y: number; scale: number; label?: string }[] = [
  { x: 268, y: 318, scale: 1.35, label: "G. Merbabu" },
  { x: 278, y: 386, scale: 1.65, label: "G. Merapi" },
  { x: 604, y: 298, scale: 1.45, label: "G. Lawu" },
  { x: 132, y: 525, scale: 1.05, label: "Menoreh" },
  { x: 420, y: 618, scale: 0.95 },
  { x: 462, y: 636, scale: 0.9 },
];

const TOWNS = [
  { name: "Waduk Kedung Ombo", x: 454, y: 108 },
  { name: "Sragen", x: 582, y: 196 },
  { name: "Surakarta (Solo)", x: 486, y: 278 },
  { name: "Boyolali", x: 356, y: 296 },
  { name: "Klaten", x: 374, y: 452 },
  { name: "Magelang", x: 184, y: 356 },
  { name: "Kota Yogyakarta", x: 244, y: 584 },
  { name: "Bantul", x: 232, y: 632 },
];

const CLOUDS = [
  { x: 335, y: 240, z: 68, s: 0.95, delay: "0s" },
  { x: 185, y: 445, z: 76, s: 0.85, delay: "-4s" },
  { x: 525, y: 390, z: 64, s: 1.05, delay: "-8s" },
];

function PaperPlaneSvg({ shadow = false }: { shadow?: boolean }) {
  return (
    <svg viewBox="0 0 48 40" aria-hidden="true" focusable="false">
      <path
        className={shadow ? "jr-plane-shade" : "jr-plane-wing"}
        d="M2 20 L46 4 L30 36 L22 25 Z"
      />
      {!shadow && (
        <path className="jr-plane-fold" d="M46 4 L22 25 L20 34 L26 28" />
      )}
    </svg>
  );
}

export function EducationJourneySection() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth <= 960);
    checkViewport();

    const onScroll = () => {
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const navH = 80;
      const scrollable = Math.max(1, rect.height - (window.innerHeight - navH));
      const raw = (navH - rect.top) / scrollable;
      setProgress(Math.min(1, Math.max(0, raw)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => {
      checkViewport();
      onScroll();
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Determine active chapter: 0 = Intro Overview, 1 = SMAN 1 Gemolong, 2 = UPNVY Sleman, 3 = Campus Orgs
  const activeStage =
    progress < 0.14 ? 0 : progress < 0.46 ? 1 : progress < 0.77 ? 2 : 3;

  // Smooth flight progress t (0 at Gemolong -> 1 at Sleman Yogyakarta)
  const flightT = useMemo(() => {
    if (progress <= 0.34) return 0;
    if (progress >= 0.68) return 1;
    const norm = (progress - 0.34) / (0.68 - 0.34);
    // Ease in-out cubic
    return norm < 0.5
      ? 4 * norm * norm * norm
      : 1 - Math.pow(-2 * norm + 2, 3) / 2;
  }, [progress]);

  const plane = useMemo(() => evalQuadBezier(flightT), [flightT]);
  const kmFlown = Math.round(flightT * 82);

  // 3D Camera choreography tracking from Overview -> Gemolong -> Sleman/Yogyakarta
  const camera = useMemo(() => {
    const baseScale = isMobile ? 0.56 : 0.88;
    if (progress < 0.14) {
      // Wide overview of Gemolong -> Merapi -> Yogyakarta -> Samudra Hindia
      const p = progress / 0.14;
      return {
        focusX: 385 + (505 - 385) * p * 0.4,
        focusY: 400 + (162 - 400) * p * 0.4,
        pitch: 24 + 10 * p,
        roll: -3 * p,
        scale: baseScale * (0.76 + 0.22 * p),
      };
    }
    if (progress < 0.34) {
      // Focused in 3D on Gemolong, Sragen
      return {
        focusX: 485,
        focusY: 190,
        pitch: 35,
        roll: -6,
        scale: baseScale * 1.06,
      };
    }
    if (progress < 0.68) {
      // Flying with the paper plane past Surakarta, Merapi & Klaten to Sleman, Yogyakarta
      return {
        focusX: 485 + (270 - 485) * flightT,
        focusY: 190 + (540 - 190) * flightT,
        pitch: 35,
        roll: -6 + 11 * flightT,
        scale: baseScale * (1.06 - Math.sin(flightT * Math.PI) * 0.14),
      };
    }
    // Landed in Kab. Sleman, Yogyakarta (UPNVY & Campus life)
    const orbit = Math.min(1, (progress - 0.68) / 0.32);
    return {
      focusX: 270 - 10 * orbit,
      focusY: 540 + 14 * orbit,
      pitch: 35 - 4 * orbit,
      roll: 5 - 8 * orbit,
      scale: baseScale * (1.08 - 0.05 * orbit),
    };
  }, [progress, flightT, isMobile]);

  const jumpToChapter = (chapterIndex: number) => {
    const el = runwayRef.current;
    if (!el) return;
    const targets = [0.04, 0.25, 0.69, 0.9];
    const navH = 80;
    const scrollable = Math.max(1, el.offsetHeight - (window.innerHeight - navH));
    const top = el.offsetTop - navH + scrollable * targets[chapterIndex];
    smoothScrollTo(top);
  };

  const activeStop =
    activeStage === 0 ? null : JOURNEY_STOPS[activeStage - 1];

  return (
    <section
      id="education"
      className="education"
      aria-labelledby="education-title"
    >
      <WinterScene kind="peaks" />
      <SectMotif />
      <GiantWord text="THE JOURNEY" reverse />

      <div className="container">
        <div className="section-header">
          <h2 className="section-title" id="education-title">
            Educational Journey
          </h2>
        </div>
      </div>

      {/* Scroll-Driven 3D Gemolong -> Yogyakarta Runway */}
      <div ref={runwayRef} className="ej-runway">
        <div className="ej-sticky">
          {/* Left Story Shelf */}
          <div className="ej-shelf">
            <div className="ej-topbar">
              <p className="ej-km-badge" aria-live="polite">
                <span className="ej-km-num">{kmFlown}</span>
                <span>km · Gemolong → Jogja</span>
              </p>

              <div
                className="ej-chapters"
                role="tablist"
                aria-label="Tahap perjalanan pendidikan"
              >
                {["Overview", "01 Gemolong", "02 UPNVY", "03 Kampus"].map(
                  (lbl, idx) => (
                    <button
                      key={lbl}
                      type="button"
                      role="tab"
                      aria-selected={activeStage === idx}
                      onClick={() => jumpToChapter(idx)}
                      className={`ej-chap-btn${
                        activeStage === idx ? " is-active" : ""
                      }`}
                    >
                      {lbl}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Active Chapter Narrative */}
            <div className="ej-card-area">
              {activeStage === 0 ? (
                <div className="ej-card-content">
                  <div className="ej-card-head">
                    <div
                      className="ej-emblem"
                      style={{ "--c": "var(--au-violet)" } as React.CSSProperties}
                    >
                      <Compass className="h-7 w-7 text-[#02122F]" />
                    </div>
                    <div className="ej-card-head-text">
                      <p className="jr-where">Jawa Tengah → D.I. Yogyakarta</p>
                      <h3 className="jr-intro-big ej-intro-title">
                        Dari Gemolong ke Yogyakarta
                      </h3>
                    </div>
                  </div>
                  <p className="jr-desc">
                    Scroll ke bawah untuk mengikuti perjalanan pendidikan{" "}
                    <strong>{PROFILE.shortName}</strong> sejauh{" "}
                    <strong>82 km</strong> — berangkat dari kota asal{" "}
                    <strong>Gemolong (Kab. Sragen)</strong> melintasi Surakarta
                    dan lereng Gunung Merapi menuju{" "}
                    <strong>UPN &ldquo;Veteran&rdquo; Yogyakarta</strong> di
                    Kabupaten Sleman.
                  </p>
                  <ul className="jr-facts">
                    <li style={{ "--c": "var(--au-pink)" } as React.CSSProperties}>
                      SMA Negeri 1 Gemolong (2021–2024)
                    </li>
                    <li style={{ "--c": "var(--au-teal)" } as React.CSSProperties}>
                      S1 Sistem Informasi UPNVY · GPA 3.57
                    </li>
                  </ul>
                </div>
              ) : (
                activeStop && (
                  <div
                    key={activeStop.id}
                    className="ej-card-content"
                    style={{ "--c": activeStop.tint } as React.CSSProperties}
                  >
                    <div className="ej-card-head">
                      <div className="ej-emblem">
                        {activeStage === 2 ? (
                          <img
                            src={PROFILE.avatar}
                            alt={PROFILE.fullName}
                            className="h-full w-full object-cover object-[50%_22%]"
                          />
                        ) : activeStage === 1 ? (
                          <GraduationCap className="h-7 w-7 text-[#02122F]" />
                        ) : (
                          <Sparkles className="h-7 w-7 text-[#02122F]" />
                        )}
                      </div>

                      <div className="ej-card-head-text">
                        <p className="jr-where">{activeStop.where}</p>
                        <p className="jr-years">
                          <time>{activeStop.period}</time>
                        </p>
                        <h3 className="jr-school">{activeStop.school}</h3>
                        <p className="jr-detail">{activeStop.detail}</p>
                      </div>
                    </div>

                    <p className="jr-desc">{activeStop.description}</p>

                    <ul className="jr-facts" aria-label="Sorotan singkat">
                      {activeStop.facts.map((fact) => (
                        <li key={fact}>{fact}</li>
                      ))}
                    </ul>
                  </div>
                )
              )}
            </div>

            <div className="ej-footer-bar">
              <a href="#projects" className="ej-skip-btn">
                <span>Lanjut ke Proyek</span>
                <ChevronDown className="h-4 w-4" />
              </a>
              <span className="ej-scroll-hint font-mono text-xs opacity-70">
                Scroll untuk menerbangkan pesawat ✈
              </span>
            </div>
          </div>

          {/* Right 3D Tilted Map Stage */}
          <div className="ej-viewport" aria-hidden="true">
            <div
              className="ej-world"
              style={{
                transform: `translate(-50%, -50%) rotateX(${camera.pitch.toFixed(
                  2
                )}deg) rotateZ(${camera.roll.toFixed(
                  2
                )}deg) scale(${camera.scale.toFixed(3)}) translate3d(${(
                  340 - camera.focusX
                ).toFixed(1)}px, ${(430 - camera.focusY).toFixed(1)}px, 0px)`,
              }}
            >
              {/* Base Cartographic SVG Atlas */}
              <svg
                className="jr-atlas"
                viewBox="0 0 680 860"
                preserveAspectRatio="none"
                focusable="false"
              >
                <defs>
                  <pattern
                    id="ej-grid"
                    width="85"
                    height="85"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 85 0 V 85 M 0 85 H 85"
                      className="jr-graticule"
                    />
                  </pattern>
                  <pattern
                    id="ej-snow"
                    width="16"
                    height="16"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="3" cy="4" r="0.9" className="jr-snowdot" />
                    <circle cx="11" cy="11" r="0.7" className="jr-snowdot" />
                  </pattern>
                  <g id="ej-peak">
                    <path d="M-12 0 L0 -20 L12 0 Z" className="jr-peak-rock" />
                    <path
                      d="M-5 -11.5 L0 -20 L5 -11.5 L2.4 -13.2 L0 -10.8 L-2.4 -13.2 Z"
                      className="jr-peak-snow"
                    />
                  </g>
                </defs>

                {/* Southern Sea (Samudra Hindia) + Graticule */}
                <rect
                  className="jr-sea"
                  x="-340"
                  y="-340"
                  width="1360"
                  height="1540"
                />
                <rect
                  x="-340"
                  y="-340"
                  width="1360"
                  height="1540"
                  fill="url(#ej-grid)"
                />

                {/* Coastal Wave Ripples along Parangtritis / South Coast */}
                <path
                  className="jr-ripple jr-ripple--far"
                  d={JAVA_DIY_LAND}
                />
                <path className="jr-ripple" d={JAVA_DIY_LAND} />

                <text
                  className="jr-sea-name"
                  x="275"
                  y="765"
                  textAnchor="middle"
                >
                  Samudra Hindia · Pantai Selatan DIY
                </text>

                {/* 3D Landmass Extruded Edge + Land + Snow Dots */}
                <path
                  className="jr-land-edge"
                  d={JAVA_DIY_LAND}
                  transform="translate(0 8)"
                />
                <path className="jr-land" d={JAVA_DIY_LAND} />
                <path className="jr-land-snow" d={JAVA_DIY_LAND} />

                {/* Kedung Ombo Reservoir near Gemolong */}
                <path
                  d="M 432 115 Q 452 98 476 112 Q 482 128 460 134 Q 438 132 432 115 Z"
                  fill="#6faee3"
                  opacity="0.75"
                  stroke="#02122F"
                  strokeWidth="1.2"
                />

                {/* Jawa Tengah / D.I. Yogyakarta Dashed Provincial Border */}
                <path
                  d={DIY_BORDER}
                  fill="none"
                  stroke="rgba(2, 18, 47, 0.25)"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                <text
                  x="530"
                  y="92"
                  fill="#3a5577"
                  fontSize="12"
                  fontWeight="800"
                  letterSpacing="0.14em"
                  opacity="0.65"
                >
                  JAWA TENGAH
                </text>
                <text
                  x="318"
                  y="605"
                  fill="#3a5577"
                  fontSize="11"
                  fontWeight="800"
                  letterSpacing="0.12em"
                  opacity="0.7"
                >
                  D.I. YOGYAKARTA
                </text>

                {/* Rivers */}
                {RIVERS.map((d, i) => (
                  <path key={i} className="jr-river" d={d} />
                ))}

                {/* Volcanic Peaks (Merbabu, Merapi, Lawu) */}
                {PEAKS.map((pk, idx) => (
                  <g
                    key={idx}
                    transform={`translate(${pk.x} ${pk.y}) scale(${pk.scale})`}
                  >
                    <use href="#ej-peak" />
                    {pk.label && (
                      <text
                        x="0"
                        y="11"
                        textAnchor="middle"
                        fill="#274060"
                        fontSize="7.5"
                        fontWeight="800"
                      >
                        {pk.label}
                      </text>
                    )}
                  </g>
                ))}

                {/* Surrounding Towns */}
                {TOWNS.map((tw) => (
                  <g key={tw.name} className="jr-town">
                    <circle cx={tw.x} cy={tw.y} r="3" />
                    <text x={tw.x + 6} y={tw.y - 4}>
                      {tw.name}
                    </text>
                  </g>
                ))}

                {/* Dashed Base Route */}
                <path className="jr-route" d={ROUTE_PATH} />

                {/* Active Illuminated Flight Trail */}
                <path
                  d={ROUTE_PATH}
                  fill="none"
                  stroke="#FF4FD8"
                  strokeWidth="5"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={1 - flightT}
                />
              </svg>

              {/* Pin 1: Gemolong, Sragen (Hometown & SMAN 1 Gemolong) */}
              <div
                className="ej-pin"
                style={
                  {
                    left: `${P0.x}px`,
                    top: `${P0.y}px`,
                    "--c": "var(--au-pink)",
                  } as React.CSSProperties
                }
              >
                <span className="ej-pin-ring" />
                <span className="ej-pin-dot" />
                <div
                  className="ej-pin-billboard"
                  style={{
                    transform: `rotateZ(${(-camera.roll).toFixed(
                      1
                    )}deg) rotateX(${(-camera.pitch).toFixed(1)}deg)`,
                  }}
                >
                  <span className="ej-pin-post" />
                  <span className="ej-pin-sign">Gemolong · Sragen</span>
                </div>
              </div>

              {/* Pin 2: Kab. Sleman, Yogyakarta (UPN "Veteran" Yogyakarta) */}
              <div
                className="ej-pin"
                style={
                  {
                    left: `${P2.x}px`,
                    top: `${P2.y}px`,
                    "--c":
                      activeStage === 3 ? "var(--au-green)" : "var(--au-teal)",
                  } as React.CSSProperties
                }
              >
                <span className="ej-pin-ring" />
                <span className="ej-pin-dot" />
                <div
                  className="ej-pin-billboard"
                  style={{
                    transform: `rotateZ(${(-camera.roll).toFixed(
                      1
                    )}deg) rotateX(${(-camera.pitch).toFixed(1)}deg)`,
                  }}
                >
                  <span className="ej-pin-post" />
                  <span className="ej-pin-sign">
                    Sleman · UPN &ldquo;Veteran&rdquo; Jogja
                  </span>
                </div>
              </div>

              {/* Plane Ground Shadow */}
              <div
                className="ej-plane-shadow"
                style={{
                  transform: `translate3d(${(plane.x + 12).toFixed(1)}px, ${(
                    plane.y + 18
                  ).toFixed(1)}px, 2px) rotate(${(plane.angleDeg + 18).toFixed(
                    1
                  )}deg)`,
                }}
              >
                <PaperPlaneSvg shadow />
              </div>

              {/* 3D Elevated Paper Airplane */}
              <div
                className="ej-plane-3d"
                style={{
                  transform: `translate3d(${plane.x.toFixed(
                    1
                  )}px, ${plane.y.toFixed(1)}px, 48px) rotate(${(
                    plane.angleDeg + 18
                  ).toFixed(1)}deg)`,
                }}
              >
                <PaperPlaneSvg />
              </div>

              {/* 3D Elevated Drifting Clouds */}
              {CLOUDS.map((cl, idx) => (
                <div
                  key={idx}
                  className="ej-cloud-3d"
                  style={{
                    left: `${cl.x}px`,
                    top: `${cl.y}px`,
                    transform: `translateZ(${cl.z}px) scale(${cl.s})`,
                    animationDelay: cl.delay,
                  }}
                >
                  <svg viewBox="0 0 120 56" focusable="false">
                    <path d="M14 48 C2 48 2 30 16 30 C16 16 34 12 42 22 C46 6 72 4 78 20 C88 12 104 18 102 32 C116 32 118 48 104 48 Z" />
                  </svg>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
