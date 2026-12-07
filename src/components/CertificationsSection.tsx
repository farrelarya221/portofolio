"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ExternalLink, Maximize2 } from "lucide-react";
import { CERTIFICATIONS, type CertificationItem } from "@/data/portfolio";
import {
  FrostCorner,
  GiantWord,
  SectMotif,
  WinterScene,
} from "./WinterAtmosphere";

function CertLightbox({
  cert,
  onClose,
}: {
  cert: CertificationItem | null;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [displayed, setDisplayed] = useState<CertificationItem | null>(cert);
  const backBtnRef = useRef<HTMLButtonElement>(null);
  const isOpen = cert !== null;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (cert) {
      setDisplayed(cert);
      return;
    }
    const t = window.setTimeout(() => setDisplayed(null), 250);
    return () => window.clearTimeout(t);
  }, [cert]);

  useEffect(() => {
    if (!isOpen) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    backBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus();
    };
  }, [isOpen, onClose]);

  if (!mounted) return null;

  return createPortal(
    <div
      className={`cert-lightbox${isOpen ? " is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={
        displayed ? `Preview sertifikat ${displayed.title}` : "Certificate preview"
      }
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        ref={backBtnRef}
        type="button"
        className="cert-lightbox-back"
        onClick={onClose}
        tabIndex={isOpen ? 0 : -1}
      >
        Back
        <span className="sr-only"> ke daftar sertifikasi</span>
      </button>

      {displayed && (
        <a
          href={displayed.url}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isOpen ? 0 : -1}
          style={{
            position: "absolute",
            top: "28px",
            right: "28px",
            zIndex: 10,
          }}
          className="btn btn-primary !py-2.5 !px-5 !text-xs"
        >
          <span>Google Drive</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      )}

      <div className="cert-lightbox-img-wrap">
        {displayed && (
          <img
            src={displayed.imagePath}
            alt={`Sertifikat ${displayed.title}`}
          />
        )}
      </div>
    </div>,
    document.body
  );
}

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(
    null
  );
  const handleClose = useCallback(() => setSelectedCert(null), []);
  const itemsRef = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const list = itemsRef.current.filter(
      (el): el is HTMLLIElement => el !== null
    );
    if (list.length < 2 || typeof IntersectionObserver === "undefined") return;

    const navH = document.getElementById("navbar")?.offsetHeight ?? 80;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = list.indexOf(entry.target as HTMLLIElement);
          const prev = list[idx - 1];
          prev?.classList.toggle("is-stacked", entry.isIntersecting);
        });
      },
      {
        rootMargin: `-${navH + 40}px 0px -55% 0px`,
        threshold: 0,
      }
    );

    list.slice(1).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="certifications"
      className="certifications"
      aria-labelledby="certifications-title"
    >
      <WinterScene kind="frostStar" />
      <SectMotif />
      <GiantWord text="CERTIFIED" />

      <div className="container">
        <div className="section-header">
          <h2 className="section-title" id="certifications-title">
            Certifications
          </h2>
        </div>

        <ul className="certs-stack my-0 list-none pl-0">
          {CERTIFICATIONS.map((cert, idx) => (
            <li
              key={cert.id}
              ref={(el) => {
                itemsRef.current[idx] = el;
              }}
              className="cert-stack-item"
              style={{ "--i": idx } as React.CSSProperties}
            >
              {/* Clickable 4:3 Certificate Image Thumbnail -> opens enjuen Lightbox */}
              <a
                href={cert.imagePath}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-stack-thumb"
                aria-label={`Perbesar gambar sertifikat ${cert.title}`}
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedCert(cert);
                }}
              >
                <img
                  src={cert.imagePath}
                  alt={`Sertifikat ${cert.title}`}
                  loading="lazy"
                  decoding="async"
                  width={400}
                  height={300}
                />
                <div className="cert-stack-hover">
                  <Maximize2 className="h-4 w-4 text-white drop-shadow" />
                </div>
              </a>

              <div className="cert-stack-body">
                <h3 className="cert-stack-name">{cert.title}</h3>
                <p className="cert-stack-issuer">
                  {cert.issuer} · {cert.date}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="cert-stack-link-btn cursor-pointer bg-transparent border-0 p-0"
                  >
                    <span>Preview Gambar</span>
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-stack-link-btn"
                  >
                    <span>Lihat Sertifikat</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <span className="cert-stack-date">{cert.shortDate}</span>
              <span className="cert-foil" aria-hidden="true" />
              <FrostCorner index={24 + idx} />
            </li>
          ))}
        </ul>
      </div>

      <CertLightbox cert={selectedCert} onClose={handleClose} />
    </section>
  );
}
