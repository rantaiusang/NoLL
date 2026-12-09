
type PlaceholderProps = {
  title: string;
  text: string;
};

/**
 * Empty-state component.
 *
 * Displays a clear message when content
 * is not available or has not been published.
 */
export function Placeholder({
  title,
  text,
}: PlaceholderProps) {
  return (
    <div className="rounded-lg border border-dashed border-control p-5">
      <p className="font-mono text-sm text-muted">
        {title}
      </p>

      <p className="mt-2 text-secondary">
        {text}
      </p>
    </div>
  );
}
