import type { Metadata } from "next";
import Link from "next/link";
import Migas from "@/components/Migas";
import JsonLd from "@/components/JsonLd";
import InsigniaGenerador, { type ProgramaInsignia } from "@/components/InsigniaGenerador";
import { herramientas } from "@/lib/herramientas";
import { jsonLdBreadcrumb, jsonLdFaq } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Insignia de precio verificado para fabricantes y blogs",
  description:
    "Código gratuito para enlazar tu ficha con la insignia «Precio verificado en ClinicaSoftware.es» o la tarjeta de la calculadora de coste real. Sin scripts, sin cookies y sin seguimiento.",
  alternates: { canonical: "/insignia-precio-verificado" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Insignia de precio verificado", ruta: "/insignia-precio-verificado" },
];

const FAQ = [
  {
    q: "¿La insignia cuesta algo o mejora mi posición en el comparador?",
    a: "No cuesta nada y no cambia ninguna posición. El orden del comparador es el precio de entrada verificado y ningún fabricante paga por salir mejor. La insignia solo enlaza a tu ficha pública, igual para los 28 programas.",
  },
  {
    q: "¿Qué afirma exactamente la insignia?",
    a: "Solo que comprobamos tu precio en tu web oficial en la fecha que muestra y que en tu ficha constan la fuente, la fecha y el historial de cambios. No es una recomendación, una valoración ni una certificación: no recogemos opiniones de usuarios y no puntuamos programas.",
  },
  {
    q: "¿Qué pasa si cambio mi precio?",
    a: "Re-verificamos los precios cada mes en las webs oficiales. Si tu precio cambia, tu ficha se actualiza con la nueva cifra y la nueva fecha de verificación, y el cambio queda en el historial. La fecha de tu insignia pegada no se actualiza sola: vuelve a esta página y copia el código nuevo cuando quieras reflejar la última verificación.",
  },
  {
    q: "¿Y si mi programa no publica precio?",
    a: "Tu insignia lo dice tal cual: «precio no publicado», con la fecha en que revisamos tu ficha. Nunca afirmamos un precio que el fabricante no publica en su web oficial.",
  },
  {
    q: "¿El código carga algo en mi página?",
    a: "No. Es un enlace HTML con estilos en línea: sin JavaScript, sin imágenes externas, sin cookies y sin seguimiento. No ofrecemos iframe porque el sitio envía cabeceras de seguridad que impiden incrustarlo en otras webs, y preferimos no relajarlas.",
  },
];

function fechaCorta(iso: string): string {
  return new Date(`${iso}T00:00:00`)
    .toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" })
    .replace(".", "");
}

export default function InsigniaPrecioVerificado() {
  const programas: ProgramaInsignia[] = [...herramientas]
    .sort((a, b) => a.herramienta.localeCompare(b.herramienta, "es"))
    .map((h) => ({
      slug: h.slug,
      nombre: h.herramienta,
      fechaCorta: fechaCorta(h.fecha_fuente),
      conPrecio: h.precio_desde !== null,
    }));
  const conPrecio = programas.filter((p) => p.conPrecio).length;

  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <JsonLd datos={jsonLdFaq(FAQ)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">
        Insignia de precio verificado
      </h1>
      <p className="mt-4 leading-relaxed text-neutral-700">
        Verificamos el precio de {conPrecio} de los {programas.length} programas del comparador en
        la web oficial de cada fabricante, con fecha e historial de cambios en cada ficha. Si eres
        uno de esos fabricantes —o escribes para clínicas— puedes enlazar ese trabajo con el
        código de esta página. Es gratuito, igual para todos y no compra ninguna posición: cómo
        ordenamos está en{" "}
        <Link href="/metodologia" className="font-semibold text-primary underline">
          nuestra metodología
        </Link>
        .
      </p>

      <div className="mt-6">
        <InsigniaGenerador programas={programas} />
      </div>

      <h2 className="mt-8 text-xl font-bold text-primary">Reglas de uso, en claro</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-neutral-700">
        <li>
          La insignia enlaza siempre a la ficha del programa en ClinicaSoftware.es. No la uses para
          enlazar a otra página ni cambies su texto: la fecha es parte de lo que afirma.
        </li>
        <li>
          No es un sello de calidad ni una recomendación. Si tu web la presenta como «recomendado
          por» o «el mejor según», te pediremos que la retires.
        </li>
        <li>
          Si un dato de tu ficha está mal, dínoslo desde la{" "}
          <Link href="/contacto" className="font-semibold text-primary underline">
            página de contacto
          </Link>{" "}
          con la fuente oficial del dato correcto: corregir hechos es gratis y no requiere ningún
          acuerdo comercial.
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-bold text-primary">Preguntas frecuentes</h2>
      <div className="mt-3 space-y-3">
        {FAQ.map((f) => (
          <section key={f.q} className="rounded-bloque border border-borde bg-white p-5">
            <h3 className="font-display font-bold text-primary">{f.q}</h3>
            <p className="mt-2 leading-relaxed text-neutral-700">{f.a}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
