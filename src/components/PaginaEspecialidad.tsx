import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import ListaComparativa from "@/components/ListaComparativa";
import Migas from "@/components/Migas";
import Podio from "@/components/Podio";
import Posicionamiento from "@/components/Posicionamiento";
import { AVISO_PRECIOS, compararPrecioEntrada, detalleSi, diasPruebaDeclarados, esSi, FECHA_VERIFICACION_TEXTO, precioFmt, type Herramienta } from "@/lib/herramientas";
import { jsonLdBreadcrumb, jsonLdFaq, jsonLdItemList } from "@/lib/seo";

function faqsDe(sector: string, lista: Herramienta[]) {
  const conPrecio = lista.filter((h) => h.precio_desde !== null);
  const barato = [...conPrecio].sort(compararPrecioEntrada)[0];
  const gratis = lista.filter((h) => esSi(h.plan_gratis));
  const verifactu = lista.filter((h) => esSi(h.verifactu));
  // Rango de prueba derivado de los datos de ESTA lista: afirmar «14 a 30
  // días» era falso en listas con pruebas de 7/10 días o solo demo.
  const dias = diasPruebaDeclarados(lista.map((h) => h.prueba_gratis));
  const rango =
    dias.length > 0 && Math.min(...dias) !== Math.max(...dias)
      ? `entre ${Math.min(...dias)} y ${Math.max(...dias)} días`
      : dias.length > 0
        ? `${dias[0]} días`
        : "";
  const textoPruebas =
    dias.length > 0
      ? `Las pruebas gratuitas con duración declarada en esta lista duran ${rango} según el fabricante (${dias.length} de ${lista.length} publican la duración; el resto no la publica, ofrece solo demo o tiene plan gratuito: mira cada ficha).`
      : "En esta lista ningún fabricante declara una duración de prueba concreta en su web oficial: comprueba en cada ficha si ofrece prueba o solo demo antes de registrarte.";
  const faqs = [
    {
      q: `¿Cuánto cuesta un software para ${sector.toLowerCase()}?`,
      a: barato
        ? `El precio de entrada verificado más bajo de esta comparativa, comparado sin IVA, es ${barato.herramienta}, desde ${precioFmt(barato.precio_desde)} (${barato.modelo_cobro.toLowerCase()}${barato.planes_coste ? `, ${barato.planes_coste.iva}` : ""}). El coste real depende de tu equipo: usa la calculadora para estimar 1, 3 o 5 profesionales. Precios verificados en la web oficial de cada fabricante el ${FECHA_VERIFICACION_TEXTO}.`
        : "En esta categoría ningún fabricante publica su precio de forma abierta: hay que pedir presupuesto. Lo indicamos en cada ficha en lugar de mostrar estimaciones de terceros.",
    },
    {
      q: `¿Qué programas para ${sector.toLowerCase()} declaran VeriFactu?`,
      a: verifactu.length
        ? `Según sus webs oficiales verificadas el ${FECHA_VERIFICACION_TEXTO}: ${verifactu.map((h) => h.herramienta).join(", ")}. Confirma siempre la compatibilidad vigente antes de contratar, porque las fechas de obligación han cambiado antes.`
        : `Ninguno de los programas de esta lista declara compatibilidad con VeriFactu en su web oficial a fecha de verificación (${FECHA_VERIFICACION_TEXTO}). Pregúntalo antes de contratar.`,
    },
    {
      q: `¿Hay opciones gratuitas para ${sector.toLowerCase()}?`,
      a: gratis.length
        ? `Sí: ${gratis.map((h) => `${h.herramienta}${detalleSi(h.plan_gratis) ? ` (${detalleSi(h.plan_gratis)})` : ""}`).join("; ")}. ${textoPruebas}`
        : `No hay planes gratuitos permanentes en esta categoría según las webs oficiales verificadas. ${textoPruebas}`,
    },
  ];
  return faqs;
}

export interface SustanciaEspecialidad {
  titulo: string;
  parrafos: string[];
  puntos: string[];
}

