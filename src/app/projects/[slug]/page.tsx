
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

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return {};
  }

  return pageMetadata({
    title: project.name,
    description: project.summary,
    path: `/projects/${slug}`,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  const live = safeUrl(project.liveUrl);
  const repo = safeUrl(project.repoUrl);

  return (
    <>
      <PageHeader
        eyebrow="Selected Project"
        title={project.name}
        intro={project.summary}
      />

      <section className="border-t border-line py-14 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          {/* Project overview */}
          <article>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">
              Project Overview
            </p>

            <h2 className="mt-3 text-2xl font-semibold">
              About this project
            </h2>

            {project.description.length > 0 ? (
              <div className="mt-5 max-w-[68ch] space-y-4 leading-7 text-secondary">
                {project.description.map((paragraph, index) => (
                  <p key={`${project.slug}-description-${index}`}>
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : (
              <div className="mt-5">
                <Placeholder
                  title="Description not published yet"
                  text="Project goals, development approach and lessons will be added here."
                />
              </div>
            )}

            <div className="mt-10 border-t border-line pt-6">
              <TextLink href="/projects">
                Back to all projects
              </TextLink>
            </div>
          </article>

          {/* Project information */}
          <aside className="h-fit rounded-lg border border-line bg-surface p-6 md:p-8">
            <h2 className="text-lg font-semibold">
              Project Information
            </h2>

            <dl className="mt-6">
              <div className="border-t border-line py-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                  Status
                </dt>

                <dd className="mt-2">
                  <StatusBadge
                    label={project.status ?? "To be confirmed"}
                  />
                </dd>
              </div>

              <div className="border-t border-line py-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                  Areas
                </dt>

                <dd className="mt-2 text-sm leading-6">
                  {project.areas.length > 0
                    ? project.areas.join(" / ")
                    : "Not listed yet"}
                </dd>
              </div>

              <div className="border-t border-line py-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                  Technology Stack
                </dt>

                <dd className="mt-2 flex flex-wrap gap-2">
                  {project.stack.length > 0 ? (
                    project.stack.map((technology) => (
                      <span
                        key={technology}
                        className="rounded border border-line px-2.5 py-1 font-mono text-xs text-secondary"
                      >
                        {technology}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-secondary">
                      Not listed yet
                    </span>
                  )}
                </dd>
              </div>

              <div className="border-t border-line py-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                  Project Links
                </dt>

                <dd className="mt-3 flex flex-col items-start gap-3">
                  {live && (
                    <ExternalLink href={live}>
                      Visit live project
                    </ExternalLink>
                  )}

                  {repo && (
                    <ExternalLink href={repo}>
                      View source code
                    </ExternalLink>
                  )}

                  {!live && !repo && (
                    <span className="text-sm text-secondary">
                      No public links available yet.
                    </span>
                  )}
                </dd>
              </div>
            </dl>
          </aside>
        </Container>
      </section>
    </>
  );
}
