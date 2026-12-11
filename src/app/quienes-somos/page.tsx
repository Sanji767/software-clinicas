import type { Metadata } from "next";
import Link from "next/link";
import Migas from "@/components/Migas";
import JsonLd from "@/components/JsonLd";
import { jsonLdBreadcrumb } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Quiénes somos: un comparador independiente, sin posiciones pagadas",
  description: "Quién está detrás de ClinicaSoftware.es, cómo verificamos precios y funciones en las webs oficiales y por qué ningún fabricante puede pagar por aparecer primero.",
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
          ClinicaSoftware.es es un comparador independiente de software para clínicas y fisioterapia en
          España. Nació de una observación sencilla: cuando buscas "el mejor software de fisioterapia",
          casi todo lo que encuentras lo han publicado los propios fabricantes, poniéndose primeros y con
          precios estimados de la competencia.
        </p>
        <h2 className="pt-2 text-xl font-bold text-primary">Cómo trabajamos</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Cada precio y cada función salen de la <strong>web oficial del fabricante</strong>, con la fecha de verificación en la ficha.</li>
          <li>Si un fabricante no publica su precio, lo decimos. No mostramos estimaciones de terceros como si fueran precios.</li>
          <li>El orden de las comparativas lo decides tú con los filtros y la prioridad que elijas; no hay puntuaciones inventadas.</li>
          <li><strong>Nadie puede pagar por aparecer primero.</strong> Si algún día hay enlaces de afiliado, estarán señalados y no cambiarán el orden.</li>
        </ul>
        <p>
          El detalle completo está en nuestra página de{" "}
          <Link href="/metodologia" className="font-medium text-primary underline">metodología</Link>.
        </p>
        <h2 className="pt-2 text-xl font-bold text-primary">¿Eres un fabricante?</h2>
        <p>
          Si tu programa no está en la comparativa o detectas un dato desactualizado, escríbenos desde la
          página de contacto con la fuente oficial y lo corregimos. La inclusión es gratuita y no depende
          de ningún acuerdo comercial.
        </p>
      </div>
    </article>
  );
}
