import type { Metadata } from "next";
import { Suspense } from "react";
import CountryExplorer from "@/components/CountryExplorer";
import CountryGridSkeleton from "@/components/CountryGridSkeleton";

export const metadata: Metadata = {
  title: "Países",
  description: "Busca y filtra los países del mundo por nombre, capital o región.",
};

// Server Component que solo pinta el encabezado (parte estática) y delega
// la interacción al Client Component <CountryExplorer />.
export default function PaisesPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-3xl font-bold">Países del mundo</h1>
        <p className="mt-1 text-slate-500">
          Escribe para buscar o filtra por región. Pulsa ☆ para guardar un
          país en tus favoritos.
        </p>
      </header>
      {/* useSearchParams necesita un límite de Suspense */}
      <Suspense fallback={<CountryGridSkeleton />}>
        <CountryExplorer />
      </Suspense>
    </div>
  );
}
