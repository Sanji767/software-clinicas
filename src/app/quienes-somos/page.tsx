import type { Metadata } from "next";
import Link from "next/link";
import Migas from "@/components/Migas";
import JsonLd from "@/components/JsonLd";
import { jsonLdBreadcrumb } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Quiénes somos: un comparador independiente, sin posiciones pagadas",
  description:
    "Qué es ClinicaSoftware.es, cómo verificamos precios en las webs oficiales, cómo se gana dinero hoy (nada del comparador) y cómo se ganará mañana con disclosure.",
  alternates: { canonical: "/quienes-somos" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Quiénes somos", ruta: "/quienes-somos" },
];

export default function QuienesSomos() {
  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">Quiénes somos</h1>
      <div className="mt-4 space-y-4 leading-relaxed text-neutral-700">
        <p>
          ClinicaSoftware.es es un proyecto editorial independiente de comparación de software para
          clínicas y fisioterapia en España. Nació de una observación sencilla: cuando buscas «el mejor
          software de fisioterapia», casi todo lo que encuentras lo han publicado los propios
          fabricantes, poniéndose primeros y con precios estimados de la competencia.
        </p>

        <h2 className="pt-2 text-xl font-bold text-primary">Cómo comparamos</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Cada precio y cada función salen de la <strong>web oficial del fabricante</strong>, con la fecha de verificación en la ficha.</li>
          <li>Si un fabricante no publica su precio, lo decimos. No mostramos estimaciones de terceros como si fueran precios.</li>
          <li>El orden de las comparativas lo decides tú con los filtros y la prioridad que elijas; no hay puntuaciones inventadas.</li>
          <li>Las comparativas X vs Y sin análisis editorial propio no se indexan: preferimos pocas páginas con criterio que cientos de páginas automáticas.</li>
        </ul>
        <p>
          El detalle completo está en nuestra página de{" "}
          <Link href="/metodologia" className="font-medium text-primary underline">metodología</Link>.
        </p>

        <h2 className="pt-2 text-xl font-bold text-primary">Cómo ganamos dinero hoy</h2>
        <p>
          Del comparador, hoy, <strong>nada</strong>: no hay enlaces de afiliado, ni publicidad, ni
          posiciones patrocinadas, y ningún fabricante nos paga por aparecer o por aparecer primero. La
          única actividad comercial del sitio es el servicio de{" "}
          <Link href="/webs-para-clinicas" className="font-medium text-primary underline">webs para clínicas</Link>,
          con paquetes y precios publicados (desde 490 € sin IVA) y presupuesto cerrado antes de
          empezar. Ese servicio es independiente de las comparativas: no altera el orden ni el contenido
          de ninguna ficha.
        </p>

        <h2 className="pt-2 text-xl font-bold text-primary">Cómo lo ganaremos mañana</h2>
        <p>
          Si el comparador crece, las vías previstas son acuerdos de afiliación o de captación con
          fabricantes y, en su caso, publicidad claramente identificada. Cuando eso ocurra, cada enlace
          o contenido comercial estará <strong>señalado como tal junto al enlace</strong>, y la regla no
          cambiará: <strong>nadie puede pagar por aparecer primero</strong> ni por mejorar su posición,
          su precio mostrado o su análisis. La publicidad disfrazada de comparativa la rechazaremos
          siempre, también cuando todavía no ingresemos nada.
        </p>

        <h2 className="pt-2 text-xl font-bold text-primary">¿Eres un fabricante?</h2>
        <p>
          Si tu programa no está en la comparativa o detectas un dato desactualizado, la inclusión y la
          corrección son <strong>gratuitas</strong> y no dependen de ningún acuerdo comercial. Solo
          pedimos la fuente oficial del dato. El procedimiento y el estado actual de nuestro canal de
          correo están en la página de{" "}
          <Link href="/contacto" className="font-medium text-primary underline">contacto</Link>.
        </p>
      </div>
    </article>
  );
}
