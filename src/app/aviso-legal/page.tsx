import type { Metadata } from "next";
import Migas from "@/components/Migas";
import JsonLd from "@/components/JsonLd";
import { jsonLdBreadcrumb } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Aviso legal",
  description: "Aviso legal de ClinicaSoftware.es, comparador independiente de software para clínicas y fisioterapia en España.",
  alternates: { canonical: "/aviso-legal" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Aviso legal", ruta: "/aviso-legal" },
];

export default function AvisoLegal() {
  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">Aviso legal</h1>
      <div className="mt-4 space-y-4 leading-relaxed text-neutral-700">
        <p className="text-sm text-neutral-500">Última actualización: 10 de diciembre de 2026.</p>
        <h2 className="pt-2 text-xl font-bold text-primary">Titular del sitio</h2>
        <p>
          Este sitio web es un proyecto editorial independiente de comparación de software para clínicas y
          fisioterapia en España. Para cualquier consulta puedes escribirnos desde la página de contacto.
        </p>
        <h2 className="pt-2 text-xl font-bold text-primary">Objeto y carácter independiente</h2>
        <p>
          El sitio ofrece información comparativa sobre programas de gestión para clínicas, elaborada a
          partir de las webs oficiales de cada fabricante, con fecha de verificación en cada ficha. No
          vendemos software, no somos distribuidores de ningún fabricante y no aceptamos pago por mejorar
          posiciones en las comparativas. Si en el futuro se incluyen enlaces de afiliado o contenidos
          patrocinados, estarán señalados como tales.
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
      </div>
    </article>
  );
}
