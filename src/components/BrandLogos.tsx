"use client";

import React from "react";
import {
  siCplusplus,
  siDart,
  siFigma,
  siFlutter,
  siGithub,
  siGo,
  siJavascript,
  siMysql,
  siNextdotjs,
  siPhp,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siWhatsapp,
  type SimpleIcon,
} from "simple-icons";

function SimpleIconSvg({
  icon,
  className = "h-5 w-5",
}: {
  icon: SimpleIcon;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d={icon.path} />
    </svg>
  );
}

/* Official brand marks downloaded from https://getdesign.md/ */
export function GetDesignInstagramLogo({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <img
      src="/logos/instagram.svg"
      alt=""
      aria-hidden="true"
      className={`${className} shrink-0 object-contain`}
    />
  );
}

export function GetDesignLinkedInLogo({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <img
      src="/logos/linkedin.svg"
      alt=""
      aria-hidden="true"
      className={`${className} shrink-0 object-contain`}
    />
  );
}

export function GetDesignFigmaLogo({
  className = "h-6 w-6",
}: {
  className?: string;
}) {
  return (
    <img
      src="/logos/figma.png"
      alt=""
      aria-hidden="true"
      className={`${className} shrink-0 rounded-[25%] object-cover`}
    />
  );
}

export function GetDesignSupabaseLogo({
  className = "h-6 w-6",
}: {
  className?: string;
}) {
  return (
    <img
      src="/logos/supabase.png"
      alt=""
      aria-hidden="true"
      className={`${className} shrink-0 rounded-[25%] object-cover`}
    />
  );
}

/* Official Microsoft Office 4-pane grid mark */
export function MicrosoftOfficeSvg({
  className = "h-5 w-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M2 2h9.5v9.5H2V2zm10.5 0H22v9.5h-9.5V2zM2 12.5h9.5V22H2v-9.5zm10.5 0H22V22h-9.5v-9.5z" />
    </svg>
  );
}

/* Official brand SVGs for Tech Stack & Socials */
export const GitHubBrandLogo = ({ className = "h-4 w-4" }: { className?: string }) => (
  <SimpleIconSvg icon={siGithub} className={className} />
);

export const WhatsAppBrandLogo = ({ className = "h-4 w-4" }: { className?: string }) => (
  <SimpleIconSvg icon={siWhatsapp} className={className} />
);

export const TECH_BRAND_MAP: Record<string, SimpleIcon> = {
  js: siJavascript,
  ts: siTypescript,
  dart: siDart,
  php: siPhp,
  python: siPython,
  go: siGo,
  cpp: siCplusplus,
  nextjs: siNextdotjs,
  react: siReact,
  tailwind: siTailwindcss,
  flutter: siFlutter,
  supabase: siSupabase,
  mysql: siMysql,
  figma: siFigma,
};

export function TechBrandLogo({
  iconKey,
  className = "h-5 w-5",
}: {
  iconKey: string;
  className?: string;
}) {
  // Use official brand marks sourced from getdesign.md for Figma & Supabase
  if (iconKey === "figma") {
    return <GetDesignFigmaLogo className="h-6 w-6" />;
  }
  if (iconKey === "supabase") {
    return <GetDesignSupabaseLogo className="h-6 w-6" />;
  }
  if (iconKey === "office") {
    return <MicrosoftOfficeSvg className={className} />;
  }

  const icon = TECH_BRAND_MAP[iconKey];
  if (icon) {
    return <SimpleIconSvg icon={icon} className={className} />;
  }
  return null;
}
