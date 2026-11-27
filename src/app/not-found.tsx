import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center">
      <div className="text-6xl" aria-hidden>
        🗺️
      </div>
      <h1 className="text-2xl font-bold">Página no encontrada</h1>
      <p className="text-slate-500">Esta ruta no existe en el mapa.</p>
      <Link
        href="/"
        className="rounded-full bg-sky-600 px-5 py-2 font-semibold text-white hover:bg-sky-700"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
