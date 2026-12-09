import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/layout/Section";
import { TextLink } from "@/components/ui/Button";
import { notes } from "@/content/research";
import { pageMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/utils";
import type { NoteBlock } from "@/types/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return notes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = notes.find((item) => item.slug === slug);
  if (!note) return {};
  return pageMetadata({ title: note.title, description: note.summary, path: `/research/${slug}` });
}

function Block({ block }: { block: NoteBlock }) {
  switch (block.type) {
    case "heading":
      return <h2 className="pt-4 text-2xl font-semibold text-fg">{block.text}</h2>;
    case "list":
      return (
        <ul className="list-disc space-y-2 pl-5">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "code":
      return (
        <pre tabIndex={0} className="overflow-x-auto rounded-lg border border-line bg-surface p-4 font-mono text-sm text-fg">
          <code>{block.code}</code>
        </pre>
      );
    default:
      return <p>{block.text}</p>;
  }
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const note = notes.find((item) => item.slug === slug);
  if (!note) notFound();

  return (
    <article>
      <PageHeader eyebrow={`${note.kind} · ${note.topic} · ${formatDate(note.date)}`} title={note.title} intro={note.summary} />
      <div className="border-t border-line py-14">
        <Container>
          <div className="max-w-[68ch] space-y-5 text-secondary">
            {note.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>
          <div className="mt-10">
            <TextLink href="/research">Back to research</TextLink>
          </div>
        </Container>
      </div>
    </article>
  );
}
