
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
  description:
    "Explore NoL's technology domains across practical digital engineering, quantum computing and emerging technology exploration.",
  path: "/expertise",
});

const legend: Array<{
  level: CapabilityLevel;
  meaning: string;
}> = [
  {
    level: "Working With",
    meaning:
      "Technology used in actual projects or practical work that can be demonstrated.",
  },
  {
    level: "Studying",
    meaning:
      "Actively learning the foundations and developing practical understanding through study and practice.",
  },
  {
    level: "Exploring",
    meaning:
      "Investigating concepts, technical foundations and potential applications through reading and early experiments.",
  },
];

export default function ExpertisePage() {
  return (
    <>
      <PageHeader
        eyebrow="Technology & Capabilities"
        title="Understanding technology. Building capability."
        intro="NoL explores advanced technologies while developing practical digital engineering capabilities. Each domain is labelled according to its actual stage of work, learning or exploration."
      />

      {/* Capability level guide */}
      <section
        aria-label="Capability level definitions"
        className="border-t border-line"
      >
        <div className="mx-auto grid max-w-[1296px] gap-5 px-4 py-8 md:grid-cols-3 md:px-8 lg:px-12">
          {legend.map((item) => (
            <div key={item.level}>
              <h2>
                <StatusBadge label={item.level} />
              </h2>

              <p className="mt-3 text-sm leading-6 text-secondary">
                {item.meaning}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Technology domains */}
      <section
        aria-label="Technology domains"
        className="border-t border-line pb-16"
      >
        <div className="mx-auto max-w-[1296px] px-4 md:px-8 lg:px-12">
          <DomainIndex detailed />
        </div>
      </section>

      {/* Development roadmap */}
      <Section
        eyebrow="Roadmap"
        title="Where this is heading"
        intro="A long-term direction connecting technical foundations, practical engineering and advanced technology exploration."
        tone="surface"
      >
        <Roadmap />
      </Section>

      <ContactCta />
    </>
  );
}
