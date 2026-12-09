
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
  description:
    "Discover NoL's philosophy, technology direction, development journey, vision and working principles.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About NoL"
        title="Exploring the future. Building with purpose."
        intro={site.introduction}
      />

      {/* Introduction */}
      <Section
        eyebrow="Introduction"
        title="An independent technology studio"
        intro="A space for exploring emerging technologies and developing practical digital solutions."
      >
        <div className="max-w-[68ch] space-y-4 text-secondary">
          {about.journey}
        </div>

        {site.biography.length > 0 && (
          <div className="mt-8 border-t border-line pt-6">
            <h3 className="text-lg font-semibold">
              About the founder
            </h3>

            <div className="mt-4 space-y-4 text-secondary">
              {site.biography.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        )}
      </Section>

      {/* Philosophy */}
      <Section
        eyebrow="Philosophy"
        title="How NoL approaches technology"
        tone="surface"
      >
        <ul className="max-w-3xl border-t border-line">
          {about.philosophy.map((line) => (
            <li
              key={line}
              className="border-b border-line py-5 text-lg md:text-xl"
            >
              {line}
            </li>
          ))}
        </ul>
      </Section>

      {/* Development journey */}
      <Section
        eyebrow="Development Journey"
        title="Learning, experimenting and building"
        intro="Technology development is a continuous process. Understanding the foundations matters as much as creating practical applications."
      >
        <p className="max-w-[68ch] text-secondary">
          NoL combines independent learning, technical experimentation
          and practical development. Progress is documented according
          to what is actually being studied, tested and built.
        </p>

        <div className="mt-6">
          <TextLink href="/research#learning-in-public">
            Explore the learning log
          </TextLink>
        </div>
      </Section>

      {/* Technology interests */}
      <Section
        eyebrow="Technology Interests"
        title="Fields of exploration and development"
        tone="surface"
      >
        <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {domains.map((domain) => (
            <li
              key={domain.slug}
              className="bg-bg p-5"
            >
              <h3 className="font-medium">
                {domain.name}
              </h3>

              <p className="mt-2 text-sm text-secondary">
                {domain.summary}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <TextLink href="/expertise">
            Explore technology capabilities
          </TextLink>
        </div>
      </Section>

      {/* Vision */}
      <Section
        eyebrow="Vision"
        title="A long-term direction"
      >
        <p className="max-w-[68ch] text-lg leading-7 text-secondary">
          {about.vision}
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-line bg-surface p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-cyan">
              Future exploration
            </p>

            <h3 className="mt-3 text-xl font-semibold">
              Advanced Technology
            </h3>

            <p className="mt-2 text-secondary">
              Quantum computing, artificial intelligence,
              cryptography and emerging systems.
            </p>
          </div>

          <div className="rounded-lg border border-line bg-surface p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-cyan">
              Practical direction
            </p>

            <h3 className="mt-3 text-xl font-semibold">
              Digital Engineering
            </h3>

            <p className="mt-2 text-secondary">
              Websites, software, digital platforms and
              practical technology services.
            </p>
          </div>
        </div>
      </Section>

      {/* Working principles */}
      <Section
        eyebrow="Working Principles"
        title="Principles behind the work"
        tone="surface"
      >
        <dl className="border-t border-line">
          {about.principles.map((principle) => (
            <div
              key={principle.title}
              className="grid gap-2 border-b border-line py-5 md:grid-cols-[16rem_1fr]"
            >
              <dt className="font-semibold">
                {principle.title}
              </dt>

              <dd className="text-secondary">
                {principle.text}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <ContactCta />
    </>
  );
}
