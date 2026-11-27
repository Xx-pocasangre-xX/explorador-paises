import "server-only";

import { cacheLife } from "next/cache";
import type { CountryDetail, CountrySummary, Region } from "./types";

/**
 * Fuente de datos: dataset público "mledoze/countries" (licencia ODbL),
 * servido por la CDN de jsDelivr. Se puede cambiar con la variable de
 * entorno COUNTRIES_DATA_URL (ver .env.example).
 */
const DATA_URL =
  process.env.COUNTRIES_DATA_URL ??
  "https://cdn.jsdelivr.net/gh/mledoze/countries@master/countries.json";

const FLAG_CDN = process.env.FLAG_CDN_URL ?? "https://flagcdn.com";

// Forma (parcial) del JSON original
interface RawCountry {
  name: {
    common: string;
    official: string;
    native?: Record<string, { official: string; common: string }>;
  };
  tld?: string[];
  cca2: string;
  cca3: string;
  independent?: boolean;
  unMember?: boolean;
  currencies?: Record<string, { name: string; symbol?: string }>;
  idd?: { root?: string; suffixes?: string[] };
  capital?: string[];
  region: string;
  subregion?: string;
  languages?: Record<string, string>;
  translations?: Record<string, { official: string; common: string }>;
  latlng?: number[];
  landlocked?: boolean;
  borders?: string[];
  area: number;
  flag?: string;
}

/** Descarga y normaliza el dataset completo. Cacheado 1 día. */
async function getRawCountries(): Promise<RawCountry[]> {
  "use cache";
  cacheLife("days");

  const res = await fetch(DATA_URL);
  if (!res.ok) {
    throw new Error(`No se pudo obtener la lista de países (HTTP ${res.status})`);
  }
  const data = (await res.json()) as RawCountry[];
  // Solo guardamos en caché la traducción al español para reducir el tamaño.
  return data.map((c) => ({
    ...c,
    translations: c.translations?.spa ? { spa: c.translations.spa } : undefined,
  }));
}

function toSummary(c: RawCountry): CountrySummary {
  return {
    code: c.cca3,
    code2: c.cca2,
    name: c.translations?.spa?.common ?? c.name.common,
    officialName: c.translations?.spa?.official ?? c.name.official,
    capital: c.capital?.[0] ?? "—",
    region: c.region as Region,
    subregion: c.subregion ?? "—",
    area: c.area,
    flagEmoji: c.flag ?? "🏳️",
    flagUrl: `${FLAG_CDN}/w320/${c.cca2.toLowerCase()}.png`,
  };
}

/** Lista resumida de todos los países, ordenada alfabéticamente. */
export async function getAllCountries(): Promise<CountrySummary[]> {
  "use cache";
  cacheLife("days");

  const raw = await getRawCountries();
  return raw
    .map(toSummary)
    .sort((a, b) => a.name.localeCompare(b.name, "es"));
}

export interface CountryFilters {
  search?: string;
  region?: string;
  codes?: string[];
}

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

/** Filtra la lista por texto, región o códigos (cca3). */
export async function searchCountries(
  filters: CountryFilters,
): Promise<CountrySummary[]> {
  const all = await getAllCountries();
  const q = filters.search ? normalize(filters.search.trim()) : "";
  const codes = filters.codes?.map((c) => c.toUpperCase());

  return all.filter((c) => {
    if (codes && !codes.includes(c.code)) return false;
    if (filters.region && c.region !== filters.region) return false;
    if (q) {
      const haystack = normalize(`${c.name} ${c.officialName} ${c.capital} ${c.code}`);
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

/** Detalle completo de un país por su código cca3. Devuelve null si no existe. */
export async function getCountryByCode(
  code: string,
): Promise<CountryDetail | null> {
  "use cache";
  cacheLife("days");

  const raw = await getRawCountries();
  const upper = code.toUpperCase();
  const c = raw.find((x) => x.cca3 === upper);
  if (!c) return null;

  const nameByCode = new Map(
    raw.map((x) => [x.cca3, x.translations?.spa?.common ?? x.name.common]),
  );

  const root = c.idd?.root ?? "";
  const suffixes = c.idd?.suffixes ?? [];

  return {
    ...toSummary(c),
    nativeNames: Object.values(c.name.native ?? {}).map((n) => n.common),
    languages: Object.values(c.languages ?? {}),
    currencies: Object.entries(c.currencies ?? {}).map(([code, cur]) => ({
      code,
      name: cur.name,
      symbol: cur.symbol ?? "",
    })),
    callingCodes: root
      ? suffixes.length > 0 && suffixes.length <= 3
        ? suffixes.map((s) => root + s)
        : [root]
      : [],
    tlds: c.tld ?? [],
    borders: (c.borders ?? []).map((b) => ({
      code: b,
      name: nameByCode.get(b) ?? b,
    })),
    latlng:
      c.latlng && c.latlng.length === 2
        ? [c.latlng[0], c.latlng[1]]
        : null,
    landlocked: Boolean(c.landlocked),
    independent: Boolean(c.independent),
    unMember: Boolean(c.unMember),
  };
}

/** Estadísticas globales para la página de inicio. */
export async function getStats() {
  "use cache";
  cacheLife("days");

  const all = await getAllCountries();
  const byRegion = new Map<string, number>();
  for (const c of all) {
    byRegion.set(c.region, (byRegion.get(c.region) ?? 0) + 1);
  }
  const largest = [...all].sort((a, b) => b.area - a.area).slice(0, 5);
  return {
    total: all.length,
    byRegion: Object.fromEntries(byRegion),
    largest,
  };
}
