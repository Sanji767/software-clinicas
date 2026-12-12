import type { Metadata } from "next";
import Link from "next/link";
import Migas from "@/components/Migas";
import JsonLd from "@/components/JsonLd";
import { jsonLdBreadcrumb } from "@/lib/seo";
import { EMAIL_CONTACTO } from "@/lib/contacto";

export const metadata: Metadata = {
  title: "Aviso legal",
  description: "Aviso legal de ClinicaSoftware.es, comparador independiente de software para clínicas y fisioterapia en España.",
  alternates: { canonical: "/aviso-legal" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Aviso legal", ruta: "/aviso-legal" },
];

// NOTA INTERNA (LSSI art. 10, no publicar datos inventados): falta la
// identificación completa del titular (nombre/razón social, NIF, domicilio,
// correo, datos registrales si aplica). Decisión pendiente de Mohamed;
// borrador listo para rellenar en docs/BORRADOR-IDENTIFICACION-LSSI.md.
// Al completarlo, sustituir el párrafo «Titular del sitio», añadir el
// correo también en /contacto y /privacidad, y actualizar la fecha.
export default function AvisoLegal() {
  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">Aviso legal</h1>
      <div className="mt-4 space-y-4 leading-relaxed text-neutral-700">
        <p className="text-sm text-neutral-500">Última actualización: 12 de diciembre de 2026.</p>
        <h2 className="pt-2 text-xl font-bold text-primary">Titular del sitio</h2>
        <p>
          Este sitio web es un proyecto editorial independiente de comparación de software para clínicas y
          fisioterapia en España. La identificación completa del titular se publicará en esta página en
          cuanto esté cerrada. Puedes contactar con el titular en{" "}
          <a href={`mailto:${EMAIL_CONTACTO}`} className="font-medium text-primary underline">{EMAIL_CONTACTO}</a>{" "}
          o desde la página de{" "}
          <Link href="/contacto" className="font-medium text-primary underline">contacto</Link>.
        </p>
        <h2 className="pt-2 text-xl font-bold text-primary">Objeto y carácter independiente</h2>
        <p>
          El sitio ofrece información comparativa sobre programas de gestión para clínicas, elaborada a
          partir de las webs oficiales de cada fabricante, con fecha de verificación en cada ficha. No
          vendemos software, no somos distribuidores de ningún fabricante y no aceptamos pago por mejorar
          posiciones en las comparativas. Hoy el comparador no genera ingresos: ni afiliación, ni
          publicidad, ni posiciones patrocinadas. Si en el futuro se incluyen enlaces de afiliado o
          contenidos patrocinados, estarán señalados como tales junto al enlace y no cambiarán el orden
          de las comparativas.
        </p>
        <h2 className="pt-2 text-xl font-bold text-primary">Servicios de webs para clínicas</h2>
        <p>
          Además del comparador, ofrecemos un servicio de creación de webs para clínicas con paquetes y
          precios publicados en{" "}
          <Link href="/webs-para-clinicas" className="font-medium text-primary underline">/webs-para-clinicas</Link>{" "}
          (precios sin IVA; el presupuesto cerrado se acuerda por escrito antes de empezar). Ese servicio
          es independiente de las comparativas: contratarlo o no no afecta a la posición de ningún
          programa, y ningún fabricante paga por aparecer en el comparador.
        </p>
        <h2 className="pt-2 text-xl font-bold text-primary">Correcciones</h2>
        <p>
          Si eres un fabricante y detectas un dato desactualizado o tu programa no está incluido, la
          corrección y la inclusión son gratuitas y no dependen de ningún acuerdo comercial. Solo pedimos
          la fuente oficial del dato. El procedimiento está en la página de{" "}
          <Link href="/contacto" className="font-medium text-primary underline">contacto</Link>.
        </p>
        <h2 className="pt-2 text-xl font-bold text-primary">Exactitud de la información</h2>
        <p>
          Los precios y funciones se verifican en la web oficial de cada fabricante en la fecha indicada en
          cada ficha, pero pueden cambiar sin aviso. La información es orientativa y no constituye
          asesoramiento profesional, fiscal ni jurídico. Antes de contratar cualquier programa, confirma
          precio, condiciones y cumplimiento normativo (por ejemplo, VeriFactu o TicketBAI) directamente
          con el fabricante.
        </p>
        <h2 className="pt-2 text-xl font-bold text-primary">Propiedad intelectual</h2>
        <p>
          Los nombres comerciales, marcas y logotipos mencionados pertenecen a sus respectivos titulares y
          se utilizan con fines identificativos y de comparación editorial. Los textos y la estructura de
          este sitio son de su titular.
        </p>
        <h2 className="pt-2 text-xl font-bold text-primary">Enlaces externos</h2>
        <p>
          Los enlaces a webs de fabricantes se ofrecen para que puedas verificar la información en la
          fuente. No nos hacemos responsables del contenido ni de las condiciones de contratación de esos
          sitios.
        </p>
        <h2 className="pt-2 text-xl font-bold text-primary">Privacidad y cookies</h2>
        <p>
          El tratamiento de datos personales se describe en la{" "}
          <Link href="/privacidad" className="font-medium text-primary underline">política de privacidad</Link>{" "}
          y el uso de cookies —hoy, ninguno— en la{" "}
          <Link href="/cookies" className="font-medium text-primary underline">política de cookies</Link>.
        </p>
      </div>
    </article>
  );
}
