import { Mail } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/layout/Section";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { safeUrl } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Contact",
  description: "How to reach NoL by email and public profiles.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Get in touch" intro="For questions, corrections or conversations about the work." />
      <section aria-label="Contact channels" className="border-t border-line py-14 md:py-20">
        <Container className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <div className="rounded-lg border border-line bg-raised p-6 md:p-10">
            <Mail aria-hidden className="size-6 text-cyan" strokeWidth={1.5} />
            <h2 className="mt-6 text-2xl font-semibold">Email</h2>
            {site.email ? (
              <>
                <p className="mt-2 break-all text-secondary">{site.email}</p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded bg-blue px-5 font-medium text-bg transition hover:bg-blue-hover active:scale-[0.98] sm:w-auto"
                >
                  Write an email
                </a>
              </>
            ) : (
              <p className="mt-2 text-secondary">A public email address has not been published yet.</p>
            )}
          </div>
          <div className="rounded-lg border border-line bg-surface p-6 md:p-10">
            <h2 className="text-2xl font-semibold">Profiles</h2>
            <ul className="mt-4 border-t border-line">
              {site.socials.map((social) => {
                const url = safeUrl(social.url);
                return (
                  <li key={social.label} className="flex min-h-14 items-center justify-between gap-4 border-b border-line">
                    <span>{social.label}</span>
                    {url ? <ExternalLink href={url}>Open</ExternalLink> : <span className="font-mono text-sm text-muted">Not published yet</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
