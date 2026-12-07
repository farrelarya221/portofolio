import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./enjuen.css";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Farrel Arya — Frontend, Full-Stack Developer & UI/UX Designer",
  description:
    "Portfolio personal Muhammad Farrel Arya Anindya (Farrel). Frontend & Full-Stack Developer serta UI/UX Designer asal Indonesia yang membangun aplikasi web dan mobile dengan Next.js, TypeScript, dan Flutter.",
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
    <html
      lang="id"
      className={`dark-mode ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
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
