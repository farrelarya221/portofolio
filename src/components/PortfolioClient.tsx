"use client";

import React, { useCallback, useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { AboutSection } from "./AboutSection";
import { CertificationsSection } from "./CertificationsSection";
import { CommandPalette } from "./CommandPalette";
import { ContactFooter } from "./ContactFooter";
import { EducationJourneySection } from "./EducationJourneySection";
import { ExperienceSection } from "./ExperienceSection";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import { Preloader } from "./Preloader";
import { ProjectsSection } from "./ProjectsSection";
import { SmoothScroll } from "./SmoothScroll";
import { Toast } from "./Toast";
import {
  ReadingProgressBar,
  ScrollThermometer,
  ScrollTopButton,
  SnowPlayOverlay,
  WinterSnowCanvas,
} from "./WinterAtmosphere";

export function PortfolioClient() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [commandOpen, setCommandOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark-mode");
    setTheme(isDark ? "dark" : "light");
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark-mode", next === "dark");
      try {
        localStorage.setItem("farrel-theme", next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const input = document.createElement("textarea");
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    showToast("Email disalin!");
    window.setTimeout(() => setCopied(false), 2200);
  }, [showToast]);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <SmoothScroll />
      <Preloader />

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <ReadingProgressBar />
      <ScrollTopButton />
      <ScrollThermometer />

      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main id="main" tabIndex={-1}>
        <HeroSection />
        <AboutSection />
        <EducationJourneySection />
        <ProjectsSection />
        <ExperienceSection />
        <CertificationsSection />
        <ContactFooter copied={copied} onCopyEmail={handleCopyEmail} />
      </main>

      <WinterSnowCanvas />
      <SnowPlayOverlay />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onCopyEmail={handleCopyEmail}
      />

      <Toast message={toastMessage} />
    </>
  );
}
