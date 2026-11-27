import Link from "next/link";

export default function CountryNotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center">
      <div className="text-6xl" aria-hidden>
        🧭
      </div>
      <h1 className="text-2xl font-bold">País no encontrado</h1>
      <p className="text-slate-500">
        No existe ningún país con ese código. Revisa que sea un código ISO de
        3 letras, por ejemplo <code className="font-mono">SLV</code>.
      </p>
      <Link
        href="/paises"
        className="rounded-full bg-sky-600 px-5 py-2 font-semibold text-white hover:bg-sky-700"
      >
        Ver todos los países
      </Link>
    </div>
  );
}
