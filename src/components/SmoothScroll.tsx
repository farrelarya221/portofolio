"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Global Lenis smooth scroll (https://lenis.dev).
 * - Smooth wheel scrolling + smooth anchor links (#about, #education, ...)
 * - Native scrolling kept inside nested scrollers (gondola projects, command palette)
 * - Pauses automatically while body overflow is locked (intro, lightbox, modal)
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
      autoRaf: true,
      anchors: { offset: -84 },
      prevent: (node) => node.hasAttribute?.("data-lenis-prevent"),
    });

    window.__lenis = lenis;

    // Pause Lenis whenever something locks body scroll (intro, lightbox, modal)
    const syncLock = () => {
      const locked =
        document.body.style.overflow === "hidden" ||
        document.documentElement.classList.contains("intro-playing");
      if (locked) lenis.stop();
      else lenis.start();
    };
    syncLock();

    const observer = new MutationObserver(syncLock);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["style"],
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      observer.disconnect();
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return null;
}

/** Smooth scroll to a Y position, using Lenis when available. */
export function smoothScrollTo(top: number) {
  if (typeof window === "undefined") return;
  if (window.__lenis) {
    window.__lenis.scrollTo(top, { duration: 1.2 });
  } else {
    window.scrollTo({ top, behavior: "smooth" });
  }
}
