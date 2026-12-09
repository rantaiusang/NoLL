import type { Metadata } from "next";
import { site } from "@/content/site";
import { safeUrl } from "@/lib/utils";

function resolveSiteUrl(): string {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const candidate =
    safeUrl(process.env.NEXT_PUBLIC_SITE_URL ?? "") ??
    safeUrl(site.domain) ??
    (vercel ? `https://${vercel}` : "http://localhost:3000");
  return candidate.replace(/\/$/, "");
}

export const siteUrl = resolveSiteUrl();

export const ogImage = { url: "/images/og.png", width: 1200, height: 630, alt: `${site.brand}: ${site.tagline}` };

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = path === "/" ? `${site.brand} | ${site.position}` : `${title} | ${site.brand}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, siteName: site.brand, type: "website", images: [ogImage] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [ogImage.url] },
  };
}
