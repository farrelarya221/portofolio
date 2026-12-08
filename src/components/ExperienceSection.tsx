"use client";

import React from "react";
import { ChevronDown, Radio } from "lucide-react";
import { EXPERIENCE_STATIONS } from "@/data/portfolio";
import { GiantWord, SectMotif, WinterScene } from "./WinterAtmosphere";

const STATION_COLORS = [
  "var(--au-teal)",
  "var(--au-pink)",
  "var(--au-green)",
  "var(--au-violet)",
];

function AnemometerMast() {
  return (
    <svg
      className="ws-mast"
      viewBox="0 0 60 70"
      aria-hidden="true"
      focusable="false"
    >
      <path className="ws-mast-pole" d="M30 26 V70" />
      <g className="ws-cups">
        <path d="M30 22 L52 22 M30 22 L19 3 M30 22 L19 41" />
        <circle cx="54" cy="22" r="5" />
        <circle cx="18" cy="2" r="5" />
        <circle cx="18" cy="42" r="5" />
      </g>
      <circle className="ws-hub" cx="30" cy="22" r="3.5" />
    </svg>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="experience"
      aria-labelledby="experience-title"
    >
      <WinterScene kind="icicles" />
      <SectMotif />
      <GiantWord text="IN THE FIELD" reverse />

      <div className="container">
        <div className="section-header">
          <h2 className="section-title" id="experience-title">
            Experience &amp; Organizations
          </h2>
        </div>

        <ol
          className="ws-row"
          aria-label="Pengalaman organisasi dan kerja lapangan Farrel"
        >
          {EXPERIENCE_STATIONS.map((item, idx) => (
            <li
              key={item.id}
              className="ws"
              style={
                {
                  "--c": STATION_COLORS[idx % STATION_COLORS.length],
                } as React.CSSProperties
              }
            >
              <AnemometerMast />

              <article className="ws-panel">
                <header className="ws-head">
                  <span className="ws-station">
                    <Radio
                      className="h-4 w-4 shrink-0"
                      style={{
                        color: STATION_COLORS[idx % STATION_COLORS.length],
                      }}
                    />
                    <span>{item.station}</span>
                  </span>
                  <span className="ws-period">{item.period}</span>
                </header>

                <h3 className="ws-role">{item.role}</h3>

                <dl className="ws-readings">
                  {item.readings.map((r) => (
                    <div key={r.label} className="ws-gauge">
                      <dt>{r.label}</dt>
                      <dd>{r.value}</dd>
                    </div>
                  ))}
                </dl>

                <p className="ws-brief">{item.brief}</p>

                <div className="ws-tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <details className="ws-log">
                  <summary>
                    <span className="ws-log-open">Full log</span>
                    <span className="ws-log-close">Close log</span>
                    <ChevronDown className="h-3.5 w-3.5" />
                  </summary>
                  <p className="ws-summary">{item.summary}</p>
                  <ul className="ws-points">
                    {item.highlights.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </details>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
