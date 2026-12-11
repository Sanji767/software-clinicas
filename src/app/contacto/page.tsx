import type { Metadata } from "next";
import Link from "next/link";
import Migas from "@/components/Migas";
import JsonLd from "@/components/JsonLd";
import { jsonLdBreadcrumb } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Contacta con ClinicaSoftware.es: correcciones de datos, programas no incluidos y propuestas de colaboración.",
  alternates: { canonical: "/contacto" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Contacto", ruta: "/contacto" },
];

export default function Contacto() {
  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">Contacto</h1>
      <div className="mt-4 space-y-4 leading-relaxed text-neutral-700">
        <p>
          ¿Has detectado un precio desactualizado, falta tu programa en la comparativa o quieres proponer
          una colaboración? Escríbenos indicando la página afectada y la fuente oficial del dato, y lo
          revisamos.
        </p>
        <p>
          Si eres una clínica y quieres una web o conectar tu cita online, usa el{" "}
          <Link href="/webs-para-clinicas#presupuesto" className="font-semibold text-primary underline">
            formulario de propuesta cerrada
          </Link>
          : te respondemos con paquete, precio y plazo por escrito.
        </p>
        <p>
          El correo general de contacto se está activando en este dominio. No escribas a ninguna
          dirección de un dominio anterior, porque ya no es nuestra.
        </p>
        <p className="text-sm text-neutral-500">
          Respondemos en un plazo orientativo de 3 días laborables. Para consultas sobre contratación de un
          programa concreto, contacta directamente con su fabricante: nosotros no vendemos software.
        </p>
      </div>
    </article>
  );
}
