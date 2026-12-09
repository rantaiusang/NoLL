
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/layout/Section";
import { ContactForm } from "@/components/sections/ContactForm";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { safeUrl } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact NoL for website development, digital projects, technical collaboration and technology discussions.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Let's build something meaningful"
        intro="Have a project in mind, need a digital solution, or want to discuss technology? Send NoL an inquiry using the contact form."
      />

      <section
        aria-label="Contact information and inquiry form"
        className="border-t border-line py-14 md:py-20"
      >
        <Container className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          {/* Inquiry form */}
          <div className="rounded-lg border border-line bg-raised p-6 md:p-10">
            <p className="font-mono text-sm text-cyan">
              CONTACT FORM
            </p>

            <h2 className="mt-3 text-2xl font-semibold">
              Send an inquiry
            </h2>

            <p className="mt-2 max-w-xl text-secondary">
              Tell us a little about your project, requirements or
              collaboration idea. Your email application will open
              with the message ready to send.
            </p>

            <div className="mt-8">
              <ContactForm recipient={site.email} />
            </div>
          </div>

          {/* Public contact information */}
          <aside className="rounded-lg border border-line bg-surface p-6 md:p-10">
            <h2 className="text-2xl font-semibold">
              Contact Details
            </h2>

            <p className="mt-2 text-secondary">
              You can also contact NoL directly through the public
              email address below.
            </p>

            <div className="mt-6 border-t border-line pt-5">
              <p className="font-mono text-xs text-muted">
                EMAIL ADDRESS
              </p>

              <p className="mt-2 break-all font-medium">
                {site.email}
              </p>

              <a
                href={`mailto:${site.email}`}
                className="mt-5 inline-flex min-h-11 items-center justify-center rounded border border-line px-4 text-sm font-medium transition-colors hover:border-blue hover:text-blue"
              >
                Open email application
              </a>
            </div>

            <div className="mt-8 border-t border-line pt-6">
              <h3 className="font-mono text-sm text-muted">
                PUBLIC PROFILES
              </h3>

              <p className="mt-2 text-sm text-secondary">
                Follow NoL's public development work and
                technology projects.
              </p>

              {site.socials.length > 0 ? (
                <ul className="mt-4">
                  {site.socials.map((social) => {
                    const url = safeUrl(social.url);

                    return (
                      <li
                        key={social.label}
                        className="flex min-h-12 items-center justify-between gap-4 border-b border-line"
                      >
                        <span>{social.label}</span>

                        {url ? (
                          <ExternalLink href={url}>
                            Open profile
                          </ExternalLink>
                        ) : (
                          <span className="font-mono text-xs text-muted">
                            Not published
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-secondary">
                  Public profiles are not available yet.
                </p>
              )}
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