// Parámetro de especialidad de la calculadora según la ruta del hub, para
// que «calcula tu coste» llegue ya filtrado (URL compartible, Fase 3).
const PARAM_CALCULADORA: Record<string, string> = {
  "/software-fisioterapia": "fisioterapia",
  "/software-clinicas": "clinicas",
  "/software-psicologia": "psicologia",
  "/software-nutricion": "nutricion",
  "/software-podologia": "podologia",
};

export default function PaginaEspecialidad({
  titulo,
  intro,
  lista,
  ruta,
  sector,
  sustancia,
}: {
  titulo: string;
  intro: string;
  lista: Herramienta[];
  ruta: string;
  sector: string;
  sustancia?: SustanciaEspecialidad;
}) {
  const paramCalculadora = PARAM_CALCULADORA[ruta];
  const rutaCalculadora = paramCalculadora
    ? `/calculadora-precio?equipo=3&especialidad=${paramCalculadora}`
    : "/calculadora-precio";
  const faqs = faqsDe(sector, lista);
  // El podio necesita 3 precios publicados; sin podio (podología: 2) el
  // enlace «Respuesta corta» apuntaría a un ancla muerta: no se enlaza.
  const hayPodio = lista.filter((h) => h.precio_desde !== null).length >= 3;
  const migas = [
    { nombre: "Inicio", ruta: "/" },
    { nombre: sector, ruta },
  ];
  return (
    <div>
      <JsonLd datos={jsonLdItemList(titulo, lista, ruta)} />
      <JsonLd datos={jsonLdFaq(faqs)} />
      <JsonLd datos={jsonLdBreadcrumb(migas)} />
      <Migas migas={migas} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">{titulo}</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-neutral-600">{intro}</p>
      <p className="mt-2 text-xs font-medium uppercase tracking-wide text-neutral-500">
        Última verificación de precios: {FECHA_VERIFICACION_TEXTO} · {lista.length} programas
      </p>
      <nav aria-label="Índice de esta página" className="mt-5 flex flex-wrap gap-2">
        {[
          ...(hayPodio ? [{ href: "#respuesta-corta", texto: "Respuesta corta" }] : []),
          { href: "#comparativa", texto: "Comparativa completa" },
          ...(sustancia ? [{ href: "#en-esta-especialidad", texto: "En esta especialidad" }] : []),
          { href: "#como-elegir", texto: "Cómo elegir" },
          { href: "#faq", texto: "Preguntas frecuentes" },
        ].map((x) => (
          <a
            key={x.href}
            href={x.href}
            className="inline-flex min-h-11 items-center rounded-full bg-white px-4 py-2 text-sm font-medium text-primary shadow-sm ring-1 ring-neutral-200 transition hover:ring-primary"
          >
            {x.texto}
          </a>
        ))}
      </nav>
      <div className="mt-6">
        {hayPodio && (
          <div id="respuesta-corta" className="scroll-mt-28">
            <Podio lista={lista} ambito={sector.toLowerCase()} />
          </div>
        )}
        <div id="comparativa" className="scroll-mt-28">
          <ListaComparativa lista={lista} />
        </div>
      </div>
      {sustancia && (
        <section id="en-esta-especialidad" className="mt-10 scroll-mt-28 rounded-tarjeta bg-white p-6 ring-1 ring-neutral-100">
          <h2 className="text-xl font-bold text-primary">{sustancia.titulo}</h2>
          <div className="mt-3 max-w-3xl space-y-3 text-sm leading-relaxed text-neutral-700">
            {sustancia.parrafos.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
            <ul className="list-disc space-y-1.5 pl-5">
              {sustancia.puntos.map((p) => (
                <li key={p.slice(0, 40)}>{p}</li>
              ))}
            </ul>
            <p>
              Con tu equipo en mente, pasa estos {lista.length} programas por la{" "}
              <Link href={rutaCalculadora} className="font-semibold text-primary-text underline">
                calculadora ya filtrada por {sector.toLowerCase()}
              </Link>{" "}
              y comparte el enlace con quien decida contigo: la URL guarda equipo y especialidad.
            </p>
          </div>
        </section>
      )}
      <section id="como-elegir" className="mt-10 scroll-mt-28 rounded-tarjeta bg-fondo-suave p-6 ring-1 ring-neutral-100">
        <h2 className="text-xl font-bold text-primary">Cómo elegir software para {sector.toLowerCase()}</h2>
        <div className="mt-3 grid gap-4 text-sm leading-relaxed text-neutral-700 md:grid-cols-3">
          <p>
            <strong className="text-neutral-900">1. Mira el tramo de plan, no solo el precio de entrada.</strong>{" "}
            Casi ningún fabricante cobra «precio de entrada × profesionales»: venden tramos (p. ej. un plan
            Clínica que cubre de 2 a 4 profesionales) o base más suplemento. Compara tu coste real con 1, 3, 5
            o 10 profesionales en la{" "}
            <Link href={rutaCalculadora} className="font-semibold text-primary-text underline">
              calculadora de coste por equipo
            </Link>
            .
          </p>
          <p>
            <strong className="text-neutral-900">2. Exige VeriFactu por escrito.</strong> Si facturas con el
            programa, tendrá que generar registros verificables antes del 6 de octubre de 2028 (Real
            Decreto-ley 43/2026). En cada ficha recogemos lo que declara el fabricante en su web oficial,
            con fecha, y en cada ficha si su declaración responsable VeriFactu está publicada en su web
            oficial (comprobado el 14 de diciembre de 2026). La lista está en{" "}
            <Link href="/verifactu-clinicas" className="font-semibold text-primary-text underline">
              software que declara VeriFactu
            </Link>
            .
          </p>
          <p>
            <strong className="text-neutral-900">3. Prueba antes de pagar.</strong> La duración de la
            prueba varía por fabricante y no todos la publican (algunos solo ofrecen demo): consta en
            cada ficha. Agenda una semana real de citas, emite una factura de prueba y comprueba WhatsApp y
            la cita online con tus propios pacientes antes de decidir.
          </p>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Link
            href="/guias/como-elegir-software-fisioterapia"
            className="group flex items-center gap-4 rounded-bloque bg-white p-4 shadow-sm ring-1 ring-neutral-100 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/fotos/consulta-clinica.jpg" alt="" className="h-14 w-20 shrink-0 rounded-control object-cover" loading="lazy" />
            <span>
              <span className="block text-xs font-semibold uppercase tracking-wide text-neutral-500">Guía</span>
              <span className="block font-display font-bold leading-snug text-neutral-900 group-hover:text-primary">
                Cómo elegir software de fisioterapia
              </span>
            </span>
          </Link>
          <Link
            href="/guias/cuanto-cuesta-software-clinica"
            className="group flex items-center gap-4 rounded-bloque bg-white p-4 shadow-sm ring-1 ring-neutral-100 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/fotos/clinica-moderna.jpg" alt="" className="h-14 w-20 shrink-0 rounded-control object-cover" loading="lazy" />
            <span>
              <span className="block text-xs font-semibold uppercase tracking-wide text-neutral-500">Guía</span>
              <span className="block font-display font-bold leading-snug text-neutral-900 group-hover:text-primary">
                ¿Cuánto cuesta un software para una clínica?
              </span>
            </span>
          </Link>
        </div>
      </section>
      <section id="faq" className="mt-8 scroll-mt-28">
        <h2 className="mb-3 text-xl font-bold text-primary">Preguntas frecuentes</h2>
        <div className="space-y-2">
          {faqs.map((f) => (
            <details key={f.q} className="rounded-bloque border border-borde bg-white px-5 py-4 shadow-sm">
              <summary className="-my-2.5 cursor-pointer py-2.5 font-display font-bold text-neutral-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <section aria-label="Cómo comparamos" className="mt-8 rounded-tarjeta bg-fondo-suave p-6 ring-1 ring-neutral-100">
        <h2 className="mb-2 text-xl font-bold text-primary">Cómo comparamos esta lista</h2>
        <p className="mb-3 max-w-3xl text-sm leading-relaxed text-neutral-700">
          El orden por defecto es el precio de entrada verificado, no una nota de calidad: «mejor» aquí
          significa opciones ordenadas con datos comprobables para que decidas según tu equipo y tus
          funciones imprescindibles.
        </p>
        <Posicionamiento />
      </section>
      <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
    </div>
  );
}
