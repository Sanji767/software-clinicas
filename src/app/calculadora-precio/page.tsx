import type { Metadata } from "next";
import Link from "next/link";
import Calculadora from "@/components/Calculadora";
import JsonLd from "@/components/JsonLd";
import Migas from "@/components/Migas";
import { AVISO_PRECIOS, FECHA_VERIFICACION_TEXTO } from "@/lib/herramientas";
import { jsonLdBreadcrumb, jsonLdCalculadora } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Calculadora de coste real por equipo: 1, 3, 5 o 10 profesionales",
  description:
    "Calcula el coste mensual estimado de cada programa según el tamaño de tu equipo (1, 3, 5 o 10 profesionales), con el tramo de plan publicado que necesitarías en cada fabricante.",
  alternates: { canonical: "/calculadora-precio" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Calculadora de coste real", ruta: "/calculadora-precio" },
];

export default function CalculadoraPrecio() {
  return (
    <div>
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <JsonLd datos={jsonLdCalculadora()} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
        Calculadora de coste real por tamaño de equipo
      </h1>
      <p className="mt-3 max-w-3xl text-neutral-600">
        El precio de entrada no es el precio que pagarás: casi ningún fabricante cobra simplemente
        «precio de entrada × profesionales». La mayoría vende tramos de plan (por ejemplo, un plan
        Clínica que cubre de 2 a 4 profesionales) o una base más un suplemento por profesional
        adicional. Elige el tamaño de tu equipo y compara el coste estimado según el tramo publicado
        que necesitarías en cada programa. Tramos verificados en la web oficial de cada fabricante el{" "}
        {FECHA_VERIFICACION_TEXTO}; si un programa no publica tramo para tu equipo, verás «pedir
        presupuesto» en vez de una cifra inventada. Filtra por especialidad y comparte el resultado:
        la URL guarda tu equipo y especialidad (por ejemplo, ?equipo=5&amp;especialidad=psicologia) y
        quien la abra verá esta misma tabla, sin registrarse ni dejar su correo.
      </p>
      <noscript>
        <p className="mt-3 max-w-3xl rounded-bloque bg-fondo-suave p-4 text-sm leading-relaxed text-neutral-700">
          Sin JavaScript ves la tabla completa para un equipo de 3 profesionales y todas las
          especialidades. Activa JavaScript para cambiar el equipo o la especialidad; el contenido es
          el mismo, solo cambia el filtro.
        </p>
      </noscript>
      <div className="mt-6">
        <Calculadora />
      </div>
      <section aria-label="Sigue comparando" className="mt-8 max-w-3xl space-y-3 leading-relaxed text-neutral-700">
        <h2 className="text-xl font-bold text-primary">Sigue comparando</h2>
        <p>
          ¿No sabes por dónde empezar? Responde el{" "}
          <Link href="/recomendador" className="font-semibold text-primary-text underline">
            recomendador en 5 preguntas
          </Link>{" "}
          y quédate con los programas que cumplen lo que pides. ¿Quieres el contexto de precios antes de calcular? Lee la guía{" "}
          <Link href="/guias/cuanto-cuesta-software-clinica" className="font-semibold text-primary-text underline">
            cuánto cuesta un software para una clínica en España
          </Link>
          . ¿Ya tienes especialidad clara? Ve a la comparativa de{" "}
          <Link href="/software-fisioterapia" className="font-semibold text-primary-text underline">fisioterapia</Link>,{" "}
          <Link href="/software-clinicas" className="font-semibold text-primary-text underline">clínicas multi-especialidad</Link>,{" "}
          <Link href="/software-psicologia" className="font-semibold text-primary-text underline">psicología</Link>,{" "}
          <Link href="/software-nutricion" className="font-semibold text-primary-text underline">nutrición</Link> o{" "}
          <Link href="/software-podologia" className="font-semibold text-primary-text underline">podología</Link>.
          Y si facturas con el programa, comprueba qué fabricantes{" "}
          <Link href="/verifactu-clinicas" className="font-semibold text-primary-text underline">
            declaran VeriFactu
          </Link>{" "}
          y cómo verificamos cada dato en{" "}
          <Link href="/metodologia" className="font-semibold text-primary-text underline">nuestra metodología</Link>.
        </p>
      </section>
      <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
    </div>
  );
}
