"use client";

import React, { useState } from "react";
import {
  Check,
  Copy,
  GraduationCap,
  Mail,
  MapPin,
} from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";
import {
  GetDesignInstagramLogo,
  GetDesignLinkedInLogo,
  GitHubBrandLogo,
  WhatsAppBrandLogo,
} from "./BrandLogos";
import {
  FrostCorner,
  GiantWord,
  SectMotif,
  SnowCap,
} from "./WinterAtmosphere";

interface ContactFooterProps {
  copied: boolean;
  onCopyEmail: () => void;
}

function ContactStreetlampScene() {
  return (
    <div className="contact-scene" aria-hidden="true">
      <svg
        className="cs-ground"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="sc-near"
          d="M0 120 L0 74 C120 56 240 84 360 70 C480 56 600 86 720 72 C840 58 960 84 1080 70 L1200 62 L1200 120 Z"
        />
      </svg>

      <svg className="cs-lamp" viewBox="0 0 70 210" aria-hidden="true">
        <defs>
          <linearGradient id="cs-cone-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFE2A8" stopOpacity="0.75" />
            <stop offset="1" stopColor="#FFE2A8" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="cs-pool-grad">
            <stop offset="0" stopColor="#FFE2A8" stopOpacity="0.7" />
            <stop offset="1" stopColor="#FFE2A8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          className="cs-cone"
          d="M24 38 L46 38 L120 206 L-50 206 Z"
          fill="url(#cs-cone-grad)"
        />
        <ellipse
          className="cs-pool"
          cx="35"
          cy="204"
          rx="78"
          ry="9"
          fill="url(#cs-pool-grad)"
        />
        <ellipse className="cs-glow" cx="35" cy="30" rx="30" ry="26" />
        <rect className="cs-iron" x="31" y="40" width="7" height="162" rx="3" />
        <rect className="cs-iron" x="22" y="196" width="25" height="9" rx="3" />
        <path className="cs-iron" d="M20 40 L50 40 L44 14 L26 14 Z" />
        <rect className="cs-lit" x="26" y="18" width="18" height="20" rx="2" />
        <path className="cs-iron" d="M24 12 L46 12 L42 4 L28 4 Z" />
        <path
          className="cs-snowcap"
          d="M24 12 L46 12 L44 7 C38 11 32 5 26 9 Z"
        />
      </svg>
    </div>
  );
}

function WavingSnowman() {
  return (
    <svg
      className="snowman"
      viewBox="0 0 140 200"
      role="img"
      aria-label="A snowman waving"
    >
      <ellipse className="sm-shade" cx="70" cy="193" rx="50" ry="6" />
      <ellipse className="sm-body" cx="70" cy="160" rx="42" ry="34" />
      <ellipse className="sm-body" cx="70" cy="112" rx="31" ry="27" />
      <ellipse
        className="sm-shade"
        cx="70"
        cy="160"
        rx="42"
        ry="34"
        opacity="0.14"
      />
      <path className="sm-stick" d="M40 110 L12 92 M20 97 L14 86 M20 97 L8 99" />
      <g className="sm-arm">
        <path
          className="sm-stick"
          d="M100 108 L126 84 M118 91 L124 80 M118 91 L130 94"
        />
      </g>
      <g className="sm-tail">
        <path className="sm-scarf" d="M66 104 L79 104 L88 142 L74 144 Z" />
        <path
          className="sm-stripe"
          d="M70 118 L82 117 L84 125 L72 126 Z M73 132 L86 131 L87 137 L75 138 Z"
        />
      </g>
      <path
        className="sm-scarf"
        d="M41 98 Q70 113 99 98 L99 109 Q70 124 41 109 Z"
      />
      <path
        className="sm-stripe"
        d="M52 103 L58 105 L58 116 L52 114 Z M66 106 L72 106 L72 117 L66 117 Z M80 105 L86 103 L86 114 L80 116 Z"
      />
      <ellipse className="sm-body" cx="70" cy="66" rx="24" ry="22" />
      <circle className="sm-cheek" cx="56" cy="72" r="4.5" />
      <circle className="sm-cheek" cx="84" cy="72" r="4.5" />
      <g className="sm-eyes">
        <circle className="sm-coal" cx="61" cy="61" r="3" />
        <circle className="sm-coal" cx="79" cy="61" r="3" />
      </g>
      <g className="sm-shades">
        <rect x="52" y="55" width="15" height="10" rx="4" />
        <rect x="73" y="55" width="15" height="10" rx="4" />
        <path d="M67 59 L73 59" />
      </g>
      <path className="sm-carrot" d="M70 67 L94 73 L70 74 Z" />
      <circle className="sm-coal" cx="61" cy="79" r="1.6" />
      <circle className="sm-coal" cx="66" cy="82" r="1.6" />
      <circle className="sm-coal" cx="72" cy="82" r="1.6" />
      <circle className="sm-coal" cx="78" cy="79" r="1.6" />
      <g className="sm-hat">
        <rect className="sm-coal" x="44" y="40" width="52" height="7" rx="2" />
        <rect className="sm-coal" x="53" y="14" width="34" height="28" rx="2" />
        <rect className="sm-hatband" x="53" y="34" width="34" height="6" />
      </g>
      <circle className="sm-coal" cx="70" cy="148" r="3.2" />
      <circle className="sm-coal" cx="70" cy="164" r="3.2" />
    </svg>
  );
}

