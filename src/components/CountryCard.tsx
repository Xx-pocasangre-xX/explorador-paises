import Image from "next/image";
import Link from "next/link";
import type { CountrySummary } from "@/lib/types";
import { numberFormat, regionLabel } from "@/lib/regions";
import FavoriteButton from "./FavoriteButton";

/**
 * Tarjeta de país. No usa hooks, así que funciona tanto dentro de
 * Server Components como de Client Components.
 */
export default function CountryCard({ country }: { country: CountrySummary }) {
  return (
    <Link
      href={`/paises/${country.code}`}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="relative aspect-[3/2] w-full bg-slate-100 dark:bg-slate-800">
        <Image
          src={country.flagUrl}
          alt={`Bandera de ${country.name}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover"
        />
        <div className="absolute right-2 top-2">
          <FavoriteButton code={country.code} name={country.name} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="font-semibold group-hover:text-sky-600">
          {country.name}
        </h3>
        <p className="text-sm text-slate-500">
          <span className="font-medium text-slate-700 dark:text-slate-300">
            Capital:
          </span>{" "}
          {country.capital}
        </p>
        <p className="text-sm text-slate-500">
          <span className="font-medium text-slate-700 dark:text-slate-300">
            Región:
          </span>{" "}
          {regionLabel(country.region)}
        </p>
        <p className="text-sm text-slate-500">
          <span className="font-medium text-slate-700 dark:text-slate-300">
            Área:
          </span>{" "}
          {numberFormat.format(country.area)} km²
        </p>
      </div>
    </Link>
  );
}
