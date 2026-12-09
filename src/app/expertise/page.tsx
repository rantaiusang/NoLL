import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { ContactCta } from "@/components/sections/ContactCta";
import { DomainIndex } from "@/components/sections/DomainIndex";
import { Roadmap } from "@/components/sections/Roadmap";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { pageMetadata } from "@/lib/metadata";
import type { CapabilityLevel } from "@/types/content";

export const metadata = pageMetadata({
  title: "Expertise",
  description: "Eight technology domains, each with an honest capability label: working with, studying or exploring.",
  path: "/expertise",
});

const legend: Array<{ level: CapabilityLevel; meaning: string }> = [
  { level: "Working With", meaning: "Used in real work that can be shown." },
  { level: "Studying", meaning: "Actively learning the foundations and practising." },
  { level: "Exploring", meaning: "Early reading and small experiments." },
];

export default function ExpertisePage() {
  return (
    <>
      <PageHeader
        eyebrow="Expertise"
        title="Capabilities, labelled honestly"
        intro="These are areas of work and study. None of the labels claims mastery."
      />
      <section aria-label="What the labels mean" className="border-t border-line">
        <dl className="mx-auto grid max-w-[1296px] gap-5 px-4 py-8 md:grid-cols-3 md:px-8 lg:px-12">
          {legend.map((item) => (
            <div key={item.level}>
              <dt><StatusBadge label={item.level} /></dt>
              <dd className="mt-2 text-sm text-secondary">{item.meaning}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="border-t border-line pb-16">
        <div className="mx-auto max-w-[1296px] px-4 md:px-8 lg:px-12">
          <DomainIndex detailed />
        </div>
      </section>
      <Section eyebrow="Roadmap" title="Where this is heading" tone="surface">
        <Roadmap />
      </Section>
      <ContactCta />
    </>
  );
}
