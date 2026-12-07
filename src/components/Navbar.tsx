"use client";

import React, { useEffect, useState } from "react";
import { Command, Moon, Sun } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onOpenCommand: () => void;
}

const ICICLES: [number, number][] = [
  [4, 13],
  [11, 7],
  [19, 20],
  [26, 9],
  [38, 15],
  [45, 6],
  [57, 18],
  [63, 10],
  [71, 24],
  [78, 8],
  [86, 14],
  [93, 11],
];

export function Navbar({
  theme,
  onToggleTheme,
  onOpenCommand,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      let current = "home";
      document.querySelectorAll("section[id], footer[id]").forEach((sec) => {
        const el = sec as HTMLElement;
        if (window.scrollY >= el.offsetTop - 220) {
          current = el.id;
        }
      });
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isDark = theme === "dark";

  return (
    <nav
      className={`navbar${scrolled && !menuOpen ? " navbar--scrolled" : ""}`}
      id="navbar"
      aria-label="Main navigation"
    >
      <div className="container">
        <div className="nav-wrapper">
          <a
            href="#home"
            className="nav-logo"
            aria-label={`${PROFILE.brandName} — Home`}
          >
            <span className="logo-text">
              {PROFILE.brandName}
              <span className="logo-dot">.</span>
            </span>
          </a>

          <ul
            className={`nav-menu${menuOpen ? " active" : ""}`}
            id="navMenu"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`nav-link${isActive ? " active-link" : ""}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="nav-right">
            <button
              type="button"
              onClick={onOpenCommand}
              className="nav-cmd-btn"
              title="Command Palette (Ctrl + K)"
              aria-label="Open Command Palette"
            >
              <Command className="h-3.5 w-3.5" />
              <span>Ctrl+K</span>
            </button>

            <button
              type="button"
              className="theme-toggle"
              id="themeToggle"
              onClick={onToggleTheme}
              aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
              aria-pressed={isDark}
            >
              {isDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              className={`hamburger${menuOpen ? " open" : ""}`}
              id="hamburger"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="navMenu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>

      {/* Signature hanging translucent icicles */}
      <div className="nav-icicles" aria-hidden="true">
        {ICICLES.map(([left, height]) => (
          <span
            key={left}
            className="icicle"
            style={{ left: `${left}%`, height: `${height}px` }}
          />
        ))}
      </div>
    </nav>
  );
}
