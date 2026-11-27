"use client";

import Link from "next/link";
import { useEffect } from "react";

/** Interfaz común para los archivos error.tsx de cada segmento. */
export default function ErrorView({
  error,
  retry,
  title = "Algo salió mal",
}: {
  error: unknown;
  retry: () => void;
  title?: string;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const message =
    error instanceof Error && error.message
      ? error.message
      : "Ocurrió un error inesperado.";

  return (
    <div
      role="alert"
      className="mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center"
    >
      <div className="text-6xl" aria-hidden>
        ⚠️
      </div>
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="text-slate-500">{message}</p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className="rounded-full bg-sky-600 px-5 py-2 font-semibold text-white hover:bg-sky-700"
        >
          Reintentar
        </button>
        <Link
          href="/"
          className="rounded-full border border-slate-300 px-5 py-2 font-semibold hover:border-sky-400 dark:border-slate-600"
        >
          Ir al inicio
        </Link>
      </div>
    </div>
  );
}
