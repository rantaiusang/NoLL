export function Placeholder({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-lg border border-dashed border-control p-5">
      <p className="font-mono text-sm text-muted">{title}</p>
      <p className="mt-2 text-secondary">{text}</p>
    </div>
  );
}
