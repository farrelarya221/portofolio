"use client";

import React from "react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectPreviewProps {
  project: ProjectItem;
}

export function ProjectPreview({ project }: ProjectPreviewProps) {
  if (project.imagePath) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-theme bg-theme-elevated">
        <img
          src={project.imagePath}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#0B0D11] text-white transition-transform duration-500 ease-out group-hover:scale-[1.01]">
      {project.previewKey === "atscraft" && <AtsCraftMockup />}
      {project.previewKey === "minijogja" && <MiniJogjaMockup />}
      {project.previewKey === "terrapulse" && <TerraPulseMockup />}
      {project.previewKey === "pulsemarket" && <PulseMarketMockup />}
      {project.previewKey === "skripsiflow" && <SkripsiFlowMockup />}
      {project.previewKey === "lamarflow" && <LamarFlowMockup />}
      {project.previewKey === "trashquest" && <TrashQuestMockup />}
      {project.previewKey === "rizkymotor" && <RizkyMotorMockup />}
      {project.previewKey === "simrs" && <SimrsMockup />}
    </div>
  );
}

function AtsCraftMockup() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0B1324] via-[#0E172A] to-[#111C33] p-3.5">
      <div className="flex items-center justify-between">
        <span className="rounded border border-emerald-400/30 bg-emerald-400/15 px-2 py-0.5 font-mono text-[9px] font-bold text-[#3DFFA2]">
          ATS SCORE 98%
        </span>
        <span className="font-mono text-[9px] text-sky-300">PDF · READY</span>
      </div>

      <div className="my-2 grid flex-1 grid-cols-12 gap-2.5">
        {/* Form Editor */}
        <div className="col-span-5 flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.04] p-2">
          <div className="font-mono text-[8px] text-zinc-400">SECTIONS</div>
          <div className="space-y-1">
            {["Summary ✓", "Experience ✓", "Education ✓", "Skills ✓"].map(
              (s) => (
                <div
                  key={s}
                  className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[8px] text-emerald-300"
                >
                  {s}
                </div>
              )
            )}
          </div>
        </div>

        {/* Live CV Sheet Preview */}
        <div className="col-span-7 flex flex-col justify-between rounded-lg border border-sky-300/30 bg-white/95 p-2.5 text-[#02122F] shadow-lg">
          <div className="border-b border-slate-300 pb-1 text-center">
            <div className="mx-auto h-2 w-3/4 rounded bg-[#02122F]" />
            <div className="mx-auto mt-1 h-1 w-1/2 rounded bg-slate-400" />
          </div>
          <div className="space-y-1.5 py-1">
            <div className="h-1.5 w-1/3 rounded bg-sky-700" />
            <div className="h-1 w-full rounded bg-slate-300" />
            <div className="h-1 w-5/6 rounded bg-slate-300" />
            <div className="mt-1 h-1.5 w-2/5 rounded bg-sky-700" />
            <div className="h-1 w-full rounded bg-slate-300" />
          </div>
          <div className="text-right font-mono text-[7px] font-bold text-emerald-700">
            ATS-PARSEABLE ✓
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniJogjaMockup() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#121738] via-[#0B162C] to-[#1A1438] p-3.5">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,79,216,0.22),transparent_62%)]" />

      <svg viewBox="0 0 280 165" className="h-full w-full" fill="none">
        {/* Isometric 3D Mini Jogja Platform */}
        <polygon
          points="140,148 36,104 140,64 244,104"
          fill="#162A4A"
          stroke="#2EF2E0"
          strokeWidth="1.6"
        />
        <polygon points="36,104 140,148 140,158 36,114" fill="#0B1930" />
        <polygon points="244,104 140,148 140,158 244,114" fill="#081223" />

        {/* Merapi Silhouette in background */}
        <polygon
          points="106,76 140,26 174,76"
          fill="rgba(155,123,255,0.28)"
          stroke="#9B7BFF"
          strokeWidth="1.2"
        />
        <path
          d="M140 26 Q146 16 154 14"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Stylized Tugu Jogja Monument in 3D center */}
        <rect
          x="131"
          y="88"
          width="18"
          height="22"
          rx="1.5"
          fill="#F5ECDD"
          stroke="#02122F"
          strokeWidth="1.5"
        />
        <polygon
          points="127,88 153,88 148,80 132,80"
          fill="#FF4FD8"
          stroke="#02122F"
          strokeWidth="1.3"
        />
        <rect
          x="135"
          y="64"
          width="10"
          height="16"
          fill="#F5ECDD"
          stroke="#02122F"
          strokeWidth="1.3"
        />
        <polygon points="140,45 135,64 145,64" fill="#FFD166" />

        {/* Mini trees & street grid */}
        <line
          x1="88"
          y1="126"
          x2="192"
          y2="84"
          stroke="rgba(46,242,224,0.35)"
          strokeDasharray="3 3"
        />
        <circle cx="92" cy="100" r="6" fill="#3DFFA2" />
        <circle cx="190" cy="106" r="6" fill="#3DFFA2" />
      </svg>

      <div className="absolute top-2.5 left-2.5 rounded-md border border-teal-400/30 bg-black/55 px-2 py-0.5 font-mono text-[9px] text-[#2EF2E0]">
        3D · TUGU &amp; MERAPI
      </div>
      <div className="absolute right-2.5 bottom-2.5 rounded-md border border-pink-400/30 bg-black/55 px-2 py-0.5 font-mono text-[9px] text-[#FF4FD8]">
        YOGYAKARTA
      </div>
    </div>
  );
}

