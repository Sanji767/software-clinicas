import type { Metadata } from "next";
import Migas from "@/components/Migas";
import JsonLd from "@/components/JsonLd";
import { jsonLdBreadcrumb } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Política de privacidad de ClinicaSoftware.es: qué datos recogemos, para qué y cómo ejercer tus derechos.",
  alternates: { canonical: "/privacidad" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Privacidad", ruta: "/privacidad" },
];

export default function Privacidad() {
  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">Política de privacidad</h1>
      <div className="mt-4 space-y-4 leading-relaxed text-neutral-700">
        <p className="text-sm text-neutral-500">Última actualización: 10 de diciembre de 2026.</p>
        <h2 className="pt-2 text-xl font-bold text-primary">Qué datos recogemos</h2>
        <p>
          Este sitio no requiere registro para consultar las comparativas. Solo recogemos datos personales
          cuando nos los facilitas voluntariamente, por ejemplo al escribirnos por la página de contacto o
          al suscribirte para recibir contenidos por correo electrónico.
        </p>
        <h2 className="pt-2 text-xl font-bold text-primary">Para qué los usamos</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Responder a tus consultas.</li>
          <li>Enviarte los contenidos que hayas solicitado expresamente (por ejemplo, una comparativa en PDF o novedades del sitio), solo si nos das tu consentimiento.</li>
          <li>Medir el uso del sitio con analítica sin cookies, de forma agregada y anónima.</li>
        </ul>
        <p>No vendemos ni cedemos tus datos a terceros con fines comerciales.</p>
        <h2 className="pt-2 text-xl font-bold text-primary">Base jurídica y conservación</h2>
        <p>
          La base jurídica es tu consentimiento, que puedes retirar en cualquier momento. Conservamos los
          datos solo el tiempo necesario para la finalidad con la que se recogieron.
        </p>
        <h2 className="pt-2 text-xl font-bold text-primary">Tus derechos</h2>
        <p>
          Puedes ejercer tus derechos de acceso, rectificación, supresión, limitación, portabilidad y
          oposición escribiéndonos desde la página de contacto. Si consideras que no hemos atendido
          correctamente tu solicitud, puedes reclamar ante la Agencia Española de Protección de Datos
          (www.aepd.es).
        </p>
        <h2 className="pt-2 text-xl font-bold text-primary">Cookies</h2>
        <p>
          Este sitio no utiliza cookies de seguimiento ni de publicidad. La medición de visitas se realiza
          con herramientas sin cookies y datos agregados.
        </p>
      </div>
    </article>
  );
}
