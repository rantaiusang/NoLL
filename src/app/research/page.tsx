
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { LearningLog } from "@/components/research/LearningLog";
import {
  PublishedNotes,
  ResearchPlans,
} from "@/components/research/NoteList";
import { ContactCta } from "@/components/sections/ContactCta";

import { currentFocus } from "@/content/learning";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Research",
  description:
    "Explore NoL's technical notes, quantum computing study directions, post-quantum cryptography and documented learning progress.",
  path: "/research",
});

const topics = [
  "Quantum Computing",
  "Quantum Algorithms",
  "Quantum Information",
  "Post-Quantum Cryptography",
  "Cryptography",
  "Cybersecurity",
  "Artificial Intelligence",
  "Emerging Technologies",
];

const records = [
  "Current learning focus",
  "Technical experiments",
  "Development progress",
  "Project milestones",
  "Technical challenges",
  "Lessons learned",
  "Research directions",
];

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research & Exploration"
        title="Questions before conclusions"
        intro="A space for technical study, research notes and documented learning. Published findings, future research questions and ongoing learning activities are kept clearly separate."
      />

      {/* Published research */}
      <Section
        id="published"
        eyebrow="Published Work"
        title="Technical notes and articles"
        intro="Research notes, technical explanations and documented experiments that have been written and published."
      >
        <PublishedNotes />
      </Section>

      {/* Research plans */}
      <Section
        id="plans"
        eyebrow="Future Exploration"
        title="Research questions and study directions"
        intro="These topics represent questions NoL intends to investigate. They are research directions, not completed studies or established findings."
        tone="surface"
      >
        <ul
          aria-label="Research areas"
          className="mb-8 flex flex-wrap gap-2"
        >
          {topics.map((topic) => (
            <li
              key={topic}
              className="rounded border border-line px-3 py-2 font-mono text-xs text-secondary"
            >
              {topic}
            </li>
          ))}
        </ul>

        <ResearchPlans />
      </Section>

      {/* Learning in public */}
      <Section
        id="learning-in-public"
        eyebrow="Documented Progress"
        title="Learning in Public"
        intro="A transparent record of the learning process, technical development, experiments and lessons along the way."
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h3 className="font-mono text-sm text-muted">
              Current Learning Focus
            </h3>

            <ul className="mt-3 border-t border-line">
              {currentFocus.map((item) => (
                <li
                  key={item}
                  className="border-b border-line py-3 text-secondary"
                >
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-line pt-6">
              <h3 className="font-mono text-sm text-muted">
                What Gets Documented
              </h3>

              <ul className="mt-3 space-y-2 text-sm leading-6 text-secondary">
                {records.map((record) => (
                  <li
                    key={record}
                    className="flex items-start gap-3"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rotate-45 bg-cyan"
                    />
                    {record}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <LearningLog />
          </div>
        </div>
      </Section>

      <ContactCta />
    </>
  );
}
