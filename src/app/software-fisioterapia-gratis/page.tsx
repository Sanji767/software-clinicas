import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Migas from "@/components/Migas";
import { AVISO_PRECIOS, compararPrecioEntrada, detalleSi, diasPruebaDeclarados, esSi, FECHA_VERIFICACION_TEXTO, herramientas, porSector, precioFmt, tieneFuncion } from "@/lib/herramientas";
import { jsonLdBreadcrumb, jsonLdFaq, jsonLdItemList } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Software de fisioterapia gratis en España: planes gratuitos reales y pruebas (2026)",
  description:
    "Qué programas de fisioterapia son gratis de verdad en España: planes gratuitos permanentes verificados, pruebas gratuitas declaradas por cada fabricante y los límites que hay que mirar antes de empezar.",
  alternates: { canonical: "/software-fisioterapia-gratis" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Fisioterapia", ruta: "/software-fisioterapia" },
  { nombre: "Software de fisioterapia gratis", ruta: "/software-fisioterapia-gratis" },
];

const SECCIONES = [
  { id: "gratis-de-verdad", texto: "Gratis de verdad: los planes permanentes" },
  { id: "pruebas", texto: "Pruebas gratuitas: la vía más común" },
  { id: "limites", texto: "Los límites que hay que mirar" },
  { id: "cuando-pagar", texto: "Cuándo merece la pena pagar" },
];

