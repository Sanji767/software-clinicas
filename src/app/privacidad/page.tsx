import type { Metadata } from "next";
import Link from "next/link";
import Migas from "@/components/Migas";
import JsonLd from "@/components/JsonLd";
import { jsonLdBreadcrumb } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Política de privacidad de ClinicaSoftware.es: qué datos tratamos hoy (muy pocos), para qué, con qué base jurídica y cómo ejercer tus derechos RGPD.",
  alternates: { canonical: "/privacidad" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Privacidad", ruta: "/privacidad" },
];

// NOTA INTERNA (no publicar datos inventados): la identificación completa
// del responsable (titular, NIF, domicilio y correo) está pendiente de la
// decisión de Mohamed. Borrador listo para rellenar en
// docs/BORRADOR-IDENTIFICACION-LSSI.md; al completarlo, insertar aquí y en
// /aviso-legal y actualizar la fecha de esta página.
export default function Privacidad() {
  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">Política de privacidad</h1>
      <div className="mt-4 space-y-4 leading-relaxed text-neutral-700">
        <p className="text-sm text-neutral-500">Última actualización: 12 de diciembre de 2026.</p>
        <p>
          Esta política describe solo lo que el sitio hace hoy. Si algo cambia —por ejemplo, si
          activamos un boletín o la analítica— actualizaremos esta página antes de ponerlo en marcha.
        </p>

        <h2 className="pt-2 text-xl font-bold text-primary">Responsable del tratamiento</h2>
        <p>
          ClinicaSoftware.es es un proyecto editorial independiente de comparación de software para
          clínicas y fisioterapia en España. La identificación completa del titular se publicará en el{" "}
          <Link href="/aviso-legal" className="font-medium text-primary underline">aviso legal</Link> en
          cuanto esté cerrada; mientras tanto, la página de{" "}
          <Link href="/contacto" className="font-medium text-primary underline">contacto</Link> explica
          el estado actual de nuestro canal de correo.
        </p>

        <h2 className="pt-2 text-xl font-bold text-primary">Qué datos tratamos hoy</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Consulta del comparador:</strong> no requiere registro y no te pedimos datos
            personales para ver precios, fichas ni comparativas.
          </li>
          <li>
            <strong>Formulario de propuesta de web</strong> (
            <Link href="/webs-para-clinicas#presupuesto" className="font-medium text-primary underline">
              /webs-para-clinicas
            </Link>
            ): los datos que escribes (centro, especialidad, contacto y mensaje) se quedan en tu
            navegador. Hoy el formulario no envía nada a ningún servidor nuestro: prepara el texto de
            tu solicitud para que lo copies o, cuando el canal de correo esté activo, lo envíes tú
            desde tu propio programa de correo. Solo recibiremos esos datos si tú nos los haces llegar,
            y los usaremos únicamente para responder a tu solicitud, con tu consentimiento expreso en
            la casilla del formulario. Sin listas de correo ni cesión a terceros.
          </li>
          <li>
            <strong>Registros técnicos del alojamiento:</strong> como cualquier sitio web, nuestro
            proveedor de alojamiento y red (Cloudflare) genera registros técnicos de acceso (dirección
            IP, fecha, página solicitada, navegador) necesarios para servir el sitio y protegerlo de
            abusos. La base jurídica es el interés legítimo en la seguridad y el funcionamiento del
            servicio.
          </li>
        </ul>
        <p>
          Hoy <strong>no</strong> tenemos suscripción por correo, boletín, comparativas en PDF, cuentas
          de usuario ni analítica activa. Si alguna de estas cosas se pone en marcha, se anunciará aquí
          con su finalidad y base jurídica antes de recoger ningún dato.
        </p>

        <h2 className="pt-2 text-xl font-bold text-primary">Finalidades y base jurídica</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Responder a solicitudes de presupuesto de web que nos hagas llegar: tu consentimiento, revocable en cualquier momento.</li>
          <li>Mantener el sitio seguro y operativo (registros técnicos): interés legítimo.</li>
        </ul>
        <p>No vendemos ni cedemos tus datos a terceros con fines comerciales.</p>

        <h2 className="pt-2 text-xl font-bold text-primary">Conservación</h2>
        <p>
          Los datos de una solicitud de presupuesto se conservan solo el tiempo necesario para
          responderla y, si contratas el servicio, el exigido por la normativa fiscal y mercantil. Los
          registros técnicos se conservan según los plazos de nuestro proveedor de alojamiento.
        </p>

        <h2 className="pt-2 text-xl font-bold text-primary">Tus derechos</h2>
        <p>
          Puedes ejercer tus derechos de acceso, rectificación, supresión, limitación del tratamiento,
          portabilidad y oposición, así como retirar tu consentimiento cuando esa sea la base jurídica.
          El canal para hacerlo es el correo de contacto indicado en la página de{" "}
          <Link href="/contacto" className="font-medium text-primary underline">contacto</Link> cuando
          esté activo; responderemos en el plazo máximo de un mes que marca el RGPD. Si consideras que
          no hemos atendido correctamente tu solicitud, puedes reclamar ante la Agencia Española de
          Protección de Datos (
          <a href="https://www.aepd.es" target="_blank" rel="noopener" className="font-medium text-primary underline">
            www.aepd.es
          </a>
          ).
        </p>

        <h2 id="cookies" className="scroll-mt-28 pt-2 text-xl font-bold text-primary">Cookies</h2>
        <p>
          Este sitio no utiliza cookies de seguimiento, publicidad ni analítica, ni almacenamiento
          local del navegador. La medición de visitas está preparada con una herramienta sin cookies
          (Umami) pero permanece inactiva. El detalle está en la{" "}
          <Link href="/cookies" className="font-medium text-primary underline">política de cookies</Link>.
        </p>
      </div>
    </article>
  );
}
