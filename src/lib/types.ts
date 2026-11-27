// Tipos compartidos entre el servidor (Route Handlers / Server Components)
// y el cliente (Client Components).

export type Region =
  | "Africa"
  | "Americas"
  | "Antarctic"
  | "Asia"
  | "Europe"
  | "Oceania";

/** Versión resumida de un país: lo que se usa en listados y tarjetas. */
export interface CountrySummary {
  code: string; // cca3, ej. "SLV"
  code2: string; // cca2, ej. "SV" (para la bandera)
  name: string; // nombre común en español
  officialName: string;
  capital: string;
  region: Region;
  subregion: string;
  area: number;
  flagEmoji: string;
  flagUrl: string;
}

/** Versión completa para la página de detalle. */
export interface CountryDetail extends CountrySummary {
  nativeNames: string[];
  languages: string[];
  currencies: { code: string; name: string; symbol: string }[];
  callingCodes: string[];
  tlds: string[];
  borders: { code: string; name: string }[];
  latlng: [number, number] | null;
  landlocked: boolean;
  independent: boolean;
  unMember: boolean;
}
