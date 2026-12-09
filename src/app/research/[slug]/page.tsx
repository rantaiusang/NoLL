
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/layout/Section";
import { TextLink } from "@/components/ui/Button";

import { notes } from "@/content/research";
import { pageMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/utils";

import type { NoteBlock } from "@/types/content";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return notes.map((note) => ({
    slug: note.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const note = notes.find((item) => item.slug === slug);

  if (!note) {
    return {};
  }

  return pageMetadata({
    title: note.title,
    description: note.summary,
    path: `/research/${slug}`,
  });
}

function Block({ block }: { block: NoteBlock }) {
  switch (block.type) {
    case "heading":
      return (
        <h2 className="pt-5 text-xl font-semibold leading-8 text-fg md:text-2xl">
          {block.text}
        </h2>
      );

    case "list":
      return (
        <ul className="list-disc space-y-2 pl-6 leading-7 marker:text-cyan">
          {block.items.map((item, index) => (
            <li key={`${index}-${item}`}>
              {item}
            </li>
          ))}
        </ul>
      );

    case "code":
      return (
        <pre
          tabIndex={0}
          className="overflow-x-auto rounded-lg border border-line bg-surface p-4 font-mono text-sm leading-6 text-fg"
        >
          <code>{block.code}</code>
        </pre>
      );

    default:
      return (
        <p className="leading-8">
          {block.text}
        </p>
      );
  }
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;

  const note = notes.find((item) => item.slug === slug);

  if (!note) {
    notFound();
  }

  return (
    <article>
      <PageHeader
        eyebrow={`${note.kind} · ${note.topic} · ${formatDate(note.date)}`}
        title={note.title}
        intro={note.summary}
      />

      <section
        aria-label="Research article"
        className="border-t border-line py-14 md:py-20"
      >
        <Container>
          <div className="mx-auto max-w-[68ch]">
            <div className="space-y-6 text-secondary">
              {note.body.map((block, index) => (
                <Block
                  key={`${note.slug}-block-${index}`}
                  block={block}
                />
              ))}
            </div>

            <div className="mt-12 border-t border-line pt-6">
              <TextLink href="/research">
                Back to research
              </TextLink>
            </div>
          </div>
        </Container>
      </section>
    </article>
  );
}
