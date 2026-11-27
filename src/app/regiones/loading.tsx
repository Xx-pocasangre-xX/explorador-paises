export default function Loading() {
  return (
    <div className="flex animate-pulse flex-col gap-8" aria-busy="true">
      <div className="h-64 rounded-2xl bg-slate-200 dark:bg-slate-800" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-28 rounded-xl bg-slate-200 dark:bg-slate-800" />
        ))}
      </div>
      <p className="sr-only">Cargando…</p>
    </div>
  );
}
