import Link from "next/link";
import { getStats } from "@/lib/countries";
import { REGIONS, numberFormat } from "@/lib/regions";
import CountryCard from "@/components/CountryCard";

// Server Component: los datos se obtienen en el servidor y quedan cacheados
// ('use cache' en lib/countries.ts), así que la página se prerenderiza.
export default async function HomePage() {
  const stats = await getStats();

  return (
    <div className="flex flex-col gap-12">
      <section className="rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 px-6 py-12 text-white shadow-lg sm:px-10 sm:py-16">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-sky-100">
          Explorador de países
        </p>
        <h1 className="max-w-2xl text-3xl font-extrabold leading-tight sm:text-5xl">
          Descubre los {stats.total} países y territorios del mundo
        </h1>
        <p className="mt-4 max-w-xl text-sky-100">
          Busca por nombre o capital, filtra por región, consulta idiomas,
          monedas y fronteras, y guarda tus países favoritos.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/paises"
            className="rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 shadow hover:bg-sky-50"
          >
            Explorar países
          </Link>
          <Link
            href="/regiones"
            className="rounded-full border border-white/60 px-6 py-3 font-semibold hover:bg-white/10"
          >
            Ver regiones
          </Link>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Países por región</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {REGIONS.map((r) => (
            <Link
              key={r.id}
              href={`/paises?region=${r.id}`}
              className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm transition hover:border-sky-400 hover:shadow dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="text-3xl" aria-hidden>
                {r.emoji}
              </div>
              <div className="mt-2 font-semibold">{r.label}</div>
              <div className="text-sm text-slate-500">
                {stats.byRegion[r.id] ?? 0} países
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <h2 className="text-2xl font-bold">Los 5 países más grandes</h2>
          <span className="text-sm text-slate-500">
            {numberFormat.format(stats.largest[0]?.area ?? 0)} km² el mayor
          </span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {stats.largest.map((c) => (
            <CountryCard key={c.code} country={c} />
          ))}
        </div>
      </section>
    </div>
  );
}
