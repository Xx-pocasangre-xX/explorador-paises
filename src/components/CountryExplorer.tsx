"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { CountrySummary } from "@/lib/types";
import { REGIONS } from "@/lib/regions";
import CountryCard from "./CountryCard";
import CountryGridSkeleton from "./CountryGridSkeleton";

type Status = "loading" | "success" | "error";

/**
 * Listado interactivo de países.
 * - useState: texto de búsqueda, región, resultados y estado de la petición.
 * - useEffect: consulta /api/countries (Route Handler) cada vez que cambian
 *   los filtros, con debounce y cancelación mediante AbortController.
 */
export default function CountryExplorer() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [region, setRegion] = useState(searchParams.get("region") ?? "");
  const [countries, setCountries] = useState<CountrySummary[]>([]);
  const [status, setStatus] = useState<Status>("loading");
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  // Mantener la URL sincronizada con los filtros (se puede compartir el enlace).
  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (region) params.set("region", region);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [query, region, pathname, router]);

  // Pedir los datos al Route Handler.
  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(async () => {
      setStatus("loading");
      setError(null);
      try {
        const params = new URLSearchParams();
        if (query.trim()) params.set("q", query.trim());
        if (region) params.set("region", region);
        const res = await fetch(`/api/countries?${params}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? `Error HTTP ${res.status}`);
        setCountries(data.countries);
        setStatus("success");
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Error desconocido");
        setStatus("error");
      }
    }, 300); // debounce para no hacer una petición por cada tecla

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [query, region, reloadKey]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="flex-1">
          <span className="sr-only">Buscar país</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nombre, capital o código (ej. SLV)…"
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 shadow-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:focus:ring-sky-900"
          />
        </label>
        <label>
          <span className="sr-only">Filtrar por región</span>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 shadow-sm outline-none focus:border-sky-500 sm:w-48 dark:border-slate-700 dark:bg-slate-900"
          >
            <option value="">Todas las regiones</option>
            {REGIONS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="text-sm text-slate-500" aria-live="polite">
        {status === "loading" && "Buscando países…"}
        {status === "success" &&
          `${countries.length} ${countries.length === 1 ? "país encontrado" : "países encontrados"}`}
      </p>

      {status === "loading" && <CountryGridSkeleton />}

      {status === "error" && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
          <p className="font-semibold">No se pudieron cargar los países.</p>
          <p className="text-sm">{error}</p>
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            className="mt-3 rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
          >
            Reintentar
          </button>
        </div>
      )}

      {status === "success" && countries.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-slate-700">
          No hay países que coincidan con “{query}”.
        </div>
      )}

      {status === "success" && countries.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {countries.map((c) => (
            <CountryCard key={c.code} country={c} />
          ))}
        </div>
      )}
    </div>
  );
}