export default function GuiaSoftwareFisioterapiaGratis() {
  // Ámbito fisioterapia de verdad: también los multi-especialidad que
  // declaran «Fisio» (Qclinicas, con plan Free, encabeza el precio).
  const fisio = porSector("Fisioterapia");
  const gratis = fisio.filter((h) => esSi(h.plan_gratis));
  const conPrueba = fisio.filter((h) => !esSi(h.plan_gratis) && tieneFuncion(h.prueba_gratis));
  const fisioBarato = [...fisio].filter((h) => h.precio_desde !== null).sort(compararPrecioEntrada)[0];
  const dias = diasPruebaDeclarados(fisio.map((h) => h.prueba_gratis));
  const rangoPruebas =
    dias.length > 0
      ? `entre ${Math.min(...dias)} y ${Math.max(...dias)} días según el fabricante`
      : "con la duración que declare cada fabricante";

  const faq = [
    {
      q: "¿Existe un software de fisioterapia totalmente gratis?",
      a: `Planes gratuitos permanentes hay pocos: según las webs oficiales verificadas el ${FECHA_VERIFICACION_TEXTO}, ${gratis.map((h) => `${h.herramienta}${detalleSi(h.plan_gratis) ? ` (${detalleSi(h.plan_gratis)})` : ""}`).join(" y ")}. Son planes con límites (por ejemplo, un tope de reservas al mes), pensados para empezar o para consultas muy pequeñas.`,
    },
    {
      q: "¿Cuánto duran las pruebas gratuitas?",
      a: `En los programas de fisioterapia comparados, las pruebas declaradas duran ${rangoPruebas}; algunos no publican la duración u ofrecen solo demo. Algunas piden tarjeta y otras no; comprueba en cada ficha qué declara el fabricante antes de registrarte.`,
    },
    {
      q: "¿Qué pasa cuando se acaba la prueba?",
      a: "Depende del fabricante: unos bloquean el acceso hasta que pagas, otros te dejan en modo lectura. Antes de meter pacientes reales en una prueba, pregunta qué pasa con tus datos si no continúas y si puedes exportarlos.",
    },
    {
      q: "¿Cuál es el programa de fisioterapia más barato si pago?",
      a: fisioBarato
        ? `El precio de entrada verificado más bajo entre los programas que declaran fisioterapia, comparado sin IVA, es ${fisioBarato.herramienta}, desde ${precioFmt(fisioBarato.precio_desde)} (${fisioBarato.modelo_cobro.toLowerCase()}). El coste real depende de tu equipo: míralo en la calculadora.`
        : "Consulta la comparativa de fisioterapia para ver los precios de entrada verificados.",
    },
  ];

  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <JsonLd datos={jsonLdItemList("Software de fisioterapia gratis: planes gratuitos reales", gratis, "/software-fisioterapia-gratis")} />
      <JsonLd datos={jsonLdFaq(faq)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">
        Software de fisioterapia gratis: planes gratuitos reales y pruebas (2026)
      </h1>
      <p className="mt-2 text-xs font-medium uppercase tracking-wide text-neutral-500">
        Comparativa independiente · Datos verificados el {FECHA_VERIFICACION_TEXTO} en la web oficial de cada fabricante
      </p>
      <div className="mt-4 space-y-4 leading-relaxed text-neutral-700">
        <p>
          «Gratis» en software de clínicas puede significar tres cosas muy distintas: un plan gratuito
          permanente con límites, una prueba gratuita ({rangoPruebas}), o un precio de entrada tan bajo
          que casi lo parece. Esta guía separa unas de otras con los datos de los {fisio.length}{" "}
          programas que declaran fisioterapia de los {herramientas.length} que comparamos, verificados
          en la web oficial de cada fabricante.
        </p>

        <nav aria-label="Índice de la guía" className="rounded-3xl bg-fondo-suave px-5 py-4">
          <p className="font-display text-sm font-bold uppercase tracking-wide text-primary-text">En esta guía</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-neutral-700">
            {SECCIONES.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-primary hover:underline">{s.texto}</a>
              </li>
            ))}
          </ol>
        </nav>

        <h2 id="gratis-de-verdad" className="scroll-mt-28 pt-2 text-xl font-bold text-primary">Gratis de verdad: los planes permanentes</h2>
        <p>
          De los {fisio.length} programas que declaran fisioterapia, solo {gratis.length} declaran un
          plan gratuito permanente en su web oficial:
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {gratis.map((h) => (
            <Link
              key={h.slug}
              href={`/herramienta/${h.slug}`}
              className="group rounded-3xl bg-white p-5 shadow-[0_2px_16px_rgba(22,51,0,0.07)] ring-1 ring-neutral-100 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="font-display text-lg font-bold text-neutral-900 group-hover:text-primary">{h.herramienta}</span>
              <span className="mt-1 block text-sm text-neutral-600">Plan gratis: {detalleSi(h.plan_gratis) || "permanente"}</span>
              <span className="mt-2 block text-sm font-semibold text-primary-text">
                {h.precio_desde !== null ? `Después, desde ${precioFmt(h.precio_desde)}` : "Ver ficha"} →
              </span>
            </Link>
          ))}
        </div>
        <p>
          Son planes para empezar: agenda y fichas básicas con un tope de uso. Si tu consulta crece, el
          salto al plan de pago es el modelo de negocio del fabricante, así que mira el precio del primer
          plan de pago antes de enamorarte del gratis.
        </p>

        <h2 id="pruebas" className="scroll-mt-28 pt-2 text-xl font-bold text-primary">Pruebas gratuitas: la vía más común</h2>
        <p>
          Estos son los programas de fisioterapia que declaran prueba gratuita en su web oficial
          ({rangoPruebas}), con lo que dice cada uno. Los que solo ofrecen demo o no publican prueba no
          aparecen en esta lista:
        </p>
        <ul className="space-y-2">
          {conPrueba.map((h) => (
            <li key={h.slug} className="flex flex-wrap items-baseline gap-x-2 rounded-2xl bg-white px-4 py-3 ring-1 ring-neutral-100">
              <Link href={`/herramienta/${h.slug}`} className="font-semibold text-neutral-900 hover:text-primary hover:underline">
                {h.herramienta}
              </Link>
              <span className="text-sm text-neutral-600">{h.prueba_gratis}</span>
            </li>
          ))}
        </ul>
        <p>
          Consejo práctico: usa la prueba con una semana real de trabajo — agenda tus citas, emite una
          factura de prueba y prueba los recordatorios — y no con datos de ejemplo. Y pregunta antes qué
          pasa con tus datos si no continúas.
        </p>

        <h2 id="limites" className="scroll-mt-28 pt-2 text-xl font-bold text-primary">Los límites que hay que mirar</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong>Topes de uso:</strong> reservas, pacientes o documentos al mes. Al superarlos, toca pagar.</li>
          <li><strong>Funciones bloqueadas:</strong> WhatsApp, cita online o facturación pueden ser solo de pago.</li>
          <li><strong>Tarjeta por adelantado:</strong> algunas pruebas la piden y cobran al terminar si no cancelas.</li>
          <li><strong>Exportación de datos:</strong> si no puedes sacar tus pacientes e historias, cambiar luego cuesta caro.</li>
          <li><strong>Soporte:</strong> en planes gratuitos suele ser solo por correo o documentación.</li>
        </ul>

        <h2 id="cuando-pagar" className="scroll-mt-28 pt-2 text-xl font-bold text-primary">Cuándo merece la pena pagar</h2>
        <p>
          Cuando el programa te ahorra más tiempo del que cuesta: recordatorios automáticos que reducen
          huecos, cita online que llena la agenda y facturación en regla (VeriFactu) sin hojas de cálculo
          paralelas. Con los precios de entrada verificados, un autónomo puede empezar por menos de
          20 €/mes en varios programas; el coste con equipo lo tienes en la{" "}
          <Link href="/calculadora-precio" className="font-medium text-primary underline">
            calculadora de coste real
          </Link>
          . Y si quieres ver todos los programas de la especialidad, aquí está la{" "}
          <Link href="/software-fisioterapia" className="font-medium text-primary underline">
            comparativa completa de software de fisioterapia
          </Link>
          . Entre los dos planes gratuitos, la comparación directa está en{" "}
          <Link href="/comparar/serenna-vs-qclinicas-cloud" className="font-medium text-primary underline">
            Serenna vs Qclinicas Cloud
          </Link>
          .
        </p>

        <h2 className="pt-2 text-xl font-bold text-primary">Preguntas frecuentes</h2>
        <div className="space-y-2">
          {faq.map((f) => (
            <details key={f.q} className="rounded-2xl border border-borde bg-white px-5 py-4 shadow-sm">
              <summary className="-my-2.5 cursor-pointer py-2.5 font-display font-bold text-neutral-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{f.a}</p>
            </details>
          ))}
        </div>

        <p className="text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
      </div>
    </article>
  );
}
