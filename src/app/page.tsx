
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

export const metadata = pageMetadata({
  title: "Home",
  description: site.description,
  path: "/",
});

const indicator = [
  { id: "top", label: "Intro" },
  { id: "focus", label: "Technology" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "learning", label: "Learning" },
  { id: "direction", label: "Roadmap" },
  { id: "contact", label: "Contact" },
];

export default function HomePage() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <>
      <SectionIndicator sections={indicator} />

      <Hero />

      <Section
        id="focus"
        eyebrow="Technology focus"
        title="Exploring the foundations of tomorrow"
        intro="NoL explores quantum computing and emerging technologies while developing practical digital solutions. Each field is presented according to its actual stage of exploration or implementation."
      >
        <DomainIndex />
      </Section>

      <Section
        id="projects"
        eyebrow="Selected projects"
        title="Ideas translated into working projects"
        intro="A collection of digital platforms, experiments and ongoing development work."
        tone="surface"
      >
        <ul className="grid gap-4 md:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <li key={project.slug}>
              <Reveal delay={index * 0.08} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <TextLink href="/projects">Explore all projects</TextLink>
        </div>
      </Section>

      <Section
        id="research"
        eyebrow="Research and exploration"
        title="Questions before conclusions"
        intro="Quantum computing, algorithms, quantum information and post-quantum cryptography are explored through study, technical questions and documented experiments. Published notes remain separate from future research plans."
      >
        {notes.length > 0 ? (
          <PublishedNotes limit={3} />
        ) : (
          <ResearchPlans limit={3} />
        )}

        <div className="mt-6">
          <TextLink href="/research">Explore research and learning</TextLink>
        </div>
      </Section>

      <Section
        id="learning"
        eyebrow="Learning journey"
        title="Building knowledge through practice"
        tone="surface"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h3 className="font-mono text-sm text-muted">
              Current learning focus
            </h3>

            <ul className="mt-3 border-t border-line">
              {currentFocus.map((item) => (
                <li key={item} className="border-b border-line py-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <LearningLog limit={3} />

            <div className="mt-6">
              <TextLink href="/research#learning-in-public">
                View the full learning log
              </TextLink>
            </div>
          </div>
        </div>
      </Section>

      <Section
        id="direction"
        eyebrow="Future direction"
        title="From technical foundations to an independent technology studio"
        intro="The roadmap connects practical engineering and digital services with the long-term exploration of advanced technologies."
      >
        <Roadmap />
      </Section>

      <ContactCta id="contact" />
    </>
  );
}
