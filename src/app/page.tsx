import { Hero } from "@/components/hero/Hero";
import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { LearningLog } from "@/components/research/LearningLog";
import { PublishedNotes, ResearchPlans } from "@/components/research/NoteList";
import { ContactCta } from "@/components/sections/ContactCta";
import { DomainIndex } from "@/components/sections/DomainIndex";
import { Roadmap } from "@/components/sections/Roadmap";
import { SectionIndicator } from "@/components/sections/SectionIndicator";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { currentFocus } from "@/content/learning";
import { projects } from "@/content/projects";
import { notes } from "@/content/research";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: "Home", description: site.description, path: "/" });

const indicator = [
  { id: "top", label: "Intro" },
  { id: "focus", label: "Focus" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "learning", label: "Learning" },
  { id: "direction", label: "Direction" },
  { id: "contact", label: "Contact" },
];

export default function HomePage() {
  return (
    <>
      <SectionIndicator sections={indicator} />
      <Hero />

      <Section id="focus" eyebrow="Technology focus" title="Eight connected domains" intro="Each label states where I actually am, not where I want to be.">
        <DomainIndex />
      </Section>

      <Section id="projects" eyebrow="Selected projects" title="Work and work in progress" tone="surface">
        <ul className="grid gap-4 md:grid-cols-3">
          {projects.filter((project) => project.featured).map((project, i) => (
            <li key={project.slug}>
              <Reveal delay={i * 0.08} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <TextLink href="/projects">All projects</TextLink>
        </div>
      </Section>

      <Section id="research" eyebrow="Research" title="Notes and open questions" intro="Published work and future plans are kept separate.">
        {notes.length > 0 ? <PublishedNotes limit={3} /> : <ResearchPlans limit={3} />}
        <div className="mt-6">
          <TextLink href="/research">Research and learning</TextLink>
        </div>
      </Section>

      <Section id="learning" eyebrow="Learning journey" title="Learning in Public" tone="surface">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h3 className="font-mono text-sm text-muted">Current focus</h3>
            <ul className="mt-3 border-t border-line">
              {currentFocus.map((item) => (
                <li key={item} className="border-b border-line py-3">{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <LearningLog limit={3} />
            <div className="mt-6">
              <TextLink href="/research#learning-in-public">Full learning log</TextLink>
            </div>
          </div>
        </div>
      </Section>

      <Section id="direction" eyebrow="Future direction" title="From foundations to an independent technology business">
        <Roadmap />
      </Section>

      <ContactCta id="contact" />
    </>
  );
}