export function ContactFooter({ copied, onCopyEmail }: ContactFooterProps) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [sentNotice, setSentNotice] = useState(false);

  const validate = () => {
    const next: { name?: string; email?: string; message?: string } = {};
    if (!form.name.trim()) next.name = "Mohon isi nama lengkap kamu.";
    if (
      !form.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())
    ) {
      next.email = "Format email belum valid (contoh: nama@perusahaan.com).";
    }
    if (form.message.trim().length < 10) {
      next.message = "Tulis pesan minimal 10 karakter.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const waText = [
      `Halo Farrel! Saya *${form.name.trim()}* (${form.email.trim()}).`,
      "",
      form.message.trim(),
    ].join("\n");
    const waUrl = `${PROFILE.phoneHref}?text=${encodeURIComponent(waText)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");

    setSentNotice(true);
    setForm({ name: "", email: "", message: "" });
    window.setTimeout(() => setSentNotice(false), 5000);
  };

  return (
    <>
      <section
        id="contact"
        className="contact"
        aria-labelledby="contact-title"
      >
        <SectMotif />
        <GiantWord text="SAY HI" reverse />

        <div className="container">
          <div className="section-header">
            <h2 className="section-title" id="contact-title">
              Get In Touch
            </h2>
          </div>

          <div className="contact-wrapper">
            {/* Left Tilted Teal Box: Send a Message */}
            <div className="contact-column contact-form-column">
              <div className="contact-form-box">
                <div className="contact-card-header">
                  <span className="contact-card-eyebrow">
                    Let&apos;s collaborate
                  </span>
                  <h3 className="contact-card-title">Kirim Pesan Langsung</h3>
                </div>

                <div className="contact-card-body">
                  <form id="contactForm" noValidate onSubmit={handleSubmit}>
                    <div
                      className={`form-group${errors.name ? " has-error" : ""}`}
                    >
                      <label htmlFor="contact-name">Nama Kamu</label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Masukkan nama lengkap"
                        value={form.name}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, name: e.target.value }))
                        }
                      />
                      <span className="field-error">{errors.name}</span>
                    </div>

                    <div
                      className={`form-group${errors.email ? " has-error" : ""}`}
                    >
                      <label htmlFor="contact-email">Email Kamu</label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="kamu@perusahaan.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, email: e.target.value }))
                        }
                      />
                      <span className="field-error">{errors.email}</span>
                    </div>

                    <div
                      className={`form-group${
                        errors.message ? " has-error" : ""
                      }`}
                    >
                      <label htmlFor="contact-message">Pesan</label>
                      <textarea
                        id="contact-message"
                        rows={6}
                        placeholder="Ceritakan ide proyek Frontend, Full-Stack, atau UI/UX yang ingin dikolaborasikan..."
                        value={form.message}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, message: e.target.value }))
                        }
                      />
                      <span className="field-error">{errors.message}</span>
                    </div>

                    <div className="form-actions">
                      <button type="submit" className="btn btn-primary">
                        <span>Kirim via WhatsApp</span>
                        <WhatsAppBrandLogo className="h-4 w-4" />
                      </button>
                    </div>

                    {sentNotice && (
                      <div className="form-message" role="status">
                        <strong>WhatsApp dibuka!</strong> Silakan tekan kirim di
                        WhatsApp untuk menghubungi Farrel secara langsung.
                      </div>
                    )}
                  </form>
                </div>

                <SnowCap index={31} />
                <FrostCorner index={31} />
              </div>
            </div>

            {/* Right Tilted Pink Box: Contact Information */}
            <div className="contact-column contact-info-column">
              <div className="contact-info-box">
                <div className="contact-card-header">
                  <span className="contact-card-eyebrow">
                    Contact Information
                  </span>
                  <h3 className="contact-card-title">
                    Tertarik berkolaborasi? Mari terhubung!
                  </h3>
                </div>

                <div className="contact-card-body">
                  <div className="ci-rows">
                    <div className="ci-row">
                      <div className="ci-row-icon-wrap">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div className="ci-row-body">
                        <span className="ci-row-label">Direct Email</span>
                        <div className="flex flex-wrap items-center gap-y-1">
                          <a
                            href={`mailto:${PROFILE.email}`}
                            className="ci-row-value"
                          >
                            {PROFILE.email}
                          </a>
                          <button
                            type="button"
                            onClick={onCopyEmail}
                            className="copy-chip-btn"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                <span>Disalin!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="ci-row">
                      <div className="ci-row-icon-wrap">
                        <WhatsAppBrandLogo className="h-4 w-4" />
                      </div>
                      <div className="ci-row-body">
                        <span className="ci-row-label">Phone / WhatsApp</span>
                        <a
                          href={PROFILE.phoneHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ci-row-value"
                        >
                          {PROFILE.phone}
                        </a>
                      </div>
                    </div>

                    <div className="ci-row">
                      <div className="ci-row-icon-wrap">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div className="ci-row-body">
                        <span className="ci-row-label">Location</span>
                        <span className="ci-row-value">
                          {PROFILE.location} (Asal: {PROFILE.hometown})
                        </span>
                      </div>
                    </div>

                    <div className="ci-row">
                      <div className="ci-row-icon-wrap">
                        <GraduationCap className="h-4 w-4" />
                      </div>
                      <div className="ci-row-body">
                        <span className="ci-row-label">Campus</span>
                        <span className="ci-row-value">
                          S1 Sistem Informasi · UPN &ldquo;Veteran&rdquo; Yogyakarta
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="ci-socials-section">
                    <span className="ci-socials-heading">Find me online</span>
                    <div className="ci-social-btns">
                      <a
                        href={PROFILE.socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ci-social-pill"
                      >
                        <GitHubBrandLogo className="h-4 w-4" />
                        <span>GitHub</span>
                      </a>
                      <a
                        href={PROFILE.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ci-social-pill ci-social-pill--linkedin"
                      >
                        <GetDesignLinkedInLogo className="h-4 w-4" />
                        <span>LinkedIn</span>
                      </a>
                      <a
                        href={PROFILE.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ci-social-pill ci-social-pill--insta"
                      >
                        <GetDesignInstagramLogo className="h-4 w-4" />
                        <span>Instagram</span>
                      </a>
                    </div>
                  </div>
                </div>

                <SnowCap index={32} />
                <FrostCorner index={32} />
              </div>
            </div>
          </div>
        </div>

        <ContactStreetlampScene />
        <WavingSnowman />
      </section>

      {/* Signature Winter Snow-Drift & Treeline Footer */}
      <footer className="footer">
        <div className="snow-drift" aria-hidden="true" />
        <div className="footer-treeline" aria-hidden="true" />

        <div className="footer-cta">
          <div className="container">
            <h2 className="footer-cta-heading">
              Mari bangun sesuatu
              <br />
              <em className="footer-cta-accent">bersama.</em>
            </h2>
            <div className="footer-cta-actions">
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                <span>Kirim Email</span>
                <Mail className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onCopyEmail}
                className="btn btn-cv"
              >
                <span>{copied ? "Email Disalin!" : "Copy Email"}</span>
                <Copy className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bar">
          <div className="container">
            <div className="footer-bar-inner">
              <a
                href="#home"
                className="footer-logo"
                aria-label="Back to top"
              >
                {PROFILE.brandName}
                <span>.</span>
              </a>

              <nav className="footer-bar-nav" aria-label="Footer navigation">
                {NAV_LINKS.map((link) => (
                  <a key={link.id} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="footer-bar-social">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <GitHubBrandLogo className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <GetDesignLinkedInLogo className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <GetDesignInstagramLogo className="h-4 w-4" />
                </a>
              </div>
            </div>

            <p className="footer-copy">
              © 2026 {PROFILE.fullName}. Built with Next.js &amp; Tailwind CSS.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
