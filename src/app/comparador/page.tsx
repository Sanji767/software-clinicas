import type { Metadata } from "next";
import Link from "next/link";
import ComparadorLibre, { type ProgramaComparador } from "@/components/ComparadorLibre";
import JsonLd from "@/components/JsonLd";
import Migas from "@/components/Migas";
import {
  AVISO_PRECIOS,
  FECHA_VERIFICACION_TEXTO,
  declaracionDe,
  herramientas,
} from "@/lib/herramientas";
import { jsonLdBreadcrumb, jsonLdComparador, jsonLdFaq } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Comparador libre: elige 2–4 programas y míralos lado a lado",
  description:
    "Elige de 2 a 4 programas de software para clínicas y compáralos lado a lado: coste estimado para tu equipo, VeriFactu y su declaración responsable, WhatsApp, plan gratis y prueba. Precios verificados en webs oficiales, sin registro.",
  alternates: { canonical: "/comparador" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Comparador libre", ruta: "/comparador" },
];

const FAQ = [
  {
    q: "¿En qué se diferencia de las comparativas «X vs Y»?",
    a: "Las comparativas X vs Y tienen análisis editorial propio de ese par concreto (para quién gana cada uno y por qué). Este comparador libre no opina: pone lado a lado los mismos datos verificados de las fichas de los 2–4 programas que elijas, con el coste estimado para tu tamaño de equipo. Si tu par tiene análisis, lo encontrarás enlazado desde la ficha de cada programa.",
  },
  {
    q: "¿Por qué solo se marca el coste más bajo y no un «ganador»?",
    a: "Porque el precio no lo es todo y no tenemos una puntuación de calidad verificada que enseñar: sin opiniones reales recogidas ni pruebas propias publicadas, declarar un ganador sería inventarlo. El coste más bajo para tu equipo sí es un dato comprobable, así que se marca cuando es único y comparable sin IVA; el resto (VeriFactu, WhatsApp, plan gratis…) lo juzgas tú con el texto exacto de cada fabricante a la vista.",
  },
  {
    q: "¿Puedo compartir la comparación con mi socio o mi equipo?",
    a: "Sí: la URL guarda los programas elegidos y el tamaño de equipo, y el botón «Copiar enlace» te la deja lista para enviar. Quien la abra verá exactamente esta comparación, sin registro.",
  },
  {
    q: "¿Qué significa «No publicado» en una columna?",
    a: "Que ese dato (precio, TicketBAI, multicentro…) no consta en la web oficial del fabricante en la fecha de verificación indicada en su columna. No significa que no lo tenga: significa que no lo publica, así que pídelo por escrito antes de contratar y no lo des por incluido en el precio.",
  },
];

export default function ComparadorPage() {
  const programas: ProgramaComparador[] = herramientas.map((h) => ({
    herramienta: h.herramienta,
    slug: h.slug,
    sector_principal: h.sector_principal,
    otros_sectores: h.otros_sectores,
    precio_desde: h.precio_desde,
    precio_texto: h.precio_texto,
    modelo_cobro: h.modelo_cobro,
    plan_gratis: h.plan_gratis,
    prueba_gratis: h.prueba_gratis,
    verifactu: h.verifactu,
    estadoDeclaracion: declaracionDe(h.slug).estado,
    ticketbai: h.ticketbai,
    whatsapp: h.whatsapp,
    cita_online: h.cita_online,
    historia_clinica: h.historia_clinica,
    bonos: h.bonos,
    multicentro: h.multicentro,
    ia: h.ia,
    fecha_fuente: h.fecha_fuente,
    planes_coste: h.planes_coste,
  }));

  return (
    <div>
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <JsonLd datos={jsonLdComparador()} />
      <JsonLd datos={jsonLdFaq(FAQ)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
        Comparador libre: tus programas, lado a lado
      </h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-neutral-600">
        Ya tienes candidatos y quieres verlos frente a frente: elige de 2 a 4 de los{" "}
        {herramientas.length} programas comparados y tu tamaño de equipo. Verás el coste estimado
        según el tramo de plan publicado, VeriFactu con el estado de su declaración responsable,
        WhatsApp, plan gratis y prueba —con el texto exacto verificado en la web oficial de cada
        fabricante el {FECHA_VERIFICACION_TEXTO}—. Sin registro, sin correo y sin posiciones
        pagadas.
      </p>
      <noscript>
        <p className="mt-3 max-w-3xl rounded-bloque bg-fondo-suave p-4 text-sm leading-relaxed text-neutral-700">
          Sin JavaScript ves la comparación por defecto (Serenna frente a TUFISIO, equipo de 3
          profesionales). Activa JavaScript para elegir otros programas; los datos son los mismos.
        </p>
      </noscript>
      <div className="mt-6">
        <ComparadorLibre programas={programas} />
      </div>

      <section aria-label="Cómo leer la comparación" className="mt-12 max-w-3xl">
        <h2 className="font-display text-2xl font-bold text-primary">
          Cómo leerla sin que te engañe el precio de entrada
        </h2>
        <div className="mt-4 space-y-3 leading-relaxed text-neutral-700">
          <p>
            Compara primero la fila de coste de tu equipo, no el precio de entrada: un programa que
            cobra por profesional puede ser el más barato en solitario y el más caro con cinco
            agendas, y al revés con los que cobran por clínica. Cada columna enseña el plan que
            necesitarías, si su precio lleva IVA incluido y si el pago es mensual o anual, para que
            ninguna cifra parezca menor de lo que es.
          </p>
          <p>
            Después mira las filas que deciden en tu centro: si facturas, VeriFactu y si su
            declaración responsable está publicada (no basta con que declare compatibilidad); si
            tus pacientes faltan sin avisar, WhatsApp y si va incluido o es un extra; y si empiezas,
            plan gratis y días de prueba reales. ¿Aún no tienes candidatos? El{" "}
            <Link href="/recomendador" className="font-semibold text-primary-text underline">
              recomendador en 5 preguntas
            </Link>{" "}
            filtra por tus respuestas, y la{" "}
            <Link href="/calculadora-precio" className="font-semibold text-primary-text underline">
              calculadora de coste real
            </Link>{" "}
            enseña los {herramientas.length} programas a la vez. Así{" "}
            <Link href="/metodologia" className="font-semibold text-primary-text underline">
              verificamos cada precio y cada función
            </Link>
            .
          </p>
        </div>
      </section>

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
      <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
    </div>
  );
}
