"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { useFavorites } from "@/hooks/useFavorites";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/paises", label: "Países" },
  { href: "/regiones", label: "Regiones" },
  { href: "/favoritos", label: "Favoritos" },
  { href: "/acerca", label: "Acerca de" },
];

export default function Navbar({ appName }: { appName: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-bold"
          onClick={close}
        >
          <span aria-hidden>🌐</span> {appName}
        </Link>

        <button
          type="button"
          className="rounded-md p-2 md:hidden hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block text-xl leading-none">{open ? "✕" : "☰"}</span>
        </button>

        <ul
          className={`${
            open ? "flex" : "hidden"
          } absolute left-0 right-0 top-full flex-col gap-1 border-b border-slate-200 bg-white px-4 pb-4 dark:border-slate-800 dark:bg-slate-950 md:static md:flex md:flex-row md:border-0 md:bg-transparent md:p-0`}
        >
          {/* usePathname es un dato de la URL: Next 16 pide aislarlo en Suspense */}
          <Suspense fallback={<NavLinks pathname={null} onNavigate={close} />}>
            <ActiveNavLinks onNavigate={close} />
          </Suspense>
        </ul>
      </nav>
    </header>
  );
}

function ActiveNavLinks({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();
  return <NavLinks pathname={pathname} onNavigate={onNavigate} />;
}

function NavLinks({
  pathname,
  onNavigate,
}: {
  pathname: string | null;
  onNavigate: () => void;
}) {
  const { favorites } = useFavorites();
  const isActive = (href: string) =>
    pathname !== null &&
    (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      {LINKS.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            onClick={onNavigate}
            className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              isActive(link.href)
                ? "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            {link.label}
            {link.href === "/favoritos" && favorites.length > 0 && (
              <span className="rounded-full bg-amber-400 px-2 text-xs font-bold text-slate-900">
                {favorites.length}
              </span>
            )}
          </Link>
        </li>
      ))}
    </>
  );
}
