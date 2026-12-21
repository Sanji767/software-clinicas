import type { Metadata } from "next";
import Link from "next/link";
import Migas from "@/components/Migas";
import Posicionamiento from "@/components/Posicionamiento";
import JsonLd from "@/components/JsonLd";
import webs from "@/data/webs.json";
import { herramientas } from "@/lib/herramientas";
import { jsonLdBreadcrumb } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Cómo comparamos: metodología y fuentes verificadas",
  description:
    "Metodología del comparador independiente: precios verificados en la web oficial de cada fabricante, sin posiciones pagadas y con fecha de verificación en cada ficha.",
  alternates: { canonical: "/metodologia" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Cómo comparamos", ruta: "/metodologia" },
];

const PASOS = [
  {
    titulo: "1. Solo la web oficial del fabricante",
    texto:
      "Cada precio y cada función salen de la página oficial de precios o funcionalidades del fabricante. Nunca de comparadores, reseñas ni cifras de terceros. Si el fabricante no publica un dato, en la ficha pone «No publicado»: no lo estimamos ni lo deducimos.",
  },
  {
    titulo: "2. Fuente y fecha en cada ficha",
    texto:
      "Cada programa lleva la fuente consultada y la fecha de verificación. Los datos se guardan en archivos versionados: cualquier cambio de precio queda registrado con su fecha, y la compilación de la web falla si un dato no tiene fuente o fecha.",
  },
  {
    titulo: "3. Re-verificación mensual y detección de cambios",
    texto:
      "Una vez al mes volvemos a comprobar los precios en las webs oficiales. Además, un script revisa las páginas de precios y nos avisa de posibles cambios; la decisión de actualizar un dato es siempre humana, tras verificar la fuente.",
  },
  {
    titulo: "4. Orden sin posiciones pagadas",
    texto:
      "El orden por defecto es el precio de entrada verificado, y puedes reordenar por lo que te importe: precio, funciones, VeriFactu o plan gratis. Ningún fabricante paga por salir mejor. Si en el futuro hay enlaces de afiliado o inclusiones patrocinadas, irán señalados y nunca cambiarán el orden.",
  },
  {
    titulo: "5. Comparaciones con análisis propio",
    texto:
      "La mayoría de comparaciones enfrentan programas del mismo sector, pero también publicamos comparativas entre sectores distintos cuando la elección real cruza especialidades (por ejemplo, un programa de fisioterapia frente a uno multi-especialidad que declara fisioterapia). Solo se indexan las que tienen análisis editorial propio («cuándo gana cada uno» y veredicto); el resto no se presenta como contenido para buscadores.",
  },
];

export default function Metodologia() {
  const websMap = webs as Record<string, string>;
  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">Cómo comparamos</h1>
      <div className="mt-4">
        <Posicionamiento />
      </div>
      <p className="mt-4 leading-relaxed text-neutral-700">
        No vendemos software. Este es, paso a paso, el proceso con el que verificamos cada dato que ves
        en la web. La declaración responsable de VeriFactu la comprobamos programa a programa en la web
        oficial de cada fabricante (primera revisión completa: 14 de diciembre de 2026): en cada ficha
        consta si está publicada, con enlace y fecha, o si no la localizamos. Lo que no hacemos es
        certificar el cumplimiento: eso lo acredita la declaración del fabricante, no nosotros.
      </p>

      <div className="mt-6 space-y-3">
        {PASOS.map((p) => (
          <section key={p.titulo} className="rounded-bloque border border-borde bg-white p-5">
            <h2 className="font-display text-lg font-bold text-primary">{p.titulo}</h2>
            <p className="mt-2 leading-relaxed text-neutral-700">{p.texto}</p>
          </section>
        ))}
      </div>

      <h2 className="mt-8 text-xl font-bold text-primary">Cómo calculamos el coste real</h2>
      <div className="mt-3 space-y-4 leading-relaxed text-neutral-700">
        <p>
          El precio de entrada no es el coste de tu clínica, y casi nunca es «precio de entrada ×
          profesionales». Para cada programa capturamos de su web oficial la escalera de planes
          publicada —qué plan cubre 1, 3, 5 o 10 profesionales, cuántos incluye el precio base y
          qué suplemento cobra por profesional, agenda o usuario adicional— y estimamos el coste
          con el tramo que necesitarías. Ejemplo: un plan Clínica de 29 €/mes con 2 fisios y
          4 € por fisio extra cuesta 33 € con 3 profesionales, no el triple del precio de entrada;
          un plan de 45 €/mes por clínica con profesionales ilimitados cuesta 45 € tengas el
          equipo que tengas. Si un fabricante no publica precio, o tu equipo supera su tramo
          máximo publicado, mostramos «pedir presupuesto» en vez de inventar una cifra. Puedes
          hacer el cálculo con tu equipo en la{" "}
          <Link href="/calculadora-precio" className="font-semibold text-primary underline">
            calculadora de coste real
          </Link>
          .
        </p>
        <p>
          Es una estimación orientativa verificada el 12 de diciembre de 2026, sin IVA salvo
          indicación: los extras como WhatsApp, IA o módulos (por ejemplo, VeriFactu cuando se
          vende aparte) pueden cambiar el coste final, y lo señalamos en cada ficha. Confirma
          siempre el precio en la web oficial antes de contratar.
        </p>
      </div>

      <h2 className="mt-8 text-xl font-bold text-primary">Correcciones</h2>
      <p className="mt-3 leading-relaxed text-neutral-700">
        Si eres un fabricante —o un usuario— y detectas un dato inexacto, usa la{" "}
        <Link href="/contacto" className="font-semibold text-primary underline">
          página de contacto
        </Link>{" "}
        indicando la página y la fuente oficial del dato correcto. Corregir hechos es gratis y no requiere ningún
        acuerdo comercial; las correcciones se aplican con nueva fecha de verificación. Si eres fabricante y quieres
        enlazar tu ficha desde tu web, tienes la{" "}
        <Link href="/insignia-precio-verificado" className="font-semibold text-primary underline">
          insignia de precio verificado
        </Link>
        : gratuita, igual para todos y sin efecto en el orden del comparador.
      </p>

      <h2 className="mt-8 text-xl font-bold text-primary">Fuentes consultadas</h2>
      <p className="mt-2 text-sm text-neutral-500">
        Web oficial de cada fabricante, con la fecha de la última verificación de precios.
      </p>
      <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-neutral-600">
        {herramientas.map((h) => (
          <li key={h.slug}>
            {websMap[h.slug] ? (
              <a
                href={websMap[h.slug]}
                target="_blank"
                rel="noopener"
                className="font-medium text-primary underline"
              >
                {h.herramienta}
              </a>
            ) : (
              h.herramienta
            )}
            : {h.fuente_secundaria} (verificado el {h.fecha_fuente})
          </li>
        ))}
      </ol>
    </article>
  );
}
