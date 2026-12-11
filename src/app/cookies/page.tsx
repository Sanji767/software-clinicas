import type { Metadata } from "next";
import Link from "next/link";
import Migas from "@/components/Migas";
import JsonLd from "@/components/JsonLd";
import { jsonLdBreadcrumb } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Política de cookies",
  description:
    "Política de cookies de ClinicaSoftware.es: hoy no instalamos cookies de seguimiento, publicidad ni analítica; qué pasaría si activamos medición sin cookies.",
  alternates: { canonical: "/cookies" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Cookies", ruta: "/cookies" },
];

export default function Cookies() {
  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">Política de cookies</h1>
      <div className="mt-4 space-y-4 leading-relaxed text-neutral-700">
        <p className="text-sm text-neutral-500">Última actualización: 12 de diciembre de 2026.</p>
        <h2 className="pt-2 text-xl font-bold text-primary">Resumen: hoy no usamos cookies</h2>
        <p>
          ClinicaSoftware.es no instala cookies propias ni de terceros con fines de seguimiento,
          publicidad o analítica, y tampoco guarda información en el almacenamiento local de tu
          navegador (localStorage o sessionStorage). Por eso no verás ningún banner de
          consentimiento: no hay nada que consentir. Lo comprobamos el 12 de diciembre de 2026
          revisando las respuestas del servidor (sin cabeceras Set-Cookie) y el código del sitio.
        </p>
        <h2 className="pt-2 text-xl font-bold text-primary">Analítica: preparada, pero inactiva</h2>
        <p>
          El sitio tiene preparado un componente de medición con Umami, una herramienta de
          analítica que no usa cookies y trabaja con datos agregados. A día de hoy está{" "}
          <strong>inactivo</strong>: sin identificador de sitio configurado no se carga ningún
          script de medición. Si algún día lo activamos, actualizaremos esta página y la de{" "}
          <Link href="/privacidad" className="font-medium text-primary underline">privacidad</Link>{" "}
          antes de hacerlo, indicando qué se mide y con qué base jurídica. Si en el futuro
          quisiéramos usar cookies no esenciales, te pediríamos consentimiento previo y podrías
          rechazarlas sin perder acceso al comparador.
        </p>
        <h2 className="pt-2 text-xl font-bold text-primary">Cookies de otros sitios</h2>
        <p>
          Cuando pulsas un enlace a la web oficial de un fabricante (las rutas /go/ de este sitio
          te llevan directamente allí), ese sitio puede instalar sus propias cookies según su
          política. Nosotros no recibimos esa información ni participamos en su tratamiento.
        </p>
        <h2 className="pt-2 text-xl font-bold text-primary">Cómo bloquear cookies en tu navegador</h2>
        <p>
          Aunque aquí no las usamos, puedes configurar tu navegador para bloquear o borrar cookies
          de cualquier sitio en sus ajustes de privacidad. Hacerlo no afecta a la consulta de
          nuestras comparativas.
        </p>
        <p>
          Para cualquier duda sobre esta política, consulta la página de{" "}
          <Link href="/contacto" className="font-medium text-primary underline">contacto</Link>,
          donde explicamos el estado actual de nuestro canal de correo.
        </p>
      </div>
    </article>
  );
}
