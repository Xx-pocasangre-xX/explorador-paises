import { NextResponse } from "next/server";
import { getCountryByCode } from "@/lib/countries";

/** GET /api/countries/:code — detalle de un país por su código cca3 */
export async function GET(
  _request: Request,
  { params }: RouteContext<"/api/countries/[code]">,
) {
  const { code } = await params;

  if (!/^[A-Za-z]{3}$/.test(code)) {
    return NextResponse.json(
      { error: "El código debe tener 3 letras (ISO 3166-1 alpha-3)." },
      { status: 400 },
    );
  }

  try {
    const country = await getCountryByCode(code);
    if (!country) {
      return NextResponse.json(
        { error: `No existe un país con el código "${code}".` },
        { status: 404 },
      );
    }
    return NextResponse.json(country);
  } catch (error) {
    console.error("[api/countries/:code]", error);
    return NextResponse.json(
      { error: "No se pudo cargar el país. Intenta de nuevo." },
      { status: 502 },
    );
  }
}
