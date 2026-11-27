"use client";

import { useCallback, useSyncExternalStore } from "react";

const EMPTY: string[] = [];

const STORAGE_KEY = "mundo-explorer:favoritos";
const EVENT = "favorites-changed";

// Cacheamos el último valor leído para que el "snapshot" sea estable
// (useSyncExternalStore exige devolver la misma referencia si no cambió).
let lastRaw: string | null | undefined;
let lastValue: string[] = [];

function getSnapshot(): string[] {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === lastRaw) return lastValue;
  lastRaw = raw;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    lastValue = Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    lastValue = [];
  }
  return lastValue;
}

// En el servidor no existe localStorage: devolvemos null = "aún no cargado".
function getServerSnapshot(): null {
  return null;
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange); // otras pestañas
  window.addEventListener(EVENT, onChange); // esta pestaña
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

function write(next: string[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(EVENT));
}

/**
 * Favoritos guardados en localStorage, sincronizados entre todos los
 * componentes y pestañas mediante useSyncExternalStore.
 */
export function useFavorites() {
  const snapshot = useSyncExternalStore<string[] | null>(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const favorites = snapshot ?? EMPTY;
  const loaded = snapshot !== null;

  const toggle = useCallback((code: string) => {
    const current = getSnapshot();
    write(
      current.includes(code)
        ? current.filter((c) => c !== code)
        : [...current, code],
    );
  }, []);

  const clear = useCallback(() => write([]), []);

  const isFavorite = useCallback(
    (code: string) => favorites.includes(code),
    [favorites],
  );

  return { favorites, loaded, toggle, clear, isFavorite };
}
