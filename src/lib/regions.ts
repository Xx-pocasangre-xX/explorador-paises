import type { Region } from "./types";

export const REGIONS: { id: Region; label: string; emoji: string }[] = [
  { id: "Americas", label: "América", emoji: "🌎" },
  { id: "Europe", label: "Europa", emoji: "🏰" },
  { id: "Asia", label: "Asia", emoji: "🏯" },
  { id: "Africa", label: "África", emoji: "🌍" },
  { id: "Oceania", label: "Oceanía", emoji: "🏝️" },
  { id: "Antarctic", label: "Antártida", emoji: "🧊" },
];

export function regionLabel(region: string): string {
  return REGIONS.find((r) => r.id === region)?.label ?? region;
}

export function isRegion(value: string): value is Region {
  return REGIONS.some((r) => r.id === value);
}

export const numberFormat = new Intl.NumberFormat("es-SV");
