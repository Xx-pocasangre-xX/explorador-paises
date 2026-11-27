"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "mundo-explorer:favoritos";
const EVENT = "favorites-changed";

function readStorage(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

/**
 * Favoritos guardados en localStorage.
 * - useState guarda la lista en memoria.
 * - useEffect la carga al montar y se suscribe a cambios (otras pestañas
 *   y otros componentes de la misma página) para mantener todo sincronizado.
 */
export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const sync = () => setFavorites(readStorage());
    sync();
    setLoaded(true);
    window.addEventListener("storage", sync);
    window.addEventListener(EVENT, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(EVENT, sync);
    };
  }, []);

  const toggle = useCallback((code: string) => {
    const current = readStorage();
    const next = current.includes(code)
      ? current.filter((c) => c !== code)
      : [...current, code];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  }, []);

  const clear = useCallback(() => {
    window.localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event(EVENT));
  }, []);

  const isFavorite = useCallback(
    (code: string) => favorites.includes(code),
    [favorites],
  );

  return { favorites, loaded, toggle, clear, isFavorite };
}
