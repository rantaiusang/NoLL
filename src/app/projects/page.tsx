
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/layout/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ContactCta } from "@/components/sections/ContactCta";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Explore NoL's digital platforms, software projects, technical experiments and ongoing development work.",
  path: "/projects",
});

export default function ProjectsPage() {
  const groups = [
    {
      title: "Existing Projects",
      description:
        "Projects and platforms that already exist and can be explored.",
      items: projects.filter(
        (project) => project.status === "Existing"
      ),
    },
    {
      title: "In Progress",
      description:
        "Projects currently undergoing development, improvement or implementation.",
      items: projects.filter(
        (project) => project.status === "In Progress"
      ),
    },
    {
      title: "Planned & Exploration",
      description:
        "Ideas and technical directions that have not yet reached active implementation.",
      items: projects.filter(
        (project) =>
          project.status !== "Existing" &&
          project.status !== "In Progress"
      ),
    },
  ];

  const hasProjects = projects.length > 0;

  return (
    <>
      <PageHeader
        eyebrow="Projects & Development"
        title="Ideas translated into working projects"
        intro="Explore NoL's digital platforms, development work and technology experiments. Each project is presented with its current status and available technical details."
      />

      {hasProjects ? (
        groups.map((group, groupIndex) =>
          group.items.length > 0 ? (
            <section
              key={group.title}
              aria-label={group.title}
              className="border-t border-line py-14 md:py-20"
            >
              <Container>
                <div className="mb-8 max-w-2xl">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">
                    Development Status
                  </p>

                  <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-[2rem]">
                    {group.title}
                  </h2>

                  <p className="mt-3 text-secondary">
                    {group.description}
                  </p>
                </div>

                <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((project, index) => (
                    <li key={project.slug}>
                      <Reveal
                        delay={(index % 3) * 0.08}
                        className="h-full"
                      >
                        <ProjectCard
                          project={project}
                          heading="h3"
                        />
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </Container>
            </section>
          ) : null
        )
      ) : (
        <section className="border-t border-line py-20">
          <Container>
            <div className="max-w-xl">
              <h2 className="text-2xl font-semibold">
                Projects are being prepared
              </h2>

              <p className="mt-3 text-secondary">
                NoL's project portfolio will appear here as projects
                become available for public presentation.
              </p>
            </div>
          </Container>
        </section>
      )}

      <ContactCta />
    </>
  );
}
