# 🌐 Mundo Explorer: explorador de países

Aplicación web hecha con **Next.js 16 (App Router) + TypeScript + Tailwind CSS**
para explorar los 250 países y territorios del mundo: buscar por nombre o
capital, filtrar por región, ver el detalle de cada país (idiomas, monedas,
fronteras…) y guardar favoritos.

Proyecto de la actividad *“Implementación de Aplicación Next.js mediante Vibe
Coding”* del bootcamp **Full Stack Junior 36 de Kodigo**.

🔗 **Demo en producción:** https://explorador-paises-three.vercel.app

📒 **Bitácora de Vibe Coding:** [VIBE_CODING.md](./VIBE_CODING.md)

---

## ✨ Funcionalidades

- 🔎 Búsqueda en vivo por nombre, capital o código ISO, con filtro por región.
  Los filtros se guardan en la URL para compartir la búsqueda.
- 🏳️ Página de detalle por país: bandera, nombre oficial y nativo, capital,
  idiomas, monedas, prefijo telefónico, dominio, fronteras enlazadas y mapa.
- 🌍 Resumen por regiones y subregiones.
- ⭐ Favoritos guardados en `localStorage`, sincronizados entre pestañas, con
  un contador en el menú.
- ⏳ Estados de carga (skeletons) y de error (con botón Reintentar) en cada sección.
- 📱 Diseño responsive con menú móvil y modo oscuro automático.

## 🗺️ Rutas

| Ruta | Tipo | Descripción |
|---|---|---|
| `/` | Server Component (cacheado) | Inicio con estadísticas por región y top 5 por área |
| `/paises` | Server + Client Component | Buscador interactivo que consume `/api/countries` |
| `/paises/[code]` | Server Component dinámico | Detalle de un país (ej. `/paises/SLV`) |
| `/regiones` | Server Component (cacheado) | Países agrupados por región y subregión |
| `/favoritos` | Client Component | Favoritos guardados en el navegador |
| `/acerca` | Server Component | Stack, rutas y fuentes de datos |
| `GET /api/countries` | Route Handler | Lista con filtros `q`, `region`, `codes` |
| `GET /api/countries/[code]` | Route Handler | Detalle por código ISO alpha-3 (400 / 404) |

Ejemplos de la API:

```
/api/countries?q=salvador
/api/countries?region=Europe
/api/countries?codes=SLV,GTM,HND
/api/countries/SLV
```

## 🧱 Tecnologías

- [Next.js 16](https://nextjs.org) con App Router, Cache Components (`'use cache'`) y Route Handlers
- React 19 (`useState`, `useEffect`, `useSyncExternalStore`)
- TypeScript (modo estricto)
- Tailwind CSS 4
- Datos: [mledoze/countries](https://github.com/mledoze/countries) (ODbL) vía jsDelivr · Banderas: [flagcdn.com](https://flagcdn.com)
- Despliegue: [Vercel](https://vercel.com)

## 📁 Estructura

```
src/
├── app/
│   ├── api/countries/           # Route Handlers (lista y [code])
│   ├── paises/                  # listado + [code] (detalle) con loading/error/not-found
│   ├── regiones/  favoritos/  acerca/
│   ├── layout.tsx  page.tsx  loading.tsx  error.tsx  not-found.tsx
├── components/                  # Navbar, CountryCard, CountryExplorer, FavoritesList…
├── hooks/useFavorites.ts        # favoritos con useSyncExternalStore + localStorage
└── lib/                         # countries.ts (server-only, caché), tipos y regiones
```

## 🚀 Instalación y uso local

Requisitos: **Node.js 20.9 o superior** y npm.

```bash
# 1. Clonar el repositorio
git clone https://github.com/Xx-pocasangre-xX/explorador-paises.git
cd explorador-paises

# 2. Instalar dependencias
npm install

# 3. Variables de entorno (opcional: todas tienen valores por defecto)
cp .env.example .env.local

# 4. Modo desarrollo
npm run dev
# → http://localhost:3000
```

Otros scripts:

```bash
npm run build   # build de producción
npm start       # servir el build
npm run lint    # ESLint
```

## 🔐 Variables de entorno

Están documentadas en [`.env.example`](./.env.example). Ninguna es obligatoria.

| Variable | Valor por defecto | Uso |
|---|---|---|
| `COUNTRIES_DATA_URL` | jsDelivr → `mledoze/countries/countries.json` | Origen del dataset (solo servidor) |
| `FLAG_CDN_URL` | `https://flagcdn.com` | CDN de banderas |
| `NEXT_PUBLIC_APP_NAME` | `Mundo Explorer` | Nombre en el encabezado y en el título |

## ☁️ Despliegue

La app está desplegada en Vercel. Para desplegar tu propia copia:

```bash
npx vercel        # preview
npx vercel --prod # producción
```

También puedes importar el repositorio en https://vercel.com/new. No se
necesitan variables de entorno.

## 🤖 Vibe Coding

El proyecto se desarrolló con **Claude Code** como copiloto. En
[VIBE_CODING.md](./VIBE_CODING.md) están los prompts, las iteraciones, las
decisiones técnicas y los problemas que se resolvieron, por ejemplo la
deprecación de REST Countries v3.1, la regla de ESLint `set-state-in-effect`
y el error de prerender con `usePathname()` en Next 16.
