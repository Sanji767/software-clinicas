import Link from "next/link";
import { DECLARACIONES_PUBLICADAS, DECLARAN_VERIFACTU, FECHA_DECLARACIONES_TEXTO, FECHA_VERIFICACION_TEXTO, herramientas } from "@/lib/herramientas";

// Frase de posicionamiento única (Fase 1 Prompt 2, 12 dic 2026): honesta y
// comprobable hoy. Cuatro patas: precio oficial con fecha, coste por equipo,
// sin posiciones pagadas y VeriFactu declarado, con la declaración
// responsable comprobada programa a programa (Fase 4B, 14 dic 2026).
export default function Posicionamiento({ oscuro = false }: { oscuro?: boolean }) {
  const conPrecio = herramientas.filter((h) => h.precio_desde !== null).length;
  const sinPrecio = herramientas.length - conPrecio;
  const enlace = oscuro
    ? "font-semibold text-white underline"
    : "font-semibold text-primary-text underline";
  return (
    <div>
      <p className={`max-w-3xl leading-relaxed ${oscuro ? "text-primary-light" : "text-neutral-700"}`}>
        Comparamos {herramientas.length} programas con precios comprobados en la web oficial de cada
        fabricante (última verificación: {FECHA_VERIFICACION_TEXTO}; {conPrecio} con precio público y{" "}
        {sinPrecio} que no lo publican, y lo decimos en vez de inventarlo), coste estimado por tamaño de
        equipo según el tramo de plan publicado y orden sin posiciones pagadas. De VeriFactu recogemos lo
        que cada fabricante <strong>declara</strong> en su web y, desde el {FECHA_DECLARACIONES_TEXTO}, si su
        declaración responsable está publicada en ella: hoy la publican {DECLARACIONES_PUBLICADAS} de los{" "}
        {DECLARAN_VERIFACTU} programas que declaran compatibilidad, y en cada ficha consta el resultado.
        La obligación para los usuarios
        llega antes del 6 de octubre de 2028 (Real Decreto-ley 43/2026).
      </p>
      <p className={`mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm ${oscuro ? "text-primary-light" : "text-neutral-600"}`}>
        <Link href="/metodologia" className={`inline-flex min-h-11 items-center ${enlace}`}>
          Cómo verificamos cada dato
        </Link>
        <Link href="/calculadora-precio" className={`inline-flex min-h-11 items-center ${enlace}`}>
          Calculadora de coste por equipo
        </Link>
        <Link href="/verifactu-clinicas" className={`inline-flex min-h-11 items-center ${enlace}`}>
          Qué programas declaran VeriFactu
        </Link>
      </p>
    </div>
  );
}
