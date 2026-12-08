import type { Metadata } from "next";
import "./enjuen.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://portofolio-farrel.vercel.app"
  ),
  title: "Farrel Arya — S1 Sistem Informasi UPN Veteran Yogyakarta | Portfolio",
  description:
    "Portfolio personal Muhammad Farrel Arya Anindya (Farrel) — Mahasiswa S1 Sistem Informasi UPN Veteran Yogyakarta (GPA 3.57) asal Gemolong yang membangun aplikasi web & mobile (TypeScript, JavaScript, Dart) serta aktif dalam kepanitiaan dan manajemen proyek.",
  keywords: [
    "Muhammad Farrel Arya Anindya",
    "Farrel Arya",
    "Frontend Developer",
    "Full-Stack Developer",
    "UI/UX Designer",
    "Next.js",
    "TypeScript",
    "Flutter",
    "Portfolio Indonesia",
  ],
  authors: [{ name: "Muhammad Farrel Arya Anindya" }],
  openGraph: {
    title: "Farrel Arya — Frontend, Full-Stack Developer & UI/UX Designer",
    description:
      "Designing with empathy, engineering with precision. Membangun aplikasi web & mobile yang estetik, interaktif, dan berperforma tinggi.",
    type: "website",
    locale: "id_ID",
    siteName: "Farrel Arya Portfolio",
    images: [
      {
        url: "/images/avatar.jpg",
        width: 900,
        height: 1125,
        alt: "Muhammad Farrel Arya Anindya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Farrel Arya — Frontend, Full-Stack Developer & UI/UX Designer",
    description:
      "Designing with empathy, engineering with precision. Portfolio of Muhammad Farrel Arya Anindya.",
    images: ["/images/avatar.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark-mode" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('farrel-theme');
                  if (saved === 'light') {
                    document.documentElement.classList.remove('dark-mode');
                  } else {
                    document.documentElement.classList.add('dark-mode');
                  }
                } catch (e) {
                  document.documentElement.classList.add('dark-mode');
                }
              })();
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
