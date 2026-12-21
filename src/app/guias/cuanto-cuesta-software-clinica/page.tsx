import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Migas from "@/components/Migas";
import { AVISO_PRECIOS, compararPrecioEntrada, FECHA_VERIFICACION_TEXTO, costeEquipo, esSi, herramientas, porSlug, precioFmt } from "@/lib/herramientas";
import { jsonLdArticulo, jsonLdBreadcrumb, jsonLdFaq } from "@/lib/seo";

export const metadata: Metadata = {
  title: "¿Cuánto cuesta un software para una clínica en España? Precios reales 2026",
  description:
    "Precios reales de software de gestión para clínicas en España, verificados en la web oficial de cada fabricante: rangos por especialidad, coste con 1, 3 y 5 profesionales y cómo ahorrar.",
  alternates: { canonical: "/guias/cuanto-cuesta-software-clinica" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Guías", ruta: "/guias/cuanto-cuesta-software-clinica" },
  { nombre: "Cuánto cuesta un software para una clínica", ruta: "/guias/cuanto-cuesta-software-clinica" },
];

export default function GuiaCuantoCuestaSoftwareClinica() {
  // Orden comparado sin IVA; las cifras mostradas son las oficiales.
  const conPrecio = herramientas.filter((h) => h.precio_desde !== null).sort(compararPrecioEntrada);
  const sinPrecio = herramientas.filter((h) => h.precio_desde === null);
  const precioMin = conPrecio.length ? (conPrecio[0].precio_desde as number) : null;
  const precioMax = conPrecio.length ? (conPrecio[conPrecio.length - 1].precio_desde as number) : null;
  const masBarata = conPrecio[0];
  const masCara = conPrecio[conPrecio.length - 1];

  // Rangos de precio de entrada por sector principal (solo precios
  // publicados): extremos elegidos comparando sin IVA, cifra oficial.
  const sectores = [...new Set(conPrecio.map((h) => h.sector_principal))].map((sector) => {
    const lista = conPrecio.filter((h) => h.sector_principal === sector).sort(compararPrecioEntrada);
    return {
      sector,
      n: lista.length,
      min: lista[0].precio_desde as number,
      max: lista[lista.length - 1].precio_desde as number,
    };
  });

  // Ejemplos reales de coste por tamaño de equipo según modelo de cobro.
  const ejProfesional = porSlug("qclinicas-cloud");
  const ejPlan = porSlug("tufisio");
  const ejClinica = porSlug("tactivo");
  const ejemplos = [ejProfesional, ejPlan, ejClinica].filter(
    (h): h is NonNullable<typeof h> => Boolean(h)
  );

  const conPlanGratis = herramientas.filter((h) => esSi(h.plan_gratis));
  // Pago anual según el dato estructurado, no según que el texto libre
  // mencione «anual» (varios lo mencionan como opción con descuento,
  // pero su precio de entrada verificado es de pago mensual).
  const conPagoAnual = herramientas.filter((h) => h.planes_coste?.pago === "anual");

  const faq = [
    {
      q: "¿Cuánto cuesta al mes un software de gestión para una clínica pequeña?",
      a: `Entre los ${conPrecio.length} programas con precio público verificado el ${FECHA_VERIFICACION_TEXTO}, el precio de entrada va de ${precioFmt(precioMin)} (${masBarata?.herramienta}) a ${precioFmt(precioMax)} (${masCara?.herramienta}). Para una clínica de un solo profesional, la estimación mensual coincide con el precio de entrada en la mayoría de modelos; con equipos de 3 o 5 profesionales, el coste depende del tramo de plan que cubra a tu equipo o del suplemento por profesional adicional que publique cada fabricante.`,
    },
    {
      q: "¿Por qué el precio de entrada no es lo que voy a pagar?",
      a: "Porque el modelo de cobro manda: por profesional, por plan, por clínica o por usuario con agenda. A eso se suman planes superiores para desbloquear funciones, extras como WhatsApp o SMS por mensaje, módulos de IA y el IVA (la mayoría de precios publicados son sin IVA). Pide siempre el coste total con tu equipo y tu volumen de mensajes.",
    },
    {
      q: "¿Hay software de clínica gratuito?",
      a: `Sí, aunque es la excepción: ${conPlanGratis.map((h) => h.herramienta).join(" y ")} declaran plan gratuito según su web oficial verificada el ${FECHA_VERIFICACION_TEXTO}. Las pruebas gratuitas declaradas duran entre 7 y 30 días según el fabricante, y algunos solo ofrecen demo o no publican la duración. Los planes gratuitos suelen tener límites (por ejemplo, número de reservas al mes), así que comprueba si encajan con tu volumen.`,
    },
    {
      q: "¿Merece la pena pagar el plan anual?",
      a: `En ${conPagoAnual.length} fabricantes el precio de entrada verificado corresponde a pago anual (equivalente mensual) y sale más barato que mes a mes: ${conPagoAnual.map((h) => `${h.herramienta} (${precioFmt(h.precio_desde)})`).join(", ")}. Otros ofrecen descuento por pago anual, pero su precio de entrada verificado es mensual. El ahorro compensa si ya has probado el programa y estás seguro; si aún dudas, empieza mes a mes.`,
    },
    {
      q: "¿Qué pasa si un fabricante no publica su precio?",
      a: `En nuestro comparador, ${sinPrecio.length} de ${herramientas.length} programas no publican precio en su web oficial (${sinPrecio.map((h) => h.herramienta).join(", ")}). En esos casos hay que pedir presupuesto: solicita el coste con tu número de profesionales, los extras incluidos y el precio de renovación, todo por escrito, antes de comparar.`,
    },
  ];

  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <JsonLd datos={jsonLdFaq(faq)} />
      <JsonLd datos={jsonLdArticulo("¿Cuánto cuesta un software para una clínica en España? Precios reales 2026", "/guias/cuanto-cuesta-software-clinica", "2026-12-12")} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">
        ¿Cuánto cuesta un software para una clínica en España?
      </h1>
      <p className="mt-2 text-xs font-medium uppercase tracking-wide text-neutral-500">
        Precios verificados en webs oficiales el {FECHA_VERIFICACION_TEXTO} · {herramientas.length} programas
        analizados
      </p>
      <figure className="mt-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/fotos/clinica-moderna.jpg" alt="Recepción y consulta de una clínica moderna" className="w-full rounded-tarjeta object-cover" loading="lazy" />
        <figcaption className="mt-2 text-xs text-neutral-500">El coste del software depende del tamaño de tu equipo, no solo del precio de entrada. Foto: StockSnap (CC0).</figcaption>
      </figure>
      <div className="mt-4 space-y-4 leading-relaxed text-neutral-700">
        <p>
          La respuesta corta: entre los {conPrecio.length} programas con precio público verificado en la
          web oficial de cada fabricante, el precio de entrada va de{" "}
          <strong>{precioFmt(precioMin)}</strong> ({masBarata?.herramienta}) a{" "}
          <strong>{precioFmt(precioMax)}</strong> ({masCara?.herramienta}). La respuesta útil es otra:
          lo que pagarás depende del modelo de cobro y del tamaño de tu equipo. Esta guía lo desglosa con
          los datos reales de nuestro comparador.
        </p>

                <nav aria-label="Índice de la guía" className="rounded-tarjeta bg-fondo-suave px-5 py-4">
          <p className="font-display text-sm font-bold uppercase tracking-wide text-primary-text">En esta guía</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-neutral-700">
            <li><a href="#rangos-de-precio-de-entrada-por-especialidad" className="hover:text-primary hover:underline">Rangos de precio de entrada por especialidad</a></li>
            <li><a href="#el-coste-real-segun-tu-equipo-1-3-o-5-profesionales" className="hover:text-primary hover:underline">El coste real según tu equipo: 1, 3 o 5 profesionales</a></li>
            <li><a href="#que-encarece-la-factura" className="hover:text-primary hover:underline">Qué encarece la factura</a></li>
            <li><a href="#todos-los-precios-publicados-ordenados" className="hover:text-primary hover:underline">Todos los precios publicados, ordenados</a></li>
            <li><a href="#como-ahorrar-sin-perder-lo-importante" className="hover:text-primary hover:underline">Cómo ahorrar sin perder lo importante</a></li>
            <li><a href="#preguntas-frecuentes" className="hover:text-primary hover:underline">Preguntas frecuentes</a></li>
          </ol>
        </nav>

        <h2 id="rangos-de-precio-de-entrada-por-especialidad" className="pt-2 text-xl font-bold text-primary">Rangos de precio de entrada por especialidad</h2>
        <p>
          Estos son los rangos de precio de entrada publicado según el sector principal de cada programa.
          Ten en cuenta que el número de programas por sector es pequeño y que el precio de entrada no
          incluye extras ni IVA salvo indicación en la ficha:
        </p>
        <div className="overflow-x-auto rounded-control border border-borde bg-white shadow-sm">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead className="bg-fondo-suave text-neutral-600">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Sector</th>
                <th scope="col" className="px-4 py-3 font-medium">Programas con precio</th>
                <th scope="col" className="px-4 py-3 font-medium">Precio de entrada</th>
              </tr>
            </thead>
            <tbody>
              {sectores.map((s) => (
                <tr key={s.sector} className="border-t border-neutral-100">
                  <td className="px-4 py-3 font-semibold text-neutral-900">{s.sector}</td>
                  <td className="px-4 py-3 text-neutral-600">{s.n}</td>
                  <td className="px-4 py-3 font-medium text-primary">
                    {s.min === s.max ? precioFmt(s.min) : `${precioFmt(s.min)} – ${precioFmt(s.max)}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="el-coste-real-segun-tu-equipo-1-3-o-5-profesionales" className="pt-2 text-xl font-bold text-primary">El coste real según tu equipo: 1, 3 o 5 profesionales</h2>
        <p>
          Aquí está la diferencia que importa. Tres ejemplos reales, uno por modelo de cobro, con la
          estimación de coste mensual según el tamaño del equipo:
        </p>
        <div className="overflow-x-auto rounded-control border border-borde bg-white shadow-sm">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-fondo-suave text-neutral-600">
              <tr>
                <th scope="col" className="sticky left-0 bg-fondo-suave px-4 py-3 font-medium">Programa</th>
                <th scope="col" className="px-4 py-3 font-medium">Modelo de cobro</th>
                <th scope="col" className="px-4 py-3 font-medium">1 profesional</th>
                <th scope="col" className="px-4 py-3 font-medium">3 profesionales</th>
                <th scope="col" className="px-4 py-3 font-medium">5 profesionales</th>
              </tr>
            </thead>
            <tbody>
              {ejemplos.map((h) => (
                <tr key={h.slug} className="border-t border-neutral-100">
                  <td className="sticky left-0 bg-white px-4 py-3 font-semibold text-neutral-900">
                    <Link href={`/herramienta/${h.slug}`} className="hover:underline">{h.herramienta}</Link>
                  </td>
                  <td className="px-4 py-3 text-neutral-600">{h.modelo_cobro}</td>
                  <td className="px-4 py-3 font-medium text-primary">{precioFmt(costeEquipo(h, 1))}</td>
                  <td className="px-4 py-3 font-medium text-primary">{precioFmt(costeEquipo(h, 3))}</td>
                  <td className="px-4 py-3 font-medium text-primary">{precioFmt(costeEquipo(h, 5))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          La lectura es sencilla: en solitario manda el precio de entrada; en equipo manda el modelo de
          cobro. Estima tu caso con cualquier programa en la{" "}
          <Link href="/calculadora-precio" className="font-medium text-primary hover:underline">
            calculadora de coste real
          </Link>
          .
        </p>

        <h2 id="que-encarece-la-factura" className="pt-2 text-xl font-bold text-primary">Qué encarece la factura</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>El modelo por profesional o por usuario con agenda.</strong> Cada contratación suma.
            Calcula el coste con el equipo que tendrás dentro de un año, no solo con el de hoy.
          </li>
          <li>
            <strong>Los mensajes.</strong> WhatsApp y SMS pueden ir incluidos, como add-on o por
            paquetes de mensajes. En algunos programas de nuestros datos el WhatsApp se cobra por
            mensajes o a tarifa de Meta más IVA: pregunta el coste por envío y multiplica por tus citas
            mensuales.
          </li>
          <li>
            <strong>Los planes superiores.</strong> Funciones como multicentro, bonos avanzados o
            WhatsApp automático a veces solo están en planes altos. El precio de entrada puede no ser el
            plan que necesitas.
          </li>
          <li>
            <strong>Los módulos de IA.</strong> Transcripción de notas, resúmenes o asistentes suelen ser
            extras de pago sobre la suscripción base.
          </li>
          <li>
            <strong>El IVA.</strong> La mayoría de precios publicados son sin IVA (en España, un 21 %
            adicional en la factura). Algunos fabricantes publican con impuestos incluidos: lo indicamos
            en cada ficha.
          </li>
        </ul>

        <h2 id="todos-los-precios-publicados-ordenados" className="pt-2 text-xl font-bold text-primary">Todos los precios publicados, ordenados</h2>
        <p>
          Resumen de los {conPrecio.length} programas con precio público verificado, de menor a mayor
          precio de entrada comparado sin IVA (la cifra es la oficial de cada fabricante), con la
          estimación para un equipo de 3 profesionales:
        </p>
        <div className="overflow-x-auto rounded-control border border-borde bg-white shadow-sm">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-fondo-suave text-neutral-600">
              <tr>
                <th scope="col" className="sticky left-0 bg-fondo-suave px-4 py-3 font-medium">Programa</th>
                <th scope="col" className="px-4 py-3 font-medium">Sector</th>
                <th scope="col" className="px-4 py-3 font-medium">Desde</th>
                <th scope="col" className="px-4 py-3 font-medium">Modelo</th>
                <th scope="col" className="px-4 py-3 font-medium">Est. 3 profesionales</th>
              </tr>
            </thead>
            <tbody>
              {conPrecio.map((h) => (
                <tr key={h.slug} className="border-t border-neutral-100">
                  <td className="sticky left-0 bg-white px-4 py-3 font-semibold text-neutral-900">
                    <Link href={`/herramienta/${h.slug}`} className="hover:underline">{h.herramienta}</Link>
                  </td>
                  <td className="px-4 py-3 text-neutral-600">{h.sector_principal}</td>
                  <td className="px-4 py-3 font-medium text-primary">{precioFmt(h.precio_desde)}</td>
                  <td className="px-4 py-3 text-neutral-600">{h.modelo_cobro}</td>
                  <td className="px-4 py-3 font-medium text-primary">{precioFmt(costeEquipo(h, 3))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-neutral-500">
          Estimación orientativa según el modelo de cobro declarado por cada fabricante. Los{" "}
          {sinPrecio.length} programas sin precio público (
          {sinPrecio.map((h) => h.herramienta).join(", ")}) no aparecen en la tabla: en esos casos hay que
          pedir presupuesto.
        </p>

        <h2 id="como-ahorrar-sin-perder-lo-importante" className="pt-2 text-xl font-bold text-primary">Cómo ahorrar sin perder lo importante</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Empieza por el plan gratuito si encaja.</strong>{" "}
            {conPlanGratis.map((h) => h.herramienta).join(" y ")} declaran plan gratuito según su web
            oficial. Revisa los límites (reservas al mes, funciones) antes de decidir.
          </li>
          <li>
            <strong>Valora el pago anual tras la prueba.</strong> Varios fabricantes publican precios
            anuales más baratos que el pago mes a mes
            {conPagoAnual.length > 0 && (
              <>
                {" "}(precio de entrada en pago anual en nuestros datos:{" "}
                {conPagoAnual.map((h) => h.herramienta).join(", ")})
              </>
            )}
            . Primero prueba, después compromete el año.
          </li>
          <li>
            <strong>Elige el modelo según tu crecimiento.</strong> Si vas a contratar, un precio por
            clínica o por plan fijo puede salir más barato que uno por profesional aunque la entrada sea
            mayor.
          </li>
          <li>
            <strong>Negocia la migración y la formación.</strong> A veces la implantación se cobra
            aparte; pregunta si la migración de pacientes está incluida.
          </li>
          <li>
            <strong>Compara por especialidad.</strong> Los programas verticales suelen incluir lo que tu
            sector necesita sin pagar módulos ajenos: mira las comparativas de{" "}
            <Link href="/software-fisioterapia" className="font-medium text-primary hover:underline">fisioterapia</Link>,{" "}
            <Link href="/software-clinicas" className="font-medium text-primary hover:underline">clínicas multi-especialidad</Link>,{" "}
            <Link href="/software-psicologia" className="font-medium text-primary hover:underline">psicología</Link>,{" "}
            <Link href="/software-nutricion" className="font-medium text-primary hover:underline">nutrición</Link> y{" "}
            <Link href="/software-podologia" className="font-medium text-primary hover:underline">podología</Link>.
          </li>
        </ul>

        <h2 id="preguntas-frecuentes" className="pt-2 text-xl font-bold text-primary">Preguntas frecuentes</h2>
        <div className="space-y-4">
          {faq.map((f) => (
            <div key={f.q}>
              <h3 className="font-display font-bold text-neutral-900">{f.q}</h3>
              <p className="mt-1 text-sm">{f.a}</p>
            </div>
          ))}
        </div>

        <p className="pt-4 text-xs leading-relaxed text-neutral-500">
          {AVISO_PRECIOS} Datos verificados en la web oficial de cada fabricante el {FECHA_VERIFICACION_TEXTO}.
          Somos un comparador independiente: ningún fabricante paga por su posición en esta guía.
        </p>
      </div>
    </article>
  );
}
