"use client";

import { useFavorites } from "@/hooks/useFavorites";

export default function FavoriteButton({
  code,
  name,
  size = "sm",
}: {
  code: string;
  name: string;
  size?: "sm" | "lg";
}) {
  const { isFavorite, toggle, loaded } = useFavorites();
  const active = isFavorite(code);

  const label = active
    ? `Quitar ${name} de favoritos`
    : `Agregar ${name} a favoritos`;

  return (
    <button
      type="button"
      onClick={(e) => {
        // La tarjeta completa es un enlace: evitamos navegar al hacer clic aquí.
        e.preventDefault();
        e.stopPropagation();
        toggle(code);
      }}
      disabled={!loaded}
      aria-pressed={active}
      aria-label={label}
      title={label}
      className={`inline-flex items-center gap-2 rounded-full border font-medium transition-colors disabled:opacity-50 ${
        size === "lg" ? "px-4 py-2 text-sm" : "h-9 w-9 justify-center text-lg"
      } ${
        active
          ? "border-amber-400 bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300"
          : "border-slate-300 bg-white/90 text-slate-500 hover:border-amber-400 hover:text-amber-500 dark:border-slate-600 dark:bg-slate-900/90"
      }`}
    >
      <span aria-hidden>{active ? "★" : "☆"}</span>
      {size === "lg" && (active ? "En favoritos" : "Agregar a favoritos")}
    </button>
  );
}
