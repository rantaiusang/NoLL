import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { ContactCta } from "@/components/sections/ContactCta";
import { TextLink } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { about } from "@/content/about";
import { domains } from "@/content/expertise";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description: "The philosophy, learning journey, interests and principles behind NoL.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title="An independent builder, still learning in earnest" intro={site.introduction} />

      <Section eyebrow="Introduction" title={site.publicName || "Personal introduction"}>
        {site.biography.length ? (
          <div className="max-w-[68ch] space-y-4 text-secondary">
            {site.biography.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ) : (
          <Placeholder title="Biography not published yet" text="A personal introduction will appear here." />
        )}
      </Section>

      <Section eyebrow="Philosophy" title="How I approach technology" tone="surface">
        <ul className="max-w-3xl border-t border-line">
          {about.philosophy.map((line) => (
            <li key={line} className="border-b border-line py-5 text-lg md:text-xl">{line}</li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Journey" title="Independent learning journey">
        <p className="max-w-[68ch] text-secondary">{about.journey}</p>
        <div className="mt-4">
          <TextLink href="/research#learning-in-public">See the learning log</TextLink>
        </div>
      </Section>

      <Section eyebrow="Interests" title="Technical interests" tone="surface">
        <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {domains.map((domain) => (
            <li key={domain.slug} className="bg-bg p-5">{domain.name}</li>
          ))}
        </ul>
        <div className="mt-4">
          <TextLink href="/expertise">Where I am in each</TextLink>
        </div>
      </Section>

      <Section eyebrow="Vision" title="Long-term vision">
        <p className="max-w-[68ch] text-lg leading-7 text-secondary">{about.vision}</p>
      </Section>

      <Section eyebrow="Principles" title="Personal principles" tone="surface">
        <dl className="border-t border-line">
          {about.principles.map((principle) => (
            <div key={principle.title} className="grid gap-2 border-b border-line py-5 md:grid-cols-[16rem_1fr]">
              <dt className="font-semibold">{principle.title}</dt>
              <dd className="text-secondary">{principle.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <ContactCta />
    </>
  );
}