function TerraPulseMockup() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#06111F] via-[#090D16] to-[#0B1624] p-4">
      <div className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full bg-sky-500/20 blur-3xl" />
      <svg
        viewBox="0 0 320 200"
        className="h-full w-full max-w-[300px] transition-transform duration-700 group-hover:scale-105"
        fill="none"
      >
        {/* Orbital ISS ring */}
        <ellipse
          cx="160"
          cy="102"
          rx="108"
          ry="34"
          transform="rotate(-16 160 102)"
          stroke="rgba(56,189,248,0.35)"
          strokeDasharray="4 4"
          strokeWidth="1.2"
        />
        {/* 3D Globe */}
        <circle
          cx="160"
          cy="102"
          r="64"
          fill="url(#globeGrad)"
          stroke="rgba(56,189,248,0.45)"
          strokeWidth="1.2"
        />
        <ellipse
          cx="160"
          cy="102"
          rx="32"
          ry="64"
          stroke="rgba(56,189,248,0.22)"
          strokeWidth="1"
        />
        <ellipse
          cx="160"
          cy="102"
          rx="64"
          ry="24"
          stroke="rgba(56,189,248,0.22)"
          strokeWidth="1"
        />
        <line
          x1="96"
          y1="102"
          x2="224"
          y2="102"
          stroke="rgba(56,189,248,0.18)"
          strokeWidth="1"
        />
        {/* Seismic pulse 1 */}
        <circle cx="176" cy="94" r="14" stroke="#38BDF8" strokeOpacity="0.3" />
        <circle cx="176" cy="94" r="7" stroke="#38BDF8" strokeOpacity="0.65" />
        <circle cx="176" cy="94" r="3" fill="#38BDF8" />
        {/* Seismic pulse 2 */}
        <circle cx="136" cy="116" r="10" stroke="#F97316" strokeOpacity="0.35" />
        <circle cx="136" cy="116" r="3" fill="#F97316" />
        {/* ISS Satellite Node */}
        <circle cx="256" cy="76" r="4" fill="#3ECF8E" />
        <circle cx="256" cy="76" r="9" stroke="#3ECF8E" strokeOpacity="0.35" />
        <defs>
          <radialGradient id="globeGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#0C1B33" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#050B14" />
          </radialGradient>
        </defs>
      </svg>

      {/* HUD chips */}
      <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-md border border-sky-400/25 bg-black/55 px-2 py-1 font-mono text-[10px] text-sky-300 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
        LIVE · USGS / BMKG
      </div>
      <div className="absolute right-3 bottom-3 rounded-md border border-emerald-400/25 bg-black/55 px-2 py-1 font-mono text-[10px] text-emerald-300 backdrop-blur-md">
        ISS 408km · 27.6k km/h
      </div>
    </div>
  );
}

