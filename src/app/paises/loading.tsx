import CountryGridSkeleton from "@/components/CountryGridSkeleton";

export default function Loading() {
  return (
    <div className="flex flex-col gap-6">
      <div className="h-9 w-64 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
      <div className="h-12 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
      <CountryGridSkeleton />
    </div>
  );
}
