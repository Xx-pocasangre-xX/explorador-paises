import type { Metadata } from "next";
import FavoritesList from "@/components/FavoritesList";

export const metadata: Metadata = {
  title: "Favoritos",
  description: "Los países que guardaste como favoritos.",
};

export default function FavoritosPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-3xl font-bold">Mis favoritos</h1>
        <p className="mt-1 text-slate-500">
          Se guardan en este navegador (localStorage), así que siguen aquí la
          próxima vez que vuelvas.
        </p>
      </header>
      <FavoritesList />
    </div>
  );
}
