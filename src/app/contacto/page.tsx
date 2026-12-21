import type { Metadata } from "next";
import Link from "next/link";
import Migas from "@/components/Migas";
import JsonLd from "@/components/JsonLd";
import { jsonLdBreadcrumb } from "@/lib/seo";
import { EMAIL_CONTACTO } from "@/lib/contacto";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacto de ClinicaSoftware.es: escríbenos a hola@clinicasoftware.es, correcciones gratuitas para fabricantes y formulario de propuesta de web para clínicas.",
  alternates: { canonical: "/contacto" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Contacto", ruta: "/contacto" },
];

// Correo confirmado funcionando por el titular el 12 dic 2026.
export default function Contacto() {
  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">Contacto</h1>
      <div className="mt-4 space-y-4 leading-relaxed text-neutral-700">
        <p className="rounded-bloque bg-fondo-suave px-4 py-3 leading-relaxed ring-1 ring-borde">
          Escríbenos a{" "}
          <a href={`mailto:${EMAIL_CONTACTO}`} className="font-bold text-primary underline">{EMAIL_CONTACTO}</a>
          . Es el canal para clínicas, fabricantes y derechos sobre tus datos.
        </p>

        <h2 className="pt-2 text-xl font-bold text-primary">¿Eres una clínica y quieres una web?</h2>
        <p>
          Usa el{" "}
          <Link href="/webs-para-clinicas#presupuesto" className="font-semibold text-primary underline">
            formulario de propuesta cerrada
          </Link>
          : al enviar se abrirá tu correo con la solicitud redactada hacia {EMAIL_CONTACTO}. Los
          paquetes y precios están publicados en esa misma página, sin IVA y sin compromiso.
        </p>

        <h2 className="pt-2 text-xl font-bold text-primary">¿Eres un fabricante? Correcciones e inclusión</h2>
        <p>
          Si tu programa no está en la comparativa o detectas un precio o función desactualizados, la
          inclusión y la corrección son <strong>gratuitas</strong> y no dependen de ningún acuerdo
          comercial. Escríbenos a {EMAIL_CONTACTO} con: la página afectada, el dato correcto y la URL
          oficial donde consta (tu web de precios o de producto).
          No aceptamos pago por mejorar posiciones ni por retirar información veraz.
        </p>

        <h2 className="pt-2 text-xl font-bold text-primary">¿Quieres contratar un programa?</h2>
        <p>
          Nosotros no vendemos software ni tramitamos contrataciones: cada ficha enlaza a la web oficial
          del fabricante, que es quien puede darte precio cerrado, prueba y soporte.
        </p>

        <h2 className="pt-2 text-xl font-bold text-primary">Derechos sobre tus datos</h2>
        <p>
          Hoy apenas tratamos datos personales (el detalle está en la{" "}
          <Link href="/privacidad" className="font-medium text-primary underline">política de privacidad</Link>).
          Para ejercer tus derechos RGPD escríbenos a {EMAIL_CONTACTO}; también puedes reclamar ante
          la Agencia Española de Protección de Datos (www.aepd.es).
        </p>
      </div>
    </article>
  );
}
