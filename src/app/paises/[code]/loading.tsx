export default function Loading() {
  return (
    <div className="flex animate-pulse flex-col gap-8" aria-busy="true">
      <div className="h-4 w-32 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="grid gap-8 md:grid-cols-2">
        <div className="aspect-[3/2] rounded-2xl bg-slate-200 dark:bg-slate-800" />
        <div className="space-y-3">
          <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-10 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-10 w-48 rounded-full bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }, (_, i) => (
          <div key={i} className="h-16 rounded-lg bg-slate-200 dark:bg-slate-800" />
        ))}
      </div>
      <p className="sr-only">Cargando información del país…</p>
    </div>
  );
}
