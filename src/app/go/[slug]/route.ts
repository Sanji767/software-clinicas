import { NextResponse } from "next/server";
import webs from "@/data/webs.json";
import { porSlug } from "@/lib/herramientas";

// Capa de salida a webs oficiales. Hoy redirige a la web oficial de cada
// fabricante sin parámetros de afiliado (no hay acuerdos todavía). Cuando
// exista un acuerdo de partner, se añade aquí su parámetro y el enlace en
// la ficha pasa a rel="sponsored nofollow", señalado en la propia ficha.
export function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const destino = (webs as Record<string, string | null>)[slug];
    if (!porSlug(slug) || !destino) {
      return NextResponse.redirect(new URL("/", "https://software-clinicas-one.vercel.app"), 302);
    }
    return NextResponse.redirect(destino, 302);
  });
}
