import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/layout/Section";
import { TextLink } from "@/components/ui/Button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Placeholder } from "@/components/ui/Placeholder";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";
import { safeUrl } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return pageMetadata({ title: project.name, description: project.summary, path: `/projects/${slug}` });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const live = safeUrl(project.liveUrl);
  const repo = safeUrl(project.repoUrl);

  return (
    <>
      <PageHeader eyebrow="Project" title={project.name} intro={project.summary} />
      <section className="border-t border-line py-14 md:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h2 className="text-2xl font-semibold">Overview</h2>
            {project.description.length ? (
              <div className="mt-5 max-w-[68ch] space-y-4 text-secondary">
                {project.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ) : (
              <div className="mt-5">
                <Placeholder title="Description not published yet" text="Goals, approach and lessons will be added here." />
              </div>
            )}
            <div className="mt-8">
              <TextLink href="/projects">Back to all projects</TextLink>
            </div>
          </div>
          <dl className="h-fit rounded-lg border border-line bg-surface p-6">
            <dt className="font-mono text-sm text-muted">Status</dt>
            <dd className="mt-2"><StatusBadge label={project.status ?? "To be confirmed"} /></dd>
            <dt className="mt-6 font-mono text-sm text-muted">Areas</dt>
            <dd className="mt-1">{project.areas.join(", ")}</dd>
            <dt className="mt-6 font-mono text-sm text-muted">Stack</dt>
            <dd className="mt-1">{project.stack.length ? project.stack.join(", ") : "Not listed yet"}</dd>
            <dt className="mt-6 font-mono text-sm text-muted">Links</dt>
            <dd className="mt-1 flex flex-col items-start">
              {live && <ExternalLink href={live}>Visit project</ExternalLink>}
              {repo && <ExternalLink href={repo}>Source code</ExternalLink>}
              {!live && !repo && "No public links yet"}
            </dd>
          </dl>
        </Container>
      </section>
    </>
  );
}
