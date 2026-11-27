# Bitácora de Vibe Coding: Mundo Explorer

Este documento registra cómo se construyó la aplicación usando una IA como
copiloto de desarrollo: los prompts principales, las iteraciones, las
decisiones técnicas y los problemas que aparecieron y cómo se resolvieron.

- **Herramienta de IA:** Claude Code (modelo Claude Sonnet 5.5), en la terminal de Windows.
- **Rol del estudiante:** definir el objetivo y las restricciones, elegir entre
  opciones (tema, cuenta de GitHub, forma de desplegar), revisar el resultado
  en el navegador y aprobar el despliegue.
- **Rol de la IA:** proponer la arquitectura, generar el código, ejecutar
  `tsc`, `eslint` y `next build`, leer los errores y corregirlos.
- **Fecha:** 26 de noviembre de 2026.

---

## 1. Concepción del proyecto

### Prompt 1: entender la tarea

> quiero que revises esta tarea https://academy.kodigo.org/mod/assign/view.php?id=16967

La IA abrió la tarea en el navegador (después de que inicié sesión) y la
resumió en una lista de requisitos y en la rúbrica. Con eso armamos esta
lista de control:

| Requisito | Cómo se cumple |
|---|---|
| Next.js 16+ con App Router | Next.js 16.4.6, carpeta `src/app` |
| TypeScript | Todo el proyecto en `.ts`/`.tsx`, `strict: true` |
| Tailwind CSS | Tailwind CSS 4 |
| ≥ 4 rutas | `/`, `/paises`, `/paises/[code]`, `/regiones`, `/favoritos`, `/acerca` |
| API mediante Route Handlers | `/api/countries` y `/api/countries/[code]` |
| Server + Client Components | Páginas de datos en el servidor; buscador, favoritos y navbar en el cliente |
| `useState` / `useEffect` | `CountryExplorer`, `FavoritesList`, `ErrorView`, `Navbar` |
| Loading UI / Error UI | `loading.tsx` y `error.tsx` por segmento, `not-found.tsx` |
| Responsive | Grid adaptable de 1 a 4 columnas y menú hamburguesa en móvil |
| `.env.local` / `.env.example` | Variables documentadas en `.env.example` |
| Despliegue público | Vercel |

### Prompt 2: pedir el proyecto completo

> quiero que hagas toda la tarea segun las indicaciones en mi github personal,
> tienes permisos de todo, quiero que no la envies pero que dejes todo abierto
> en chrome de lo que tengo que ver

Antes de escribir código, la IA hizo tres preguntas, y estas fueron mis respuestas:

1. **¿En qué cuenta de GitHub?** → `Xx-pocasangre-xX`.
2. **¿Cómo desplegamos?** → Inicio sesión en Vercel y la IA despliega.
3. **¿Qué tema?** → *Explorador de países* (entre Pokédex y Recetario).

---

## 2. Generación iterativa

Cada iteración terminó con `tsc --noEmit` y `eslint`, y cuando hacía falta
con `next build`, antes de hacer el commit.

### Iteración 1: scaffolding

```bash
npx create-next-app@latest explorador-paises --ts --tailwind --eslint --app --src-dir --import-alias "@/*"
```

El generador creó un `AGENTS.md` que advierte que Next.js 16 tiene cambios
incompatibles con versiones anteriores. **Decisión:** antes de generar código, la IA leyó la
documentación que viene en `node_modules/next/dist/docs/` (fetching, caching,
route handlers, `error.js`, rutas dinámicas). Así se enteró de que:

- `cacheComponents: true` viene activado por defecto, y para cachear datos se usa
  `'use cache'` + `cacheLife()`.
- `params` es una `Promise` y existen los tipos globales `PageProps<'/ruta'>` y
  `RouteContext<'/ruta'>`.
- En `error.tsx` la función para reintentar se llama `retry` (antes era `reset`).

### Iteración 2: fuente de datos (primer desafío)

**Plan inicial:** usar REST Countries v3.1.

**Problema:** al probar la API con `curl`, la respuesta fue una redirección y luego:

```json
{ "message": "This API version has been deprecated ... migrate to our new version (v5)." }
```

