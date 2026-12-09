
import { Mail } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/layout/Section";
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
        eyebrow="Contact"
        title="Let's build something meaningful"
        intro="Have a project in mind, need a digital solution, or want to discuss technology? Get in touch with NoL."
      />

      <section
        aria-label="Contact channels"
        className="border-t border-line py-14 md:py-20"
      >
        <Container className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <div className="rounded-lg border border-line bg-raised p-6 md:p-10">
            <Mail
              aria-hidden
              className="size-6 text-cyan"
              strokeWidth={1.5}
            />

            <h2 className="mt-6 text-2xl font-semibold">
              Email
            </h2>

            <p className="mt-2 text-secondary">
              For project inquiries, website development, digital services,
              technical collaboration and general questions.
            </p>

            {site.email ? (
              <>
                <p className="mt-5 break-all font-medium">
                  {site.email}
                </p>

                <a
                  href={`mailto:${site.email}`}
                  className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded bg-blue px-5 font-medium text-bg transition hover:bg-blue-hover active:scale-[0.98] sm:w-auto"
                >
                  Write an email
                </a>
              </>
            ) : (
              <p className="mt-5 text-secondary">
                A public email address has not been published yet.
              </p>
            )}
          </div>

          <div className="rounded-lg border border-line bg-surface p-6 md:p-10">
            <h2 className="text-2xl font-semibold">
              Public Profiles
            </h2>

            <p className="mt-2 text-secondary">
              Follow the public development work and technical projects.
            </p>

            <ul className="mt-6 border-t border-line">
              {site.socials.map((social) => {
                const url = safeUrl(social.url);

                return (
                  <li
                    key={social.label}
                    className="flex min-h-14 items-center justify-between gap-4 border-b border-line"
                  >
                    <span>{social.label}</span>

                    {url ? (
                      <ExternalLink href={url}>
                        Open profile
                      </ExternalLink>
                    ) : (
                      <span className="font-mono text-sm text-muted">
                        Not published yet
                      </span>
                    )}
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
