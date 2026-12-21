import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Migas from "@/components/Migas";
import { AVISO_PRECIOS, esSi, FECHA_VERIFICACION_TEXTO, herramientas, tieneFuncion } from "@/lib/herramientas";
import { jsonLdArticulo, jsonLdBreadcrumb, jsonLdFaq } from "@/lib/seo";

export const metadata: Metadata = {
  title: "VeriFactu para clínicas: fechas, declaración responsable y qué exigir a tu software",
  description:
    "Guía independiente de VeriFactu para clínicas y fisioterapeutas: obligación antes del 6 de octubre de 2028 (Real Decreto-ley 43/2026), modalidades, declaración responsable, TicketBAI y qué programas lo declaran según su web oficial.",
  alternates: { canonical: "/guias/verifactu-para-clinicas" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Guías", ruta: "/guias" },
  { nombre: "VeriFactu para clínicas", ruta: "/guias/verifactu-para-clinicas" },
];

const SECCIONES = [
  { id: "que-es-verifactu", texto: "Qué es VeriFactu (y qué no es)" },
  { id: "fechas", texto: "Fechas en vigor: 6 de octubre de 2028" },
  { id: "modalidades", texto: "Las dos modalidades: VERI*FACTU y NO VERI*FACTU" },
  { id: "app-gratuita-aeat", texto: "La aplicación gratuita de la Agencia Tributaria" },
  { id: "declaracion-responsable", texto: "La declaración responsable: cómo comprobarla" },
  { id: "ticketbai", texto: "TicketBAI si estás en el País Vasco" },
  { id: "que-declaran-los-programas", texto: "Qué declaran los programas que comparamos" },
  { id: "checklist", texto: "Checklist antes de contratar" },
];

export default function GuiaVerifactuParaClinicas() {
  const declaran = herramientas.filter((h) => esSi(h.verifactu));
  const conTicketbai = herramientas.filter((h) => tieneFuncion(h.ticketbai));

  const faq = [
    {
      q: "¿Cuándo es obligatorio VeriFactu para una clínica?",
      a: "Para los usuarios (clínicas y autónomos), antes del 6 de octubre de 2028, según el Real Decreto-ley 43/2026 publicado en el BOE el 25 de noviembre de 2026. Es la misma fecha para sociedades y autónomos y sustituye a las de enero y julio de 2027. Como todo real decreto-ley, está pendiente de convalidación parlamentaria: confirma siempre la fecha vigente en la Agencia Tributaria.",
    },
    {
      q: "¿Tengo que enviar cada factura a Hacienda?",
      a: "No. Enviar los registros a la Agencia Tributaria en el momento de emitir la factura es la modalidad VERI*FACTU y es voluntaria. Lo obligatorio es que el programa genere los registros de facturación con los requisitos técnicos (integridad, huella y encadenamiento), en cualquiera de las dos modalidades.",
    },
    {
      q: "¿Cómo sé si un programa cumple de verdad?",
      a: "No existe software «homologado» por la Agencia Tributaria. Lo que acredita el cumplimiento es la declaración responsable del fabricante, que debe estar accesible en el propio programa y en su web. Si un fabricante dice «cumple VeriFactu» pero no encuentras su declaración responsable, pídesela por escrito antes de contratar.",
    },
    {
      q: "¿Puedo cumplir con la aplicación gratuita de la Agencia Tributaria?",
      a: "La Agencia Tributaria ofrece desde octubre de 2025 una aplicación gratuita de facturación en su sede electrónica, pensada según la propia Agencia para autónomos, profesionales y empresas con un volumen reducido de facturas: genera las facturas y envía los registros directamente (modalidad VERI*FACTU). Es facturación básica, no un programa de gestión de clínica: no lleva tu agenda ni tu historia clínica. Si emites pocas facturas y no necesitas gestión, puede bastar; si facturas desde tu programa de clínica, ese programa es el que debe cumplir.",
    },
    {
      q: "¿Y si mi clínica está en el País Vasco?",
      a: "En Álava, Gipuzkoa y Bizkaia manda TicketBAI, que ya es obligatorio y no se ve afectado por el aplazamiento de VeriFactu. Tu programa debe cumplir TicketBAI allí; algunos programas declaran ambas cosas en su web oficial.",
    },
    {
      q: "¿Qué pasa si uso un programa no adaptado cuando llegue la obligación?",
      a: "La Ley General Tributaria (artículo 201 bis) prevé sanciones de hasta 50.000 euros por ejercicio por usar sistemas de facturación no adaptados o alterados. La obligación de los fabricantes de ofrecer software adaptado ya está en vigor desde 2025, así que un programa serio debería poder acreditarlo hoy.",
    },
  ];

  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <JsonLd datos={jsonLdFaq(faq)} />
      <JsonLd
        datos={jsonLdArticulo(
          "VeriFactu para clínicas: fechas, declaración responsable y qué exigir a tu software",
          "/guias/verifactu-para-clinicas",
          "2026-12-12"
        )}
      />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">
        VeriFactu para clínicas: fechas, declaración responsable y qué exigir a tu software
      </h1>
      <p className="mt-2 text-xs font-medium uppercase tracking-wide text-neutral-500">
        Guía independiente · Datos de programas verificados el {FECHA_VERIFICACION_TEXTO}
      </p>
      <div className="mt-4 space-y-4 leading-relaxed text-neutral-700">
        <p>
          VeriFactu es el nombre con el que se conoce el reglamento que fija cómo deben funcionar los
          programas con los que se emiten facturas en España (Real Decreto 1007/2023). Si tu clínica factura
          con un programa de gestión, ese programa tendrá que adaptarse. Esta guía resume qué es, cuándo
          obliga y cómo comprobar que un fabricante cumple de verdad, con los datos de los{" "}
          {herramientas.length} programas que comparamos.
        </p>

        <nav aria-label="Índice de la guía" className="rounded-tarjeta bg-fondo-suave px-5 py-4">
          <p className="font-display text-sm font-bold uppercase tracking-wide text-primary-text">En esta guía</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-neutral-700">
            {SECCIONES.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-primary hover:underline">{s.texto}</a>
              </li>
            ))}
          </ol>
        </nav>

        <h2 id="que-es-verifactu" className="scroll-mt-28 pt-2 text-xl font-bold text-primary">Qué es VeriFactu (y qué no es)</h2>
        <p>
          Cada vez que el programa expide una factura tiene que generar, en ese momento, un{" "}
          <strong>registro de facturación</strong>: un resumen de la factura con una huella digital de sus
          datos y una referencia al registro anterior, de forma que no se pueda alterar sin dejar rastro.
          VeriFactu regula el programa con el que emites facturas, no tu contabilidad ni tus impuestos en
          sí. Y no es la factura electrónica entre empresas, que es otra obligación distinta (aunque el
          Gobierno ha alineado sus fechas, como verás abajo).
        </p>

        <h2 id="fechas" className="scroll-mt-28 pt-2 text-xl font-bold text-primary">Fechas en vigor: 6 de octubre de 2028</h2>
        <p>
          El <strong>Real Decreto-ley 43/2026</strong>, publicado en el BOE el 25 de noviembre de 2026 y en
          vigor desde el 26, aplaza la obligación para los usuarios, que deberán cumplir antes del{" "}
          <strong>6 de octubre de 2028</strong>, la misma fecha para sociedades y autónomos. Las fechas
          anteriores (1 de enero de 2027 para sociedades y 1 de julio de 2027 para el resto) quedaron sin
          efecto. Es el tercer aplazamiento desde 2023 y, como todo real decreto-ley, está pendiente de
          convalidación parlamentaria.
        </p>
        <p>
          Dos matices importantes. Primero: la obligación de los <em>fabricantes</em> de ofrecer software
          adaptado ya está en vigor desde el 29 de julio de 2025; lo que se aplaza es la del usuario.
          Segundo: la nueva fecha coincide con la factura electrónica obligatoria entre empresas para pymes
          y autónomos (las grandes empresas, más de 8 millones de operaciones, van en octubre de 2027).
          Como las fechas han cambiado tres veces, confirma siempre la vigente en la sede de la Agencia
          Tributaria antes de comprar un programa solo por este motivo.
        </p>

        <h2 id="modalidades" className="scroll-mt-28 pt-2 text-xl font-bold text-primary">Las dos modalidades: VERI*FACTU y NO VERI*FACTU</h2>
        <p>
          El reglamento contempla dos formas de trabajar, y la elige quien factura. En la modalidad{" "}
          <strong>VERI*FACTU</strong>, el programa envía cada registro a la Agencia Tributaria en el momento
          de emitir la factura; es voluntaria y reduce los requisitos técnicos del programa. En la
          modalidad <strong>NO VERI*FACTU</strong>, los registros se quedan en tu sistema, que debe cumplir
          medidas adicionales de seguridad, integridad y conservación. Lo obligatorio en ambos casos es que
          el programa cumpla los requisitos: enviar no es obligatorio, cumplir sí.
        </p>

        <h2 id="app-gratuita-aeat" className="scroll-mt-28 pt-2 text-xl font-bold text-primary">La aplicación gratuita de la Agencia Tributaria</h2>
        <p>
          La Agencia Tributaria puso en marcha en octubre de 2025 una{" "}
          <a
            href="https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2025/octubre/13/aplicacion-gratuita-facturacion-verifactu.html"
            target="_blank"
            rel="noopener"
            className="font-medium text-primary underline"
          >
            aplicación gratuita de facturación
          </a>{" "}
          en su sede electrónica. Según la propia Agencia, es un formulario para autónomos, profesionales
          y empresas <strong>con un volumen reducido de facturas</strong>: genera las facturas de forma
          electrónica y envía los registros de facturación directamente a la Agencia Tributaria, en
          modalidad VERI*FACTU.
        </p>
        <p>
          Sus límites son los de su diseño: es facturación básica, no un programa de gestión de clínica.
          No lleva agenda, historia clínica, bonos ni recordatorios, y está pensada para pocas facturas,
          no para facturar cada sesión desde recepción. Si emites muy pocas facturas y no necesitas
          gestión, puede ser tu vía de cumplimiento sin pagar software. Si facturas desde tu programa de
          clínica, es ese programa el que debe cumplir, y la aplicación gratuita no lo sustituye.
        </p>

        <h2 id="declaracion-responsable" className="scroll-mt-28 pt-2 text-xl font-bold text-primary">La declaración responsable: cómo comprobarla</h2>
        <p>
          No existe software «homologado» ni «certificado» por la Agencia Tributaria. Lo que acredita el
          cumplimiento es la <strong>declaración responsable del fabricante</strong>: un documento firmado
          por el productor del software que debe estar accesible en el propio programa y en su página web.
          En la práctica, muchos fabricantes dicen «preparado para VeriFactu» o «cumplimiento garantizado»
          sin enlazar esa declaración. Nuestro consejo: antes de contratar, pide la declaración responsable
          y comprueba que está publicada. En nuestras fichas recogemos literalmente lo que cada fabricante
          declara en su web oficial, con fecha de verificación.
        </p>

        <h2 id="ticketbai" className="scroll-mt-28 pt-2 text-xl font-bold text-primary">TicketBAI si estás en el País Vasco</h2>
        <p>
          TicketBAI es el sistema de las haciendas forales de Álava, Gipuzkoa y Bizkaia y{" "}
          <strong>ya es obligatorio</strong> allí: el aplazamiento de VeriFactu no le afecta. Si tu clínica
          está en el País Vasco, tu programa debe cumplir TicketBAI hoy, no en 2028. De los programas que
          comparamos, {conTicketbai.length} declaran TicketBAI en su web oficial
          {conTicketbai.length > 0 && (
            <>
              {" "}(
              {conTicketbai.map((h, i) => (
                <span key={h.slug}>
                  {i > 0 && ", "}
                  <Link href={`/herramienta/${h.slug}`} className="font-medium text-primary underline">{h.herramienta}</Link>
                </span>
              ))}
              )
            </>
          )}
          .
        </p>

        <h2 id="que-declaran-los-programas" className="scroll-mt-28 pt-2 text-xl font-bold text-primary">Qué declaran los programas que comparamos</h2>
        <p>
          Según sus webs oficiales verificadas el {FECHA_VERIFICACION_TEXTO}, {declaran.length} de los{" "}
          {herramientas.length} programas comparados declaran compatibilidad con VeriFactu. Puedes ver la
          lista completa, con el texto exacto de cada ficha, en nuestra página de{" "}
          <Link href="/verifactu-clinicas" className="font-medium text-primary underline">
            software con VeriFactu para clínicas
          </Link>
          . Ojo con los matices: algunos lo incluyen en todos los planes, otros lo reservan al plan
          superior y otros lo venden como módulo aparte. La ficha de cada programa recoge lo que declara
          su web, y desde el 14 de diciembre de 2026 también si su declaración responsable está publicada
          en ella: la publican 7 de los 22 programas que declaran compatibilidad. En los demás, pídela
          por escrito antes de contratar.
        </p>

        <h2 id="checklist" className="scroll-mt-28 pt-2 text-xl font-bold text-primary">Checklist antes de contratar</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Pide la <strong>declaración responsable</strong> del fabricante y comprueba que está publicada en su web.</li>
          <li>Pregunta si VeriFactu está <strong>incluido en tu plan</strong> o es un módulo/plan superior de pago.</li>
          <li>Si estás en el País Vasco, exige <strong>TicketBAI</strong> operativo hoy, no «en camino».</li>
          <li>Confirma qué <strong>modalidad</strong> usarás (envío a la Agencia Tributaria o no) y si puedes cambiarla.</li>
          <li>Guarda la <strong>fecha y la fuente</strong> de lo que te prometan: las fechas ya han cambiado tres veces.</li>
          <li>Si emites muy pocas facturas, valora la <strong>aplicación gratuita de la Agencia Tributaria</strong> antes de pagar un programa solo por VeriFactu.</li>
        </ul>
        <p>
          Y si quieres ver el coste completo antes de decidir, pasa tus finalistas por la{" "}
          <Link href="/calculadora-precio" className="font-medium text-primary underline">
            calculadora de coste real
          </Link>
          . Para elegir programa por especialidad, empieza por la comparativa de{" "}
          <Link href="/software-fisioterapia" className="font-medium text-primary underline">
            fisioterapia
          </Link>{" "}
          o la de{" "}
          <Link href="/software-clinicas" className="font-medium text-primary underline">
            clínicas multi-especialidad
          </Link>
          .
        </p>

        <h2 className="pt-2 text-xl font-bold text-primary">Preguntas frecuentes</h2>
        <div className="space-y-2">
          {faq.map((f) => (
            <details key={f.q} className="rounded-bloque border border-borde bg-white px-5 py-4 shadow-sm">
              <summary className="-my-2.5 cursor-pointer py-2.5 font-display font-bold text-neutral-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{f.a}</p>
            </details>
          ))}
        </div>

        <p className="text-xs leading-relaxed text-neutral-500">
          Fuentes: Real Decreto-ley 43/2026 (BOE del 25 de noviembre de 2026, pendiente de convalidación parlamentaria), Real Decreto 1007/2023,
          Orden HAC/1028/2026 y Agencia Tributaria. Información orientativa, no asesoramiento fiscal:
          confirma tu caso con tu asesor. {AVISO_PRECIOS}
        </p>
      </div>
    </article>
  );
}
