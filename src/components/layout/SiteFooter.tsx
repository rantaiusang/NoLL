
import Link from "next/link";

import { Container } from "@/components/layout/Section";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Logo } from "@/components/ui/Logo";
import { navigation } from "@/content/navigation";
import { site } from "@/content/site";
import { safeUrl } from "@/lib/utils";

export function SiteFooter() {
  const socials = site.socials.flatMap((item) => {
    const url = safeUrl(item.url);

    return url
      ? [{ label: item.label, url }]
      : [];
  });

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface">
      <Container className="grid gap-10 py-14 md:grid-cols-[2fr_1fr_1fr]">
        {/* Brand information */}
        <div>
          <Logo />

          <p className="mt-4 max-w-sm text-secondary">
            {site.tagline}
          </p>

          <p className="mt-3 font-mono text-sm text-muted">
            {site.position}
          </p>
        </div>

        {/* Site navigation */}
        <nav aria-label="Footer navigation">
          <h2 className="font-mono text-sm text-muted">
            Explore
          </h2>

          <ul className="mt-2 grid grid-cols-2 md:grid-cols-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-secondary transition-colors hover:text-fg"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* External profiles */}
        <div>
          <h2 className="font-mono text-sm text-muted">
            Elsewhere
          </h2>

          {socials.length > 0 ? (
            <ul className="mt-2">
              {socials.map((item) => (
                <li key={item.label}>
                  <ExternalLink href={item.url}>
                    {item.label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-secondary">
              Profiles not published yet.
            </p>
          )}
        </div>
      </Container>

      {/* Copyright */}
      <Container className="border-t border-line py-6">
        <p className="font-mono text-xs text-muted">
          © {currentYear} {site.publicName || site.brand}
        </p>
      </Container>
    </footer>
  );
}
