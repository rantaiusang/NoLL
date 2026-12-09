
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { MotionProvider } from "@/components/ui/MotionProvider";

import { site } from "@/content/site";
import { siteUrl } from "@/lib/metadata";

import "./globals.css";

/* ─────────────────────────────────────────
   Typography
───────────────────────────────────────── */

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-plex-mono",
  display: "swap",
  fallback: ["monospace"],
});

/* ─────────────────────────────────────────
   Global metadata
───────────────────────────────────────── */

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: `${site.brand} | ${site.position}`,
    template: `%s | ${site.brand}`,
  },

  description: site.description,

  applicationName: site.brand,

  openGraph: {
    type: "website",
    siteName: site.brand,
    title: `${site.brand} | ${site.position}`,
    description: site.description,
  },

  twitter: {
    card: "summary_large_image",
    title: `${site.brand} | ${site.position}`,
    description: site.description,
  },

  robots: {
    index: true,
    follow: true,
  },
};

/* ─────────────────────────────────────────
   Browser viewport
───────────────────────────────────────── */

export const viewport: Viewport = {
  themeColor: "#0b0c0e",
  colorScheme: "dark",
};

/* ─────────────────────────────────────────
   Root layout
───────────────────────────────────────── */

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        {/* Preserve readable content when JavaScript is disabled. */}
        <noscript>
          <style>
            {`
              [data-reveal] {
                opacity: 1 !important;
                transform: none !important;
              }
            `}
          </style>
        </noscript>

        {/* Keyboard accessibility */}
        <a
          href="#main"
          className="sr-only z-50 rounded bg-blue px-4 py-3 text-bg focus:fixed focus:left-3 focus:top-3 focus:not-sr-only"
        >
          Skip to content
        </a>

        <MotionProvider>
          <SiteHeader />

          <main id="main" tabIndex={-1}>
            {children}
          </main>

          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
