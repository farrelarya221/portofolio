"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Copy,
  Hash,
  Moon,
  Search,
  Sparkles,
  Sun,
} from "lucide-react";
import { NAV_LINKS, PROFILE, PROJECTS } from "@/data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onCopyEmail: () => void;
}

interface CommandItem {
  id: string;
  group: "Navigasi" | "Aksi Cepat" | "Proyek Unggulan" | "Sosial";
  label: string;
  hint?: string;
  icon: "hash" | "copy" | "theme" | "external" | "spark";
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: CommandItem[] = useMemo(
    () => [
      ...NAV_LINKS.map((link) => ({
        id: `nav-${link.href}`,
        group: "Navigasi" as const,
        label: `Ke bagian ${link.label}`,
        hint: link.href,
        icon: "hash" as const,
        action: () => {
          onClose();
          if (window.__lenis) {
            window.__lenis.scrollTo(link.href, { offset: -84, duration: 1.2 });
          } else {
            const el = document.querySelector(link.href);
            el?.scrollIntoView({ behavior: "smooth" });
          }
        },
      })),
      {
        id: "action-copy-email",
        group: "Aksi Cepat",
        label: "Salin Email Farrel",
        hint: PROFILE.email,
        icon: "copy",
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "action-toggle-theme",
        group: "Aksi Cepat",
        label:
          theme === "dark"
            ? "Ganti ke Light Ice Mode"
            : "Ganti ke Dark Aurora Mode",
        hint: "Theme",
        icon: "theme",
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        group: "Proyek Unggulan" as const,
        label: p.title,
        hint: p.linkLabel,
        icon: "spark" as const,
        action: () => {
          window.open(p.linkUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      })),
      {
        id: "social-github",
        group: "Sosial",
        label: "Buka GitHub (@farrelarya221)",
        hint: "github.com",
        icon: "external",
        action: () => {
          window.open(PROFILE.socials.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "social-linkedin",
        group: "Sosial",
        label: "Buka LinkedIn",
        hint: "linkedin.com",
        icon: "external",
        action: () => {
          window.open(PROFILE.socials.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "social-instagram",
        group: "Sosial",
        label: "Buka Instagram (@farrel_arya04)",
        hint: "instagram.com",
        icon: "external",
        action: () => {
          window.open(
            PROFILE.socials.instagram,
            "_blank",
            "noopener,noreferrer"
          );
          onClose();
        },
      },
    ],
    [onClose, onCopyEmail, onToggleTheme, theme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  const renderIcon = (icon: CommandItem["icon"]) => {
    switch (icon) {
      case "hash":
        return <Hash className="h-4 w-4" />;
      case "copy":
        return <Copy className="h-4 w-4" />;
      case "theme":
        return theme === "dark" ? (
          <Sun className="h-4 w-4" />
        ) : (
          <Moon className="h-4 w-4" />
        );
      case "spark":
        return <Sparkles className="h-4 w-4" />;
      case "external":
        return <ArrowUpRight className="h-4 w-4" />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[9500] flex items-start justify-center bg-[#02122F]/75 px-4 pt-[13vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            style={{
              background: "var(--surface)",
              border: "4px solid var(--au-teal)",
              boxShadow: "10px 10px 0 var(--au-pink)",
              borderRadius: "22px",
            }}
            className="w-full max-w-lg overflow-hidden"
          >
            <div
              className="flex items-center gap-3 px-4 py-3.5"
              style={{ borderBottom: "2px solid var(--border)" }}
            >
              <Search className="h-4 w-4 shrink-0 text-[#2EF2E0]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari section, proyek, atau aksi cepat..."
                style={{ color: "var(--text)" }}
                className="w-full bg-transparent text-sm font-medium placeholder:opacity-60 focus:outline-none"
              />
              <kbd className="rounded-full border-2 border-[#02122F] bg-[#3DFFA2] px-2 py-0.5 font-mono text-[10px] font-bold text-[#02122F]">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2.5" data-lenis-prevent>
              {filtered.length === 0 ? (
                <div
                  className="py-10 text-center text-sm"
                  style={{ color: "var(--text-muted)" }}
                >
                  Tidak ada hasil untuk &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const prevGroup = idx > 0 ? filtered[idx - 1].group : null;
                  const showGroup = item.group !== prevGroup;

                  return (
                    <React.Fragment key={item.id}>
                      {showGroup && (
                        <div
                          className="px-3 pt-2.5 pb-1 font-mono text-[10px] font-bold tracking-wider uppercase"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {item.group}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.action}
                        style={
                          isActive
                            ? {
                                background: "var(--au-green)",
                                color: "var(--au-ink)",
                                boxShadow: "3px 3px 0 var(--au-pink)",
                              }
                            : { color: "var(--text)" }
                        }
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-all"
                      >
                        <span className="flex items-center gap-2.5">
                          <span>{renderIcon(item.icon)}</span>
                          <span>{item.label}</span>
                        </span>
                        {item.hint && (
                          <span className="font-mono text-[11px] opacity-75">
                            {item.hint}
                          </span>
                        )}
                      </button>
                    </React.Fragment>
                  );
                })
              )}
            </div>

            <div
              className="flex items-center justify-between px-4 py-2 font-mono text-[11px] font-semibold"
              style={{
                borderTop: "2px solid var(--border)",
                color: "var(--text-muted)",
              }}
            >
              <span>↑↓ navigasi • ↵ pilih</span>
              <span>farrel.cmd</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
