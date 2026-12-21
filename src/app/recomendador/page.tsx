import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Migas from "@/components/Migas";
import Recomendador, { type ProgramaRecomendador } from "@/components/Recomendador";
import {
  AVISO_PRECIOS,
  DECLARACIONES_PUBLICADAS,
  DECLARAN_VERIFACTU,
  FECHA_DECLARACIONES_TEXTO,
  FECHA_VERIFICACION_TEXTO,
  declaracionDe,
  herramientas,
} from "@/lib/herramientas";
import { jsonLdBreadcrumb, jsonLdFaq, jsonLdRecomendador } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Encuentra tu software de clínica en 5 preguntas",
  description:
    "Responde especialidad, equipo, presupuesto, VeriFactu y WhatsApp: te mostramos qué programas cumplen tus cinco respuestas, ordenados por el coste estimado de tu equipo, con precios verificados en webs oficiales. Sin registro.",
  alternates: { canonical: "/recomendador" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Recomendador en 5 preguntas", ruta: "/recomendador" },
];

const FAQ = [
  {
    q: "¿Cómo decide el recomendador qué programas mostrar?",
    a: "Filtra el catálogo comparado con tus cinco respuestas usando solo datos verificados en la web oficial de cada fabricante: especialidad declarada, coste estimado según el tramo de plan que necesitaría tu equipo, presupuesto sin IVA, nivel de VeriFactu que exiges y si declara WhatsApp para pacientes. Ordena por coste estimado de tu equipo, de menor a mayor. No hay posiciones pagadas ni una puntuación de calidad inventada.",
  },
  {
    q: "¿Qué pasa si ningún programa cumple mis cinco respuestas?",
    a: "Te lo decimos tal cual y te enseñamos los más cercanos con el criterio que incumple cada uno (por ejemplo, supera tu presupuesto o declara VeriFactu pero no tiene publicada su declaración responsable). Nunca rellenamos el resultado con programas que no cumplen haciéndolos pasar por recomendación.",
  },
  {
    q: "¿Tengo que dejar mi correo para ver el resultado?",
    a: "No. El resultado completo se ve sin registro y la URL guarda tus respuestas para compartirla. Hoy no recogemos correos en esta página.",
  },
  {
    q: "Si un programa declara WhatsApp o VeriFactu, ¿está incluido en el precio?",
    a: "No siempre: en varios fabricantes WhatsApp es un add-on, un extra por mensaje o solo está en planes superiores, y con VeriFactu pasa algo parecido. Por eso cada tarjeta enseña el texto exacto verificado en su web oficial, para que lo compruebes antes de contratar.",
  },
];

export default function RecomendadorPage() {
  const programas: ProgramaRecomendador[] = herramientas.map((h) => ({
    herramienta: h.herramienta,
    slug: h.slug,
    sector_principal: h.sector_principal,
    otros_sectores: h.otros_sectores,
    precio_desde: h.precio_desde,
    planes_coste: h.planes_coste,
    modelo_cobro: h.modelo_cobro,
    plan_gratis: h.plan_gratis,
    prueba_gratis: h.prueba_gratis,
    verifactu: h.verifactu,
    whatsapp: h.whatsapp,
    estadoDeclaracion: declaracionDe(h.slug).estado,
    fecha_fuente: h.fecha_fuente,
  }));

  return (
    <div>
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <JsonLd datos={jsonLdRecomendador()} />
      <JsonLd datos={jsonLdFaq(FAQ)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
        Encuentra tu software de clínica en 5 preguntas
      </h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-neutral-600">
        Especialidad, tamaño de equipo, presupuesto, VeriFactu y WhatsApp. Con eso filtramos los{" "}
        {herramientas.length} programas comparados y te enseñamos solo los que cumplen tus cinco
        respuestas, ordenados por el coste estimado de tu equipo según el tramo de plan publicado.
        Precios verificados en la web oficial de cada fabricante el {FECHA_VERIFICACION_TEXTO}; de los{" "}
        {DECLARAN_VERIFACTU} que declaran VeriFactu, {DECLARACIONES_PUBLICADAS} tenían su declaración
        responsable publicada en su web al comprobarlo el {FECHA_DECLARACIONES_TEXTO}. Sin registro,
        sin correo y sin posiciones pagadas.
      </p>
      <noscript>
        <p className="mt-3 max-w-3xl rounded-bloque bg-fondo-suave p-4 text-sm leading-relaxed text-neutral-700">
          Sin JavaScript ves el resultado por defecto (fisioterapia, equipo de 3 profesionales, sin
          límite de presupuesto). Activa JavaScript para cambiar las respuestas; el contenido es el
          mismo, solo cambia el filtro.
        </p>
      </noscript>
      <div className="mt-6">
        <Recomendador programas={programas} />
      </div>

      <section aria-label="Preguntas frecuentes" className="mt-12 max-w-3xl">
        <h2 className="font-display text-2xl font-bold text-primary">Preguntas frecuentes</h2>
        <div className="mt-4 space-y-5">
          {FAQ.map((f) => (
            <div key={f.q}>
              <h3 className="font-display font-bold text-neutral-900">{f.q}</h3>
              <p className="mt-1 leading-relaxed text-neutral-700">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Sigue comparando" className="mt-10 max-w-3xl space-y-3 leading-relaxed text-neutral-700">
        <h2 className="font-display text-xl font-bold text-primary">Sigue comparando</h2>
        <p>
          ¿Quieres ver la tabla completa de costes sin filtrar? Usa la{" "}
          <Link href="/calculadora-precio" className="font-semibold text-primary-text underline">
            calculadora de coste real por equipo
          </Link>
          . ¿Dudas con la facturación? Lee la guía de{" "}
          <Link href="/guias/verifactu-para-clinicas" className="font-semibold text-primary-text underline">
            VeriFactu para clínicas
          </Link>{" "}
          y la lista de{" "}
          <Link href="/verifactu-clinicas" className="font-semibold text-primary-text underline">
            programas que declaran VeriFactu
          </Link>
          . Y así{" "}
          <Link href="/metodologia" className="font-semibold text-primary-text underline">
            verificamos cada precio y cada función
          </Link>
          .
        </p>
      </section>
      <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
    </div>
  );
}
