"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Code2, ExternalLink, Hand, Palette, Smartphone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { INTRO_DONE_EVENT } from "./Preloader";
import {
  HeroAuroraCanvas,
  SectMotif,
  triggerSnowGust,
} from "./WinterAtmosphere";

const GLOBE_FLAKES = Array.from({ length: 22 }, (_, i) => ({
  x: (i * 37) % 100,
  s: 3 + ((i * 7) % 5),
  d: 5 + ((i * 11) % 6),
  delay: -((i * 13) % 9),
}));

function useTypewriter(phrases: readonly string[]) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (phrases.length === 0) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setText(phrases[0]);
      return;
    }

    let phraseIdx = 0;
    let charIdx = 0;
    let erasing = false;
    let timer = 0;

    const step = () => {
      const current = phrases[phraseIdx] ?? "";
      charIdx += erasing ? -1 : 1;
      setText(current.slice(0, charIdx));

      let delay = erasing ? 42 : 88;
      if (!erasing && charIdx === current.length) {
        erasing = true;
        delay = 1800;
      } else if (erasing && charIdx === 0) {
        erasing = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        delay = 340;
      }
      timer = window.setTimeout(step, delay);
    };

    timer = window.setTimeout(step, 700);
    return () => window.clearTimeout(timer);
  }, [phrases]);

  return text;
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const typed = useTypewriter(PROFILE.typedRoles);
  const [shaking, setShaking] = useState(false);

  const handleShake = useCallback(() => {
    setShaking(false);
    requestAnimationFrame(() => {
      setShaking(true);
      triggerSnowGust();
    });
  }, []);

  useEffect(() => {
    if (!shaking) return;
    const t = window.setTimeout(() => setShaking(false), 1700);
    return () => window.clearTimeout(t);
  }, [shaking]);

  // Shake automatically once intro finishes
  useEffect(() => {
    let t = 0;
    const schedule = () => {
      t = window.setTimeout(handleShake, 1200);
    };
    if (document.documentElement.classList.contains("intro-playing")) {
      window.addEventListener(INTRO_DONE_EVENT, schedule, { once: true });
    } else {
      schedule();
    }
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(INTRO_DONE_EVENT, schedule);
    };
  }, [handleShake]);

  return (
    <section
      ref={heroRef}
      id="home"
      className={`hero${shaking ? " is-shaken" : ""}`}
      aria-label="Introduction"
    >
      <HeroAuroraCanvas hostRef={heroRef} />
      <SectMotif />

      <div className="hero-background" aria-hidden="true">
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
      </div>

      <div className="container">
        {/* Left Hero Content */}
        <div className="hero-content">
          <div className="hero-avail-pill">
            <span className="hero-avail-dot" aria-hidden="true" />
            <span>{PROFILE.roleBadge}</span>
          </div>

          <h1 className="hero-title-new">
            <span className="hero-greeting-line">
              {PROFILE.headlineGreeting}
            </span>
            <span className="hero-name-line hero-name-line--letters">
              <span className="sr-only">{PROFILE.fullName}</span>
              {PROFILE.heroLetters.map((letter, idx) => (
                <span
                  key={idx}
                  className="hero-letter"
                  aria-hidden="true"
                  style={{ "--i": idx } as React.CSSProperties}
                >
                  {letter}
                </span>
              ))}
              <span
                className="hero-letter hero-dot"
                aria-hidden="true"
                style={
                  { "--i": PROFILE.heroLetters.length } as React.CSSProperties
                }
              >
                .
              </span>
            </span>
          </h1>

          <p className="hero-typed-line">
            <span id="typedText" aria-hidden="true">
              {typed}
            </span>
            <span className="typed-caret" aria-hidden="true">
              |
            </span>
            <span className="sr-only">{PROFILE.typedRoles.join(", ")}</span>
          </p>

          <p className="hero-description">
            <em>{PROFILE.tagline}</em> — Membangun aplikasi{" "}
            <span className="hero-hl">web &amp; mobile</span> yang estetik,
            interaktif, dan berperforma tinggi asal Indonesia 🇮🇩 dengan{" "}
            <span className="hero-hl hero-hl--pink">
              Next.js, TypeScript &amp; Flutter
            </span>
            .
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary" id="heroCtaProjects">
              <span>Lihat Proyek ↓</span>
            </a>
            <a href="#contact" className="btn btn-secondary" id="heroCtaContact">
              <span>Hubungi Saya</span>
            </a>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-cv"
            >
              <span>GitHub</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right Interactive Snow Globe with Farrel's Portrait Photo */}
        <div className="hero-image">
          <div className="image-wrapper">
            <button
              type="button"
              className={`snow-globe${shaking ? " is-shaken" : ""}`}
              onClick={handleShake}
              aria-label="Shake the snow globe"
            >
              <span className="globe-body">
                <span className="globe-sphere">
                  <span className="globe-glass">
                    <img
                      src={PROFILE.avatar}
                      alt={PROFILE.fullName}
                      className="profile-img"
                      loading="eager"
                      width={360}
                      height={360}
                    />
                    <span className="globe-flakes" aria-hidden="true">
                      {GLOBE_FLAKES.map((flake, idx) => (
                        <span
                          key={idx}
                          className="globe-flake"
                          style={
                            {
                              "--x": `${flake.x}%`,
                              "--s": `${flake.s}px`,
                              "--d": `${flake.d}s`,
                              "--delay": `${flake.delay}s`,
                            } as React.CSSProperties
                          }
                        />
                      ))}
                    </span>
                  </span>
                  <span className="globe-shine" aria-hidden="true" />
                  <span className="profile-glow-ring" aria-hidden="true" />
                </span>
                <span className="globe-base" aria-hidden="true">
                  <span className="globe-plate">
                    <Hand className="h-3.5 w-3.5" />
                    <span>Shake me</span>
                  </span>
                </span>
              </span>
            </button>

            {/* 3 Floating Neo-Brutalist Pop Tech Badges */}
            <div className="float-icon float-icon-1" aria-hidden="true">
              <Code2 className="h-5 w-5" />
            </div>
            <div className="float-icon float-icon-2" aria-hidden="true">
              <Palette className="h-5 w-5" />
            </div>
            <div className="float-icon float-icon-3" aria-hidden="true">
              <Smartphone className="h-5 w-5" />
            </div>
          </div>
        </div>
      </div>

      <div className="hero-treeline" aria-hidden="true" />
    </section>
  );
}
