export default function Loading() {
  return (
    <div role="status" className="flex min-h-[60svh] items-center justify-center">
      <span className="sr-only">Loading</span>
      <span aria-hidden className="h-0.5 w-32 overflow-hidden bg-line">
        <span className="loading-bar block h-full w-1/3 bg-cyan" />
      </span>
    </div>
  );
}
