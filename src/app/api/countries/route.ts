import { NextResponse, type NextRequest } from "next/server";
import { searchCountries } from "@/lib/countries";
import { isRegion } from "@/lib/regions";

/**
 * GET /api/countries
 *
 * Parámetros opcionales:
 *  - q:      texto de búsqueda (nombre, capital o código)
 *  - region: Africa | Americas | Antarctic | Asia | Europe | Oceania
 *  - codes:  lista de códigos cca3 separados por coma (ej. SLV,GTM)
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const q = searchParams.get("q") ?? undefined;
  const region = searchParams.get("region") ?? undefined;
  const codesParam = searchParams.get("codes");

  if (region && !isRegion(region)) {
    return NextResponse.json(
      { error: `Región inválida: "${region}"` },
      { status: 400 },
    );
  }

  const codes = codesParam
    ? codesParam
        .split(",")
        .map((c) => c.trim())
        .filter((c) => /^[A-Za-z]{3}$/.test(c))
    : undefined;

  try {
    const countries = await searchCountries({ search: q, region, codes });
    return NextResponse.json({ count: countries.length, countries });
  } catch (error) {
    console.error("[api/countries]", error);
    return NextResponse.json(
      { error: "No se pudieron cargar los países. Intenta de nuevo." },
      { status: 502 },
    );
  }
}
