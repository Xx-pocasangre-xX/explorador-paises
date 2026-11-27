import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Acerca de",
  description: "Cómo está construida la aplicación y qué tecnologías usa.",
};

const STACK = [
  ["Next.js 16", "App Router, Cache Components ('use cache') y Route Handlers"],
  ["React 19", "Server Components + Client Components con useState/useEffect"],
  ["TypeScript", "Tipado estricto en datos, rutas (PageProps) y componentes"],
  ["Tailwind CSS 4", "Diseño responsive con modo oscuro automático"],
  ["Vercel", "Despliegue en producción"],
  ["Claude Code", "Asistente de IA usado como copiloto (Vibe Coding)"],
];

const ROUTES = [
  ["/", "Inicio con estadísticas (Server Component cacheado)"],
  ["/paises", "Búsqueda y filtros (Client Component → /api/countries)"],
  ["/paises/[code]", "Detalle de un país (Server Component dinámico)"],
  ["/regiones", "Resumen por región y subregión (Server Component)"],
  ["/favoritos", "Favoritos guardados en localStorage (Client Component)"],
  ["/api/countries", "Route Handler: lista con filtros q, region y codes"],
  ["/api/countries/[code]", "Route Handler: detalle por código ISO alpha-3"],
];

export default function AcercaPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold">Acerca de este proyecto</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Mundo Explorer es un explorador de países creado para la actividad
          “Implementación de Aplicación Next.js mediante Vibe Coding” del
          bootcamp Full Stack Junior de Kodigo. Se construyó usando una IA como
          copiloto: el proceso completo (prompts, iteraciones y decisiones)
          está documentado en <code className="font-mono">VIBE_CODING.md</code>{" "}
          del repositorio.
        </p>
      </header>

      <section>
        <h2 className="mb-3 text-xl font-bold">Tecnologías</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {STACK.map(([name, desc]) => (
            <li
              key={name}
              className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="font-semibold">{name}</p>
              <p className="text-sm text-slate-500">{desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold">Rutas de la aplicación</h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800">
              <tr>
                <th className="px-4 py-2 font-semibold">Ruta</th>
                <th className="px-4 py-2 font-semibold">Descripción</th>
              </tr>
            </thead>
            <tbody>
              {ROUTES.map(([path, desc]) => (
                <tr
                  key={path}
                  className="border-t border-slate-200 dark:border-slate-800"
                >
                  <td className="whitespace-nowrap px-4 py-2 font-mono text-sky-700 dark:text-sky-400">
                    {path}
                  </td>
                  <td className="px-4 py-2">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold">Fuentes de datos</h2>
        <p className="text-slate-600 dark:text-slate-400">
          Los datos de países vienen del dataset abierto{" "}
          <a
            className="text-sky-600 underline"
            href="https://github.com/mledoze/countries"
            target="_blank"
            rel="noreferrer"
          >
            mledoze/countries
          </a>{" "}
          (licencia ODbL), servido por jsDelivr, y las banderas de{" "}
          <a
            className="text-sky-600 underline"
            href="https://flagcdn.com"
            target="_blank"
            rel="noreferrer"
          >
            flagcdn.com
          </a>
          .
        </p>
      </section>
    </div>
  );
}
