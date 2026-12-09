import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/layout/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ContactCta } from "@/components/sections/ContactCta";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Projects",
  description: "Software projects, experiments and plans from NoL, each with its current status.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="What is being built"
        intro="Every entry states its status. Details are added as they can be stated factually."
      />
      <section aria-label="Project list" className="border-t border-line py-14 md:py-20">
        <Container>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <li key={project.slug}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <ProjectCard project={project} heading="h2" />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <ContactCta />
    </>
  );
}