function PulseMarketMockup() {
  const candles = [
    { x: 24, open: 108, close: 92, high: 84, low: 118, up: true },
    { x: 46, open: 92, close: 100, high: 86, low: 108, up: false },
    { x: 68, open: 100, close: 78, high: 70, low: 106, up: true },
    { x: 90, open: 78, close: 84, high: 72, low: 92, up: false },
    { x: 112, open: 84, close: 62, high: 55, low: 90, up: true },
    { x: 134, open: 62, close: 68, high: 58, low: 76, up: false },
    { x: 156, open: 68, close: 48, high: 40, low: 74, up: true },
    { x: 178, open: 48, close: 54, high: 42, low: 64, up: false },
    { x: 200, open: 54, close: 38, high: 30, low: 58, up: true },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0A0E14] via-[#0C1017] to-[#0A1412] p-3.5">
      {/* Terminal Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-semibold text-white">
            BTC/USDT
          </span>
          <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] text-[#3ECF8E]">
            +4.28%
          </span>
        </div>
        <span className="font-mono text-[10px] text-zinc-400">
          WS · BINANCE LIVE
        </span>
      </div>

      {/* Chart + Orderbook */}
      <div className="mt-2 grid flex-1 grid-cols-12 gap-2.5">
        <div className="col-span-8 flex items-center rounded-lg border border-white/[0.06] bg-black/35 p-2">
          <svg viewBox="0 0 224 135" className="h-full w-full" fill="none">
            <line
              x1="0"
              y1="35"
              x2="224"
              y2="35"
              stroke="rgba(255,255,255,0.06)"
            />
            <line
              x1="0"
              y1="70"
              x2="224"
              y2="70"
              stroke="rgba(255,255,255,0.06)"
            />
            <line
              x1="0"
              y1="105"
              x2="224"
              y2="105"
              stroke="rgba(255,255,255,0.06)"
            />
            {candles.map((c) => {
              const color = c.up ? "#3ECF8E" : "#F43F5E";
              const top = Math.min(c.open, c.close);
              const height = Math.max(8, Math.abs(c.close - c.open));
              return (
                <g key={c.x}>
                  <line
                    x1={c.x}
                    y1={c.high}
                    x2={c.x}
                    y2={c.low}
                    stroke={color}
                    strokeWidth="1.5"
                  />
                  <rect
                    x={c.x - 5}
                    y={top}
                    width="10"
                    height={height}
                    rx="1.5"
                    fill={color}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Mini Order Book */}
        <div className="col-span-4 flex flex-col justify-between rounded-lg border border-white/[0.06] bg-black/35 p-2 font-mono text-[9px]">
          <div className="space-y-1">
            {[72, 54, 88].map((w, i) => (
              <div
                key={`ask-${i}`}
                className="relative flex justify-between overflow-hidden rounded px-1 py-0.5 text-rose-400"
              >
                <span
                  className="absolute inset-y-0 right-0 bg-rose-500/15"
                  style={{ width: `${w}%` }}
                />
                <span className="relative">94.8{i}k</span>
              </div>
            ))}
          </div>
          <div className="my-1 border-y border-white/10 py-0.5 text-center text-[10px] font-semibold text-[#3ECF8E]">
            PnL +$1,240
          </div>
          <div className="space-y-1">
            {[64, 82, 46].map((w, i) => (
              <div
                key={`bid-${i}`}
                className="relative flex justify-between overflow-hidden rounded px-1 py-0.5 text-[#3ECF8E]"
              >
                <span
                  className="absolute inset-y-0 right-0 bg-emerald-500/15"
                  style={{ width: `${w}%` }}
                />
                <span className="relative">94.5{i}k</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SkripsiFlowMockup() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0F101A] via-[#0C0E14] to-[#111827] p-4">
      <div className="flex items-center justify-between">
        <span className="rounded-md border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] text-sky-300">
          3-in-1 Academic Suite
        </span>
        <span className="font-mono text-[10px] text-emerald-300">
          Margin 4-4-3-3 ✓
        </span>
      </div>

      <div className="mt-3 grid flex-1 grid-cols-3 gap-2.5">
        {/* Docx Formatter */}
        <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
          <div className="font-mono text-[9px] text-sky-300">.DOCX</div>
          <div className="space-y-1.5">
            <div className="h-1.5 w-4/5 rounded bg-white/30" />
            <div className="h-1.5 w-full rounded bg-white/15" />
            <div className="h-1.5 w-3/4 rounded bg-white/15" />
            <div className="h-1.5 w-5/6 rounded bg-sky-400/40" />
          </div>
          <div className="font-mono text-[9px] text-zinc-400">9 Rules OK</div>
        </div>

        {/* Slides Generator */}
        <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
          <div className="font-mono text-[9px] text-indigo-300">.PPTX</div>
          <div className="rounded border border-indigo-400/25 bg-indigo-500/15 p-2">
            <div className="h-1.5 w-2/3 rounded bg-indigo-200/70" />
            <div className="mt-1.5 grid grid-cols-2 gap-1">
              <div className="h-5 rounded bg-white/10" />
              <div className="h-5 rounded bg-white/10" />
            </div>
          </div>
          <div className="font-mono text-[9px] text-zinc-400">20 Themes</div>
        </div>

        {/* Defense Simulator */}
        <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
          <div className="flex items-center justify-between font-mono text-[9px] text-emerald-300">
            <span>SIDANG</span>
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse" />
          </div>
          <div className="flex flex-1 items-center justify-center my-1 rounded bg-black/40 border border-white/5">
            <div className="h-6 w-6 rounded-full border border-emerald-400/50 bg-emerald-400/15" />
          </div>
          <div className="font-mono text-[9px] text-zinc-400">Cam Ready</div>
        </div>
      </div>
    </div>
  );
}

function LamarFlowMockup() {
  const columns = [
    { name: "Applied", count: 12, color: "bg-sky-400", cards: 3 },
    { name: "Interview", count: 4, color: "bg-amber-400", cards: 2 },
    { name: "Offer", count: 2, color: "bg-[#3ECF8E]", cards: 2 },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0B0F17] via-[#0B0D12] to-[#0E131D] p-3.5">
      {/* Command Bar */}
      <div className="flex items-center justify-between rounded-lg border border-white/10 bg-black/45 px-2.5 py-1.5">
        <span className="font-mono text-[10px] text-zinc-400">
          Search applications, companies...
        </span>
        <kbd className="rounded border border-white/15 bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-sky-300">
          Ctrl+K
        </kbd>
      </div>

      {/* Kanban Columns */}
      <div className="mt-2.5 grid flex-1 grid-cols-3 gap-2">
        {columns.map((col) => (
          <div
            key={col.name}
            className="flex flex-col gap-1.5 rounded-lg border border-white/[0.06] bg-white/[0.03] p-2"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1 font-mono text-[9px] text-zinc-300">
                <span className={`h-1.5 w-1.5 rounded-full ${col.color}`} />
                {col.name}
              </span>
              <span className="font-mono text-[9px] text-zinc-500">
                {col.count}
              </span>
            </div>
            {Array.from({ length: col.cards }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-md border border-white/[0.07] bg-white/[0.05] p-1.5"
              >
                <div className="h-1.5 w-3/4 rounded bg-white/35" />
                <div className="mt-1 h-1 w-1/2 rounded bg-white/15" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function TrashQuestMockup() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#071812] via-[#0B1211] to-[#0D1B16] p-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(62,207,142,0.18),transparent_65%)]" />

      {/* Phone Mockup */}
      <div className="relative flex h-full max-h-[168px] w-[112px] flex-col justify-between rounded-[20px] border-2 border-white/20 bg-[#0A110E] p-2.5 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
        <div className="mx-auto h-1 w-8 rounded-full bg-white/20" />
        <div className="my-1.5 rounded-xl border border-emerald-400/25 bg-emerald-500/15 p-2 text-center">
          <div className="font-mono text-[8px] text-emerald-300">ECO XP</div>
          <div className="font-display text-sm font-bold text-white">
            2,450
          </div>
          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-black/40">
            <div className="h-full w-4/5 rounded-full bg-[#3ECF8E]" />
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex items-center justify-between rounded-md bg-white/[0.06] px-1.5 py-1 font-mono text-[8px] text-zinc-200">
            <span>Sort Plastic</span>
            <span className="text-[#3ECF8E]">+50</span>
          </div>
          <div className="flex items-center justify-between rounded-md bg-white/[0.06] px-1.5 py-1 font-mono text-[8px] text-zinc-200">
            <span>Drop Point</span>
            <span className="text-sky-300">Active</span>
          </div>
        </div>
      </div>

      {/* Floating Flutter badge */}
      <div className="absolute top-3 left-3 rounded-md border border-emerald-400/25 bg-black/50 px-2 py-1 font-mono text-[10px] text-[#3ECF8E] backdrop-blur-md">
        Flutter · Gamified
      </div>
    </div>
  );
}

function RizkyMotorMockup() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#14110D] via-[#0E0E10] to-[#16120E] p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-semibold text-amber-300">
          WORKSHOP OPS · MONITOR
        </span>
        <span className="rounded bg-amber-400/15 px-1.5 py-0.5 font-mono text-[9px] text-amber-300">
          14 Active Bays
        </span>
      </div>

      <div className="my-2.5 grid grid-cols-3 gap-2">
        {[
          { label: "Servis Hari Ini", val: "28", accent: "text-white" },
          { label: "Suku Cadang", val: "94%", accent: "text-[#3ECF8E]" },
          { label: "Antrean", val: "05", accent: "text-amber-300" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-white/[0.07] bg-white/[0.04] p-2"
          >
            <div className="font-mono text-[8px] text-zinc-400">
              {stat.label}
            </div>
            <div className={`mt-1 font-display text-sm font-bold ${stat.accent}`}>
              {stat.val}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between rounded-md border border-white/[0.06] bg-black/40 px-2.5 py-1.5 font-mono text-[9px]">
          <span className="text-zinc-200">#SRV-204 · Tune-Up &amp; Oli</span>
          <span className="text-[#3ECF8E]">Selesai</span>
        </div>
        <div className="flex items-center justify-between rounded-md border border-white/[0.06] bg-black/40 px-2.5 py-1.5 font-mono text-[9px]">
          <span className="text-zinc-200">#SRV-205 · Ganti Kampas Rem</span>
          <span className="text-amber-300">Proses</span>
        </div>
      </div>
    </div>
  );
}

function SimrsMockup() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0A131C] via-[#0B0F16] to-[#0D1720] p-4">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold text-sky-300">
          <span className="h-2 w-2 rounded-sm bg-sky-400" />
          SIMRS · CLINICAL SUITE
        </span>
        <span className="font-mono text-[9px] text-zinc-400">
          EMR &amp; Ward Mgmt
        </span>
      </div>

      <div className="my-2.5 grid grid-cols-12 gap-2 flex-1">
        <div className="col-span-5 flex flex-col justify-between rounded-lg border border-white/[0.07] bg-white/[0.04] p-2.5">
          <div className="font-mono text-[9px] text-zinc-400">RAWAT INAP</div>
          <div className="font-display text-lg font-bold text-white">86%</div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[86%] rounded-full bg-sky-400" />
          </div>
        </div>
        <div className="col-span-7 flex flex-col justify-between rounded-lg border border-white/[0.07] bg-white/[0.04] p-2.5">
          <div className="font-mono text-[9px] text-zinc-400">
            MODUL TERINTEGRASI
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["IGD", "Rekam Medis", "Farmasi", "Billing"].map((mod) => (
              <span
                key={mod}
                className="rounded border border-sky-400/25 bg-sky-400/10 px-1.5 py-0.5 font-mono text-[9px] text-sky-200"
              >
                {mod}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[9px] text-zinc-400">
        <span>Team Collaborative Architecture</span>
        <span className="text-[#3ECF8E]">● DB Synced</span>
      </div>
    </div>
  );
}
