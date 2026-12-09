import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { LearningLog } from "@/components/research/LearningLog";
import { PublishedNotes, ResearchPlans } from "@/components/research/NoteList";
import { ContactCta } from "@/components/sections/ContactCta";
import { currentFocus } from "@/content/learning";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Research",
  description: "Technical notes, research plans and the Learning in Public log of NoL.",
  path: "/research",
});

const topics = ["Cybersecurity", "Cryptography", "Post-Quantum Cryptography", "Quantum Computing", "Emerging Technologies"];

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
        eyebrow="Research"
        title="Study, written down"
        intro="Technical notes, research articles and learning documentation. Published work is marked apart from plans."
      />
      <Section id="published" eyebrow="Published" title="Notes and articles">
        <PublishedNotes />
      </Section>
      <Section id="plans" eyebrow="Not yet researched" title="Future research plans" intro="Questions I intend to study. These are not results." tone="surface">
        <ul aria-label="Topics" className="mb-8 flex flex-wrap gap-2">
          {topics.map((topic) => (
            <li key={topic} className="rounded border border-line px-3 py-1.5 font-mono text-xs text-secondary">{topic}</li>
          ))}
        </ul>
        <ResearchPlans />
      </Section>
      <Section
        id="learning-in-public"
        eyebrow="Documented progress"
        title="Learning in Public"
        intro="A running record of focus, experiments, challenges and lessons."
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h3 className="font-mono text-sm text-muted">Current focus</h3>
            <ul className="mt-3 border-t border-line">
              {currentFocus.map((item) => (
                <li key={item} className="border-b border-line py-3">{item}</li>
              ))}
            </ul>
            <h3 className="mt-8 font-mono text-sm text-muted">What gets recorded</h3>
            <p className="mt-3 text-secondary">{records.join(", ")}.</p>
          </div>
          <LearningLog />
        </div>
      </Section>
      <ContactCta />
    </>
  );
}
