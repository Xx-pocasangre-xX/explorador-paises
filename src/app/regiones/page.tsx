import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAllCountries } from "@/lib/countries";
import { REGIONS, numberFormat } from "@/lib/regions";

export const metadata: Metadata = {
  title: "Regiones",
  description: "Resumen de los países agrupados por región y subregión.",
};

// Server Component: agrupa los países por región y subregión en el servidor.
export default async function RegionesPage() {
  const countries = await getAllCountries();

  const regions = REGIONS.map((r) => {
    const list = countries.filter((c) => c.region === r.id);
    const subregions = new Map<string, number>();
    for (const c of list) {
      subregions.set(c.subregion, (subregions.get(c.subregion) ?? 0) + 1);
    }
    const area = list.reduce((sum, c) => sum + c.area, 0);
    return {
      ...r,
      count: list.length,
      area,
      subregions: [...subregions.entries()].sort((a, b) => b[1] - a[1]),
      sample: list.slice(0, 6),
    };
  });

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-3xl font-bold">Regiones del mundo</h1>
        <p className="mt-1 text-slate-500">
          Cómo se reparten los países por continente y subregión.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {regions.map((r) => (
          <section
            key={r.id}
            className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">
                  <span aria-hidden>{r.emoji}</span> {r.label}
                </h2>
                <p className="text-sm text-slate-500">
                  {r.count} países · {numberFormat.format(Math.round(r.area))} km²
                </p>
              </div>
              <Link
                href={`/paises?region=${r.id}`}
                className="shrink-0 rounded-full bg-sky-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-sky-700"
              >
                Ver todos
              </Link>
            </div>

            <div className="flex -space-x-2">
              {r.sample.map((c) => (
                <Link
                  key={c.code}
                  href={`/paises/${c.code}`}
                  title={c.name}
                  className="relative h-10 w-14 overflow-hidden rounded-md border-2 border-white shadow dark:border-slate-900"
                >
                  <Image
                    src={c.flagUrl}
                    alt={`Bandera de ${c.name}`}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </Link>
              ))}
            </div>

            <ul className="flex flex-wrap gap-2">
              {r.subregions.map(([name, count]) => (
                <li
                  key={name}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                >
                  {name} · {count}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
