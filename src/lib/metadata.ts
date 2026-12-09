
import type { Metadata } from "next";

import { site } from "@/content/site";
import { safeUrl } from "@/lib/utils";

/**
 * Resolve the canonical production URL.
 *
 * Priority:
 * 1. NEXT_PUBLIC_SITE_URL
 * 2. Site domain from content configuration
 * 3. Vercel production URL
 * 4. Local development fallback
 */
function resolveSiteUrl(): string {
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

  const candidate =
    safeUrl(process.env.NEXT_PUBLIC_SITE_URL ?? "") ??
    safeUrl(site.domain) ??
    (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");

  return candidate.replace(/\/+$/, "");
}

export const siteUrl = resolveSiteUrl();

/**
 * Default social sharing image.
 * Recommended dimensions: 1200 × 630 pixels.
 */
export const ogImage = {
  url: `${siteUrl}/images/og.png`,
  width: 1200,
  height: 630,
  alt: `${site.brand}: ${site.tagline}`,
};

type PageMetadataProps = {
  title: string;
  description: string;
  path: string;
};

/**
 * Generates consistent SEO and social metadata for each page.
 */
export function pageMetadata({
  title,
  description,
  path,
}: PageMetadataProps): Metadata {
  const normalizedPath = path.startsWith("/")
    ? path
    : `/${path}`;

  const canonicalUrl =
    normalizedPath === "/"
      ? siteUrl
      : `${siteUrl}${normalizedPath}`;

  const fullTitle =
    normalizedPath === "/"
      ? `${site.brand} | ${site.position}`
      : `${title} | ${site.brand}`;

  return {
    title: {
      absolute: fullTitle,
    },

    description,

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: site.brand,
      type: "website",
      images: [ogImage],
    },

    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}
