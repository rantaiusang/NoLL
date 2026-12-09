
export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60svh] items-center justify-center"
    >
      <span className="sr-only">
        Loading page content...
      </span>

      <span
        aria-hidden="true"
        className="relative h-0.5 w-32 overflow-hidden bg-line"
      >
        <span className="loading-bar absolute inset-y-0 left-0 block w-1/3 bg-cyan" />
      </span>
    </div>
  );
}
