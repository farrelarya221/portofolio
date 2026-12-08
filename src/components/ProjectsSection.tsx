"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Box,
  CandlestickChart,
  ExternalLink,
  FileCheck2,
  FileText,
  Globe,
  Hand,
  Hospital,
  Kanban,
  Smartphone,
  Wrench,
} from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectItem,
} from "@/data/portfolio";
import { GitHubBrandLogo } from "./BrandLogos";
import { ProjectPreview } from "./ProjectPreview";
import { GiantWord, SectMotif, WinterScene } from "./WinterAtmosphere";

const CABIN_COLORS = [
  "var(--au-green)",
  "var(--au-pink)",
  "var(--au-teal)",
  "var(--au-violet)",
];

function renderCabinIcon(key: ProjectItem["previewKey"]) {
  switch (key) {
    case "atscraft":
      return <FileCheck2 className="h-4 w-4" />;
    case "minijogja":
      return <Box className="h-4 w-4" />;
    case "terrapulse":
      return <Globe className="h-4 w-4" />;
    case "pulsemarket":
      return <CandlestickChart className="h-4 w-4" />;
    case "skripsiflow":
      return <FileText className="h-4 w-4" />;
    case "lamarflow":
      return <Kanban className="h-4 w-4" />;
    case "trashquest":
      return <Smartphone className="h-4 w-4" />;
    case "rizkymotor":
      return <Wrench className="h-4 w-4" />;
    case "simrs":
      return <Hospital className="h-4 w-4" />;
  }
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof PROJECT_CATEGORIES)[number]>("All");
  const lineRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const dragState = useRef<{
    x: number;
    left: number;
    moved: boolean;
  } | null>(null);

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const syncEdges = useCallback(() => {
    const el = lineRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft >= max - 4,
    });
  }, []);

  // Pendulum swing physics on scroll (exact enjuen gondola lift effect)
  useEffect(() => {
    const el = lineRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let prevLeft = el.scrollLeft;
    let swing = 0;
    let rafId = 0;

    const animateSwing = () => {
      const curr = el.scrollLeft;
      const delta = curr - prevLeft;
      prevLeft = curr;
      swing = swing * 0.86 + Math.max(-14, Math.min(14, -delta * 0.35)) * 0.14;
      el.style.setProperty("--swing", swing.toFixed(2));
      if (Math.abs(swing) > 0.05 || delta !== 0) {
        rafId = requestAnimationFrame(animateSwing);
      } else {
        el.style.setProperty("--swing", "0");
        rafId = 0;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(animateSwing);
      syncEdges();
    };

    el.scrollTo({ left: 0 });
    syncEdges();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncEdges, { passive: true });

    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", syncEdges);
      cancelAnimationFrame(rafId);
    };
  }, [filtered, syncEdges]);

  const scrollStep = (dir: -1 | 1) => {
    const el = lineRef.current;
    const car = el?.querySelector(".gl-car") as HTMLElement | null;
    if (!el || !car) return;
    const gap = parseFloat(
      getComputedStyle(car.parentElement ?? el).columnGap || "34"
    );
    el.scrollBy({
      left: dir * (car.offsetWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <section
      id="projects"
      className="projects"
      aria-labelledby="projects-title"
    >
      <WinterScene kind="floes" />
      <SectMotif />
      <GiantWord text="SHIPPED" />

      <div className="container">
        <div className="section-header">
          <h2 className="section-title" id="projects-title">
            Featured Projects
          </h2>
        </div>

        {/* Filter Bar + Gondola Prev/Next Buttons */}
        <div className="gl-bar">
          <div
            className="pf-filters"
            role="group"
            aria-label="Filter proyek berdasarkan kategori"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const count =
                cat === "All"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat).length;
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  className={`pf-filter${active ? " is-active" : ""}`}
                  aria-pressed={active}
                  onClick={() => setActiveCategory(cat)}
                >
                  <span>{cat}</span>
                  <span className="pf-count">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="gl-nav">
            <button
              type="button"
              className="gl-btn"
              onClick={() => scrollStep(-1)}
              disabled={edges.start}
              aria-label="Proyek sebelumnya"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              className="gl-btn"
              onClick={() => scrollStep(1)}
              disabled={edges.end}
              aria-label="Proyek selanjutnya"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Ski Gondola Cable-Car Track */}
      <div className="gl">
        <div
          ref={lineRef}
          className="gl-line"
          role="region"
          aria-label="Daftar Proyek Unggulan"
          tabIndex={0}
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse" || e.button !== 0) return;
            dragState.current = {
              x: e.clientX,
              left: e.currentTarget.scrollLeft,
              moved: false,
            };
          }}
          onPointerMove={(e) => {
            const st = dragState.current;
            if (!st) return;
            const dx = e.clientX - st.x;
            if (!st.moved && Math.abs(dx) > 6) {
              st.moved = true;
              e.currentTarget.classList.add("is-dragging");
              e.currentTarget.setPointerCapture(e.pointerId);
            }
            if (st.moved) {
              e.currentTarget.scrollLeft = st.left - dx;
            }
          }}
          onPointerUp={(e) => {
            if (!dragState.current) return;
            e.currentTarget.classList.remove("is-dragging");
            if (dragState.current.moved) {
              window.setTimeout(() => {
                dragState.current = null;
              }, 0);
            } else {
              dragState.current = null;
            }
          }}
          onPointerCancel={(e) => {
            e.currentTarget.classList.remove("is-dragging");
            dragState.current = null;
          }}
          onClickCapture={(e) => {
            if (dragState.current?.moved) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
        >
          <ol className="gl-track">
            {filtered.map((project, slotIdx) => {
              const globalIdx = PROJECTS.findIndex((p) => p.id === project.id);
              const color = CABIN_COLORS[globalIdx % CABIN_COLORS.length];

              return (
                <li
                  key={project.id}
                  className="gl-car"
                  style={
                    {
                      "--c": color,
                      "--i": globalIdx,
                      "--slot": slotIdx,
                    } as React.CSSProperties
                  }
                >
                  <div className="gl-ride">
                    <span className="gl-grip" aria-hidden="true" />
                    <div className="gl-sway">
                      <span className="gl-arm" aria-hidden="true" />
                      <article className="gl-cabin" aria-label={project.title}>
                        <div className="gl-roof">
                          <span className="gl-icon">
                            {renderCabinIcon(project.previewKey)}
                          </span>
                          <span className="gl-cat">{project.categoryBadge}</span>
                          <span className="gl-no" aria-hidden="true">
                            {String(globalIdx + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <div className="gl-window">
                          <div className="gl-preview-wrap">
                            <ProjectPreview project={project} />
                          </div>

                          <h3 className="gl-title">{project.title}</h3>
                          <p className="gl-desc">{project.description}</p>

                          <div className="gl-tags">
                            {project.stack.map((tech) => (
                              <span key={tech} className="tag">
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="gl-actions">
                            {project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="project-btn project-btn--github"
                              >
                                <GitHubBrandLogo className="h-4 w-4" />
                                <span>GitHub</span>
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="project-btn project-btn--live"
                              >
                                <ExternalLink className="h-4 w-4" />
                                <span>Live Demo</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <p className="gl-hint" aria-hidden="true">
          <Hand className="inline h-4 w-4 text-[#2EF2E0] mr-1.5 -translate-y-0.5" />
          Geser atau drag gondola untuk menjelajahi semua proyek
        </p>
      </div>
    </section>
  );
}
