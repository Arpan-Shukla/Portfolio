export default function ProjectDetailLoading() {
  return (
    <div
      className="mx-auto max-w-6xl animate-pulse px-4 py-12 sm:px-6 lg:px-8"
      aria-busy="true"
      aria-label="Loading project case study"
    >
      <div className="h-5 w-48 rounded-full bg-subtle" />
      <div className="mt-8 rounded-3xl border border-border bg-surface p-8">
        <div className="flex gap-2">
          <div className="h-6 w-24 rounded-full bg-subtle" />
          <div className="h-6 w-20 rounded-full bg-subtle" />
        </div>
        <div className="mt-5 h-12 w-2/3 rounded-2xl bg-subtle" />
        <div className="mt-4 h-6 w-full max-w-2xl rounded-xl bg-subtle" />
        <div className="mt-8 aspect-[16/10] w-full rounded-2xl bg-subtle" />
      </div>
    </div>
  );
}
