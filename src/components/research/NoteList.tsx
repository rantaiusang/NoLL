
import Link from "next/link";

import { Placeholder } from "@/components/ui/Placeholder";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { notes, researchPlans } from "@/content/research";
import { formatDate } from "@/lib/utils";

type ListProps = {
  limit?: number;
};

export function PublishedNotes({ limit }: ListProps) {
  const sortedNotes = [...notes].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  const items =
    limit === undefined
      ? sortedNotes
      : sortedNotes.slice(0, Math.max(0, limit));

  if (items.length === 0) {
    return (
      <Placeholder
        title="Nothing published yet"
        text="Technical notes, research articles and learning documentation will be listed here once they are written."
      />
    );
  }

  return (
    <ul className="border-t border-line">
      {items.map((note) => (
        <li key={note.slug} className="border-b border-line">
          <Link
            href={`/research/${note.slug}`}
            className="group block py-6"
          >
            <p className="font-mono text-sm text-muted">
              <time dateTime={note.date}>
                {formatDate(note.date)}
              </time>
              {" · "}
              {note.kind}
              {" · "}
              {note.topic}
            </p>

            <h3 className="mt-2 text-xl font-semibold transition-colors group-hover:text-blue">
              {note.title}
            </h3>

            <p className="mt-1 max-w-[68ch] text-secondary">
              {note.summary}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ResearchPlans({ limit }: ListProps) {
  const plans =
    limit === undefined
      ? researchPlans
      : researchPlans.slice(0, Math.max(0, limit));

  if (plans.length === 0) {
    return (
      <Placeholder
        title="No research plans yet"
        text="Future research topics will appear here when they are defined."
      />
    );
  }

  return (
    <ul className="border-t border-line">
      {plans.map((plan) => (
        <li
          key={plan.question}
          className="grid gap-3 border-b border-line py-5 md:grid-cols-[16rem_1fr_auto] md:items-center"
        >
          <span className="font-mono text-sm text-cyan">
            {plan.topic}
          </span>

          <span className="text-fg">
            {plan.question}
          </span>

          <span>
            <StatusBadge label="Planned" />
          </span>
        </li>
      ))}
    </ul>
  );
}
