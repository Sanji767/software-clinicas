import type { Metadata } from "next";
import Link from "next/link";
import Migas from "@/components/Migas";
import JsonLd from "@/components/JsonLd";
import { jsonLdBreadcrumb } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacto de ClinicaSoftware.es: estado actual del canal de correo, correcciones gratuitas para fabricantes y formulario de propuesta de web para clínicas.",
  alternates: { canonical: "/contacto" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Contacto", ruta: "/contacto" },
];

// NOTA INTERNA: no publicar ninguna dirección de correo hasta que Mohamed
// confirme que el Email Routing de hola@clinicasoftware.es funciona
// (prueba de recepción incluida). Al activarlo: publicar la dirección aquí,
// definir NEXT_PUBLIC_CONTACTO_EMAIL en Cloudflare (activa el envío del
// formulario de presupuesto) y retirar los avisos de «canal en activación»
// de esta página, /privacidad, /aviso-legal y FormularioPresupuesto.
export default function Contacto() {
  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">Contacto</h1>
      <div className="mt-4 space-y-4 leading-relaxed text-neutral-700">
        <p className="rounded-2xl bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900 ring-1 ring-amber-200">
          <strong>Estado actual, sin letra pequeña:</strong> estamos activando el correo de contacto de
          este dominio y todavía no podemos recibir mensajes. No escribas a ninguna dirección de este
          dominio que no aparezca publicada en esta página: podría rebotar y tu mensaje se perdería.
          En cuanto el canal funcione, la dirección aparecerá aquí. Abajo tienes qué puedes hacer
          mientras tanto según tu caso.
        </p>

        <h2 className="pt-2 text-xl font-bold text-primary">¿Eres una clínica y quieres una web?</h2>
        <p>
          Usa el{" "}
          <Link href="/webs-para-clinicas#presupuesto" className="font-semibold text-primary underline">
            formulario de propuesta cerrada
          </Link>
          : valida tus datos y deja tu solicitud redactada y lista para enviar en cuanto el canal de
          correo esté activo. Los paquetes y precios están publicados en esa misma página, sin IVA y sin
          compromiso.
        </p>

        <h2 className="pt-2 text-xl font-bold text-primary">¿Eres un fabricante? Correcciones e inclusión</h2>
        <p>
          Si tu programa no está en la comparativa o detectas un precio o función desactualizados, la
          inclusión y la corrección son <strong>gratuitas</strong> y no dependen de ningún acuerdo
          comercial. Para que podamos verificarlo en cuanto el correo esté activo, prepara: la página
          afectada, el dato correcto y la URL oficial donde consta (tu web de precios o de producto).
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
          Cuando el correo esté activo será también el canal para ejercer tus derechos RGPD; mientras
          tanto, recuerda que siempre puedes reclamar ante la Agencia Española de Protección de Datos
          (www.aepd.es).
        </p>
      </div>
    </article>
  );
}
