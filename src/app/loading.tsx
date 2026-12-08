export default function Loading() {
  return (
    <div
      className="mx-auto max-w-6xl animate-pulse px-4 py-16 sm:px-6 lg:px-8"
      aria-busy="true"
      aria-label="Loading page content"
    >
      <div className="h-8 w-40 rounded-full bg-subtle" />
      <div className="mt-6 h-12 w-3/4 max-w-xl rounded-2xl bg-subtle" />
      <div className="mt-4 h-5 w-2/3 max-w-lg rounded-xl bg-subtle" />
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="h-64 rounded-3xl bg-surface border border-border" />
        <div className="h-64 rounded-3xl bg-surface border border-border" />
      </div>
    </div>
  );
}
