
import { Placeholder } from "@/components/ui/Placeholder";
import { learningLog } from "@/content/learning";
import { formatDate } from "@/lib/utils";

type LearningLogProps = {
  limit?: number;
};

export function LearningLog({ limit }: LearningLogProps) {
  const sortedEntries = [...learningLog].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  const entries =
    limit === undefined
      ? sortedEntries
      : sortedEntries.slice(0, Math.max(0, limit));

  if (entries.length === 0) {
    return (
      <Placeholder
        title="No entries yet"
        text="Learning log entries will appear here."
      />
    );
  }

  return (
    <ol className="border-l border-line">
      {entries.map((entry) => (
        <li
          key={`${entry.date}-${entry.title}`}
          className="relative pb-8 pl-6 last:pb-0"
        >
          <span
            aria-hidden="true"
            className="absolute -left-[5px] top-2 size-2.5 rotate-45 border border-cyan bg-bg"
          />

          <p className="font-mono text-sm text-muted">
            <time dateTime={entry.date}>
              {formatDate(entry.date)}
            </time>
            {" · "}
            {entry.kind}
          </p>

          <h3 className="mt-1 text-lg font-semibold">
            {entry.title}
          </h3>

          <p className="mt-1 max-w-[68ch] text-secondary">
            {entry.body}
          </p>
        </li>
      ))}
    </ol>
  );
}