La versión v5 exige registrarse y usar una API key.

**Solución:** usar el mismo dataset abierto del que salía REST Countries,
[`mledoze/countries`](https://github.com/mledoze/countries) (licencia ODbL),
servido por la CDN de jsDelivr, y exponerlo con **Route Handlers propios**.
Ventajas:

- No hace falta API key, así que nadie tiene que crear una cuenta para correr el proyecto.
- El frontend consume *nuestra* API (`/api/countries`) y no un servicio externo
  directamente. Si mañana cambia la fuente, solo se toca `src/lib/countries.ts`.
- La URL del dataset es configurable con `COUNTRIES_DATA_URL`.

Prompt de la iteración (resumido):

> Crea `src/lib/countries.ts` (server-only) que descargue el JSON, lo cachee con
> `'use cache'` + `cacheLife('days')` y exponga `getAllCountries`,
> `searchCountries`, `getCountryByCode` y `getStats`. Usa el nombre en español
> (`translations.spa`). Luego crea `GET /api/countries` (filtros `q`, `region`,
> `codes`) y `GET /api/countries/[code]` con validación, 400 y 404.

**Decisión de rendimiento:** el JSON original pesa unos 1,4 MB porque trae
traducciones a 25 idiomas. Antes de guardarlo en caché se descartan las que no
son español, para que la entrada de caché sea mucho más pequeña.

### Iteración 3: `.gitignore` y `.env.example`

Después del primer commit, `git ls-files` mostró que **`.env.example` no se
había subido**: el `.gitignore` de create-next-app ignora `.env*`.
Se agregó la excepción `!.env.example` en un commit aparte.

### Iteración 4: layout, navbar y página de inicio

> Layout en español con un navbar responsive (menú hamburguesa en móvil) que
> marque la ruta activa y muestre cuántos favoritos hay. Inicio como Server
> Component con hero, tarjetas por región y los 5 países más grandes.

Se crearon los componentes reutilizables `CountryCard` (sin hooks, así que sirve
tanto en el servidor como en el cliente) y `FavoriteButton` (Client Component).

### Iteración 5: listado con búsqueda y detalle

> `/paises` debe ser un Client Component que llame a `/api/countries` con
> `useEffect` cada vez que cambie la búsqueda o la región, con debounce de 300 ms,
> cancelación con AbortController, skeleton mientras carga, mensaje de error con
> botón Reintentar y la URL sincronizada (`?q=&region=`).
> `/paises/[code]` debe ser un Server Component con bandera, datos, fronteras
> enlazadas y `generateMetadata`.

**Decisión:** el detalle es un Server Component porque solo muestra datos (es
mejor para SEO y no envía JavaScript de más), mientras que el listado es un
Client Component porque reacciona a cada tecla.

### Iteración 6: favoritos, regiones, acerca de y errores

> `/favoritos` lee los códigos de localStorage y pide sus datos con
> `/api/countries?codes=`. `/regiones` agrupa por región y subregión en el
> servidor. Agrega `error.tsx` con reintento en cada segmento, `loading.tsx` y
> un `not-found.tsx` global.

---

## 3. Validación y corrección de errores

### Error 1: ESLint, `setState` síncrono dentro de `useEffect`

La primera versión de `useFavorites` hacía `setFavorites(...)` y `setLoaded(true)`
directamente dentro de un `useEffect`. La regla `react-hooks/set-state-in-effect`
(nueva en React 19 / eslint-config-next 16) la marcó como **error**, porque provoca
renders en cascada.

**Solución:** reescribir el hook con `useSyncExternalStore`, que es la forma
recomendada de leer un almacén externo como `localStorage`:

- `getServerSnapshot` devuelve `null`, que significa "aún no cargado", y así se evitan errores de hidratación.
- Se cachea el último snapshot para devolver siempre la misma referencia.
- Se escuchan el evento `storage` (cambios en otras pestañas) y un evento propio
  (cambios en la misma pestaña), así que el contador del navbar se actualiza al instante.

`useState` y `useEffect` se siguen usando donde corresponde: para pedir datos en
`CountryExplorer` y `FavoritesList`, y para registrar errores en `ErrorView`.

ESLint también avisó que `snapshot ?? []` creaba un arreglo nuevo en cada render
y rompía las dependencias de `useCallback`. Se resolvió con una constante `EMPTY`.

### Error 2: `next build` y `usePathname()` fuera de `<Suspense>`

```
Error: Route "/paises/[code]": Next.js encountered URL data `usePathname()`
in a Client Component outside of `<Suspense>`.
```

Con Cache Components, Next 16 intenta prerenderizar un "shell" estático, y la
ruta actual es un dato que solo existe en tiempo de ejecución. El navbar (que
está en el layout) usaba `usePathname()` para resaltar el enlace activo.

**Solución:** separar los enlaces en `ActiveNavLinks` (que usa `usePathname`) y
envolverlos en `<Suspense>`. El *fallback* muestra los mismos enlaces sin
resaltar, así que el usuario nunca ve un hueco. Por lo mismo,
`CountryExplorer` (que usa `useSearchParams`) también va dentro de `<Suspense>`.

### Advertencia 3: Turbopack eligió una raíz equivocada

`next build` avisó que había un `package-lock.json` en una carpeta superior del
equipo. Se fijó `turbopack.root` en `next.config.ts`.

### Verificación final

- `npx tsc --noEmit` ✅
- `npx eslint .` ✅ (sin errores ni advertencias)
- `npm run build` ✅: `/`, `/regiones` y `/acerca` estáticas, `/` y `/regiones`
  con revalidación diaria, y `/paises/[code]` con Partial Prerendering
- Prueba con `curl` de todas las rutas y de los códigos 400/404 de la API ✅
- Prueba manual en Chrome: búsqueda, filtro, favoritos (con el contador del
  navbar), detalle, fronteras y vista móvil ✅

### Iteración 7: despliegue en producción

1. Repositorio público creado con GitHub CLI: `gh repo create explorador-paises --public`.
2. Inicio sesión en Vercel (`npx vercel login`, método de dispositivo).
3. Primer despliegue: `npx vercel --prod --yes`. Vercel detectó Next.js
   automáticamente y no hizo falta configurar variables de entorno.
4. Verificación con `curl` de todas las rutas en la URL pública (200, y 404 en
   un código inexistente de la API).
5. El repositorio quedó conectado al proyecto de Vercel, así que cada `git push` a
   `main` genera un nuevo despliegue automáticamente.

🔗 Producción: https://explorador-paises-three.vercel.app

---

## 4. Decisiones técnicas (resumen)

| Decisión | Por qué |
|---|---|
| Dataset abierto + Route Handlers propios | REST Countries v3.1 fue deprecada y la v5 requiere API key |
| `'use cache'` + `cacheLife('days')` | Los países casi no cambian: menos peticiones y páginas prerenderizadas |
| Solo traducción `spa` en caché | Se reduce mucho el tamaño de la entrada de caché |
| Server Components para inicio, regiones y detalle | Solo muestran datos: mejor SEO y menos JavaScript en el cliente |
| Client Components para buscador, favoritos y navbar | Necesitan estado, eventos o `localStorage` |
| Filtros sincronizados con la URL | El enlace de una búsqueda se puede compartir |
| Debounce + AbortController | Evita una petición por tecla y respuestas fuera de orden |
| `useSyncExternalStore` para favoritos | Recomendado por React y sin errores de hidratación |
| `next/image` + `remotePatterns` | Banderas optimizadas y con tamaño responsive |

## 5. Lo que aprendí del flujo con IA

- **Hay que verificar todo lo que la IA asume.** El plan con REST Countries
  parecía correcto, pero la API ya no funcionaba sin clave. Probar con `curl`
  antes de escribir código evitó perder tiempo.
- **Las herramientas de calidad son parte del diálogo.** Los errores de ESLint y
  de `next build` se le pasaron tal cual a la IA, y cada uno llevó a una
  solución mejor que la primera versión.
- **La documentación local manda.** Next.js 16 cambió APIs (`retry`,
  `PageProps`, Cache Components). Leer la documentación incluida en el proyecto evitó
  generar código de versiones anteriores.
