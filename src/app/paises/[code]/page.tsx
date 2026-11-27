import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCountryByCode } from "@/lib/countries";
import { numberFormat, regionLabel } from "@/lib/regions";
import FavoriteButton from "@/components/FavoriteButton";

export async function generateMetadata({
  params,
}: PageProps<"/paises/[code]">): Promise<Metadata> {
  const { code } = await params;
  const country = await getCountryByCode(code);
  return {
    title: country ? country.name : "País no encontrado",
    description: country
      ? `Capital, idiomas, monedas y fronteras de ${country.name}.`
      : undefined,
  };
}

// Server Component: obtiene el detalle en el servidor (dato cacheado).
// loading.tsx muestra un esqueleto mientras se resuelven los params.
export default async function CountryPage({
  params,
}: PageProps<"/paises/[code]">) {
  const { code } = await params;
  if (!/^[A-Za-z]{3}$/.test(code)) notFound();

  const country = await getCountryByCode(code);
  if (!country) notFound();

  const facts: { label: string; value: React.ReactNode }[] = [
    { label: "Nombre oficial", value: country.officialName },
    { label: "Capital", value: country.capital },
    { label: "Región", value: regionLabel(country.region) },
    { label: "Subregión", value: country.subregion },
    { label: "Área", value: `${numberFormat.format(country.area)} km²` },
    {
      label: "Idiomas",
      value: country.languages.length ? country.languages.join(", ") : "—",
    },
    {
      label: "Monedas",
      value: country.currencies.length
        ? country.currencies
            .map((c) => `${c.name} (${c.code}${c.symbol ? ` · ${c.symbol}` : ""})`)
            .join(", ")
        : "—",
    },
    {
      label: "Prefijo telefónico",
      value: country.callingCodes.length ? country.callingCodes.join(", ") : "—",
    },
    {
      label: "Dominio de internet",
      value: country.tlds.length ? country.tlds.join(", ") : "—",
    },
    { label: "Sin salida al mar", value: country.landlocked ? "Sí" : "No" },
    { label: "Independiente", value: country.independent ? "Sí" : "No" },
    { label: "Miembro de la ONU", value: country.unMember ? "Sí" : "No" },
  ];

  const mapUrl = country.latlng
    ? `https://www.openstreetmap.org/?mlat=${country.latlng[0]}&mlon=${country.latlng[1]}#map=5/${country.latlng[0]}/${country.latlng[1]}`
    : null;

  return (
    <article className="flex flex-col gap-8">
      <Link
        href="/paises"
        className="w-fit text-sm font-medium text-sky-600 hover:underline"
      >
        ← Volver a países
      </Link>

      <div className="grid gap-8 md:grid-cols-2 md:items-start">
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-slate-200 shadow dark:border-slate-800">
          <Image
            src={country.flagUrl}
            alt={`Bandera de ${country.name}`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              {country.code} · {country.flagEmoji}
            </p>
            <h1 className="text-3xl font-extrabold sm:text-4xl">
              {country.name}
            </h1>
            {country.nativeNames.length > 0 && (
              <p className="mt-1 text-slate-500">
                {country.nativeNames.join(" · ")}
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-3">
            <FavoriteButton code={country.code} name={country.name} size="lg" />
            {mapUrl && (
              <a
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-medium hover:border-sky-400 hover:text-sky-600 dark:border-slate-600"
              >
                🗺️ Ver en el mapa
              </a>
            )}
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3 dark:border-slate-800 dark:bg-slate-800">
        {facts.map((f) => (
          <div key={f.label} className="bg-white p-4 dark:bg-slate-900">
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {f.label}
            </dt>
            <dd className="mt-1 font-medium">{f.value}</dd>
          </div>
        ))}
      </dl>

      <section>
        <h2 className="mb-3 text-xl font-bold">Países fronterizos</h2>
        {country.borders.length === 0 ? (
          <p className="text-slate-500">
            {country.name} no comparte fronteras terrestres con otros países.
          </p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {country.borders.map((b) => (
              <li key={b.code}>
                <Link
                  href={`/paises/${b.code}`}
                  className="inline-block rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-medium hover:border-sky-400 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900"
                >
                  {b.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </article>
  );
}
