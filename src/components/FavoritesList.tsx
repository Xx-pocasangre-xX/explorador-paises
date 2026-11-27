"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useFavorites } from "@/hooks/useFavorites";
import type { CountrySummary } from "@/lib/types";
import CountryCard from "./CountryCard";
import CountryGridSkeleton from "./CountryGridSkeleton";

/**
 * Lee los códigos guardados (useFavorites) y pide sus datos al
 * Route Handler /api/countries?codes=... .
 */
export default function FavoritesList() {
  const { favorites, loaded, clear } = useFavorites();
  const [countries, setCountries] = useState<CountrySummary[]>([]);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const key = favorites.join(",");

  useEffect(() => {
    if (!loaded || key === "") return;

    const controller = new AbortController();
    (async () => {
      setFetching(true);
      setError(null);
      try {
        const res = await fetch(`/api/countries?codes=${key}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? `Error HTTP ${res.status}`);
        setCountries(data.countries);
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Error desconocido");
      } finally {
        if (!controller.signal.aborted) setFetching(false);
      }
    })();

    return () => controller.abort();
  }, [key, loaded]);

  if (!loaded) return <CountryGridSkeleton count={4} />;

  if (favorites.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-700">
        <div className="text-5xl" aria-hidden>
          ☆
        </div>
        <p className="text-slate-500">Todavía no tienes países favoritos.</p>
        <Link
          href="/paises"
          className="rounded-full bg-sky-600 px-5 py-2 font-semibold text-white hover:bg-sky-700"
        >
          Explorar países
        </Link>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
        No se pudieron cargar tus favoritos: {error}
      </div>
    );
  }

  // Solo mostramos los que siguen marcados (quitar uno lo oculta al instante).
  const visible = countries.filter((c) => favorites.includes(c.code));

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          {favorites.length} {favorites.length === 1 ? "país" : "países"}
        </p>
        <button
          type="button"
          onClick={clear}
          className="text-sm font-medium text-red-600 hover:underline"
        >
          Vaciar favoritos
        </button>
      </div>
      {fetching && visible.length === 0 ? (
        <CountryGridSkeleton count={favorites.length} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((c) => (
            <CountryCard key={c.code} country={c} />
          ))}
        </div>
      )}
    </div>
  );
}
