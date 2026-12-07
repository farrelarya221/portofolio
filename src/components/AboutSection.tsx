"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Atom,
  Blocks,
  Braces,
  Clock,
  Code2,
  Cpu,
  Database,
  Figma,
  Flame,
  Globe,
  Layers,
  Palette,
  Server,
  Smartphone,
  Snowflake,
  Sparkles,
  Terminal,
  Wind,
  Zap,
} from "lucide-react";
import {
  ABOUT_STATS,
  PROFILE,
  TECH_BRICKS,
  type TechBrickItem,
} from "@/data/portfolio";
import {
  AboutCrystalCanvas,
  GiantWord,
  SectMotif,
} from "./WinterAtmosphere";

const EDGE_COLORS = [
  "var(--au-green)",
  "var(--au-teal)",
  "var(--au-pink)",
  "var(--au-violet)",
];

function buildIglooRows<T>(items: T[]): T[][] {
  const rows: T[][] = [];
  let cursor = 0;
  for (let rowSize = 2; cursor < items.length; rowSize += 1) {
    const remaining = items.length - cursor;
    const take = remaining <= rowSize + 1 ? remaining : rowSize;
    rows.push(items.slice(cursor, cursor + take));
    cursor += take;
  }
  return rows;
}

function renderBrickIcon(key: TechBrickItem["iconKey"]) {
  switch (key) {
    case "nextjs":
      return <Globe className="h-5 w-5" />;
    case "react":
      return <Atom className="h-5 w-5" />;
    case "ts":
    case "js":
      return <Braces className="h-5 w-5" />;
    case "tailwind":
      return <Wind className="h-5 w-5" />;
    case "flutter":
    case "dart":
      return <Smartphone className="h-5 w-5" />;
    case "figma":
      return <Figma className="h-5 w-5" />;
    case "supabase":
      return <Zap className="h-5 w-5" />;
    case "nodejs":
      return <Server className="h-5 w-5" />;
    case "laravel":
    case "php":
      return <Blocks className="h-5 w-5" />;
    case "python":
    case "go":
      return <Terminal className="h-5 w-5" />;
    case "postgres":
    case "mysql":
    case "sqlite":
      return <Database className="h-5 w-5" />;
    case "firebase":
      return <Flame className="h-5 w-5" />;
    case "bootstrap":
      return <Layers className="h-5 w-5" />;
    case "cpp":
      return <Cpu className="h-5 w-5" />;
  }
}

function LiveWibPill() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const update = () => {
      const fmt = new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      setTime(fmt.format(new Date()).replace(/\./g, ":"));
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <li>
      <Clock className="h-4 w-4 shrink-0" />
      <span>Indonesia 🇮🇩 · {time} WIB</span>
    </li>
  );
}

function AnimatedStatCard({
  target,
  suffix,
  label,
}: {
  target: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          const start = performance.now();
          const dur = 900;
          const step = (now: number) => {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(target * eased));
            if (p < 1) frame = requestAnimationFrame(step);
          };
          frame = requestAnimationFrame(step);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <div ref={ref} className="asb-item">
      <div className="asb-num-wrap">
        <span className="counter asb-num" aria-hidden="true">
          {val}
        </span>
        {suffix && (
          <span className="asb-sup" aria-hidden="true">
            {suffix}
          </span>
        )}
        <span className="sr-only">
          {target}
          {suffix}
        </span>
      </div>
      <span className="asb-label">{label}</span>
    </div>
  );
}

export function AboutSection() {
  const rows = buildIglooRows(TECH_BRICKS);
  let brickCounter = 0;

  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <SectMotif />
      <GiantWord text="HELLO THERE" />

      <div className="about-background" aria-hidden="true">
        <div className="about-blob about-blob-1" />
        <div className="about-blob about-blob-2" />
      </div>

      <div className="container">
        <div className="section-header">
          <h2 className="section-title" id="about-title">
            About Me
          </h2>
        </div>

        {/* Air-Mail Postcard Bio + 3D Rotating Aurora Ice Crystal */}
        <div className="about-content">
          <div className="about-bio about-bio--postcard">
            <span className="bio-stamp" aria-hidden="true">
              <Snowflake className="h-5 w-5" />
              <span className="bio-stamp-city">INDONESIA</span>
            </span>

            <h3 className="about-bio-heading">
              Designing with{" "}
              <em className="about-bio-accent">empathy</em>, engineering with{" "}
              <em className="about-bio-accent">precision</em>.
            </h3>

            <p className="about-bio-p">
              Halo! Saya{" "}
              <span className="text-hl">{PROFILE.fullName}</span> (akrab disapa{" "}
              <strong>Farrel</strong>), seorang{" "}
              <span className="text-hl-blue">
                Frontend &amp; Full-Stack Developer
              </span>{" "}
              sekaligus <span className="text-hl">UI/UX Designer</span> asal
              Indonesia. Saya berfokus menyeimbangkan estetika antarmuka yang
              bersih dan intuitif dengan{" "}
              <span className="text-hl-blue">Logic &amp; Architecture</span>{" "}
              yang kokoh di balik layar — mulai dari sistem desain di{" "}
              <span className="text-hl">Figma</span> hingga aplikasi produksi
              menggunakan{" "}
              <span className="text-hl-blue">
                Next.js, TypeScript, Flutter, &amp; Supabase
              </span>
              .
            </p>

            <ul className="bio-facts" aria-label="Quick facts">
              <LiveWibPill />
              <li>
                <Code2 className="h-4 w-4 shrink-0" />
                <span>Web &amp; Mobile Full-Stack</span>
              </li>
              <li>
                <Palette className="h-4 w-4 shrink-0" />
                <span>UI/UX &amp; Design Systems</span>
              </li>
            </ul>
          </div>

          <AboutCrystalCanvas />
        </div>

        {/* Igloo Ice-Brick Tech Stack Wall */}
        <div id="stack" className="tech-stack-wrap">
          <h3 className="subsection-label">
            <Sparkles className="h-5 w-5" />
            <span>Tech Stack &amp; Tools</span>
          </h3>

          <div
            className="ice-wall"
            role="list"
            aria-label="Technologies Farrel works with"
          >
            {rows.map((row, rowIdx) => (
              <div
                key={rowIdx}
                className="ice-row"
                style={
                  { "--row": rows.length - 1 - rowIdx } as React.CSSProperties
                }
              >
                {row.map((tech) => {
                  const idx = brickCounter++;
                  const edge = EDGE_COLORS[idx % EDGE_COLORS.length];
                  return (
                    <div
                      key={tech.name}
                      role="listitem"
                      className="ice-brick"
                      style={{ "--edge": edge } as React.CSSProperties}
                    >
                      <span className="ice-brick-icon" aria-hidden="true">
                        {renderBrickIcon(tech.iconKey)}
                      </span>
                      <span className="ice-brick-label">{tech.name}</span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* 3 Snow-Capped Tilted Neo-Brutalist Stat Cards */}
        <div className="about-stats-bar" aria-label="At a glance">
          {ABOUT_STATS.map((stat) => (
            <AnimatedStatCard
              key={stat.label}
              target={stat.target}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
