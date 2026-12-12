import { EMAIL_CONTACTO } from "@/lib/contacto";
import type { Metadata } from "next";
import Link from "next/link";
import Migas from "@/components/Migas";
import FormularioPresupuesto from "@/components/FormularioPresupuesto";
import JsonLd from "@/components/JsonLd";
import { jsonLdBreadcrumb, jsonLdFaq } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Webs para clínicas y centros de salud: paquetes cerrados",
  description:
    "Diseñamos webs rápidas para clínicas de fisioterapia, psicología, nutrición y podología, con cita online conectada a tu software de gestión. Paquetes cerrados, precio claro y mantenimiento mensual.",
  alternates: { canonical: "/webs-para-clinicas" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Webs para clínicas", ruta: "/webs-para-clinicas" },
];

const PAQUETES = [
  {
    nombre: "Web Esencial",
    precio: "desde 490 €",
    detalle: "pago único · 592,90 € con IVA",
    plazo: "Lista en 1–2 semanas",
    slug: "esencial",
    ideal: "Consultas que hoy no tienen web o la tienen abandonada.",
    incluye: [
      "Web de hasta 6 páginas (inicio, servicios, equipo, contacto)",
      "Diseño adaptado a móvil, carga rápida",
      "Ficha de Google Business configurada",
      "Formulario de contacto y botón de llamada/WhatsApp",
      "Textos base redactados contigo",
    ],
  },
  {
    nombre: "Web + Cita Online",
    precio: "desde 890 €",
    detalle: "pago único · 1.076,90 € con IVA",
    plazo: "Lista en 2–4 semanas",
    slug: "cita-online",
    ideal: "Clínicas que quieren que la web llene la agenda, no solo informe.",
    incluye: [
      "Todo lo del paquete Esencial",
      "Reserva de cita online conectada a tu software de gestión",
      "Páginas por servicio y especialidad (SEO local)",
      "Recordatorios y confirmación automática según tu programa",
      "Medición de citas generadas desde la web",
    ],
    destacado: true,
  },
  {
    nombre: "Mantenimiento",
    precio: "39 €/mes",
    detalle: "sin permanencia · 47,19 €/mes con IVA",
    plazo: "Activo desde la publicación",
    slug: "mantenimiento",
    ideal: "Para no tocar nada técnico nunca más.",
    incluye: [
      "Alojamiento, dominio y certificado de seguridad",
      "Actualizaciones y copias de seguridad",
      "Cambios pequeños de textos y fotos incluidos",
      "Revisión mensual de velocidad y enlaces",
    ],
  },
];

const FAQ = [
  {
    q: "¿Para qué especialidades hacéis webs?",
    a: "Para las que tratamos en este comparador: fisioterapia, psicología, nutrición, podología y clínicas multi-especialidad. Si tu centro es de otra especialidad sanitaria, pregúntanos.",
  },
  {
    q: "¿La web se conecta con mi programa de gestión?",
    a: "Sí, en el paquete Web + Cita Online conectamos la reserva con tu software (el que ya uses o el que elijas en la comparativa), para que la cita entre directa en tu agenda.",
  },
  {
    q: "¿Cuánto tarda?",
    a: "La Web Esencial, entre 1 y 2 semanas desde que tenemos tus textos y fotos. La Web + Cita Online, entre 2 y 4 semanas según el programa a conectar.",
  },
  {
    q: "¿Puedo ver un ejemplo antes?",
    a: "Sí: hemos construido una web de ejemplo completa para que veas el resultado antes de decidir.",
  },
  {
    q: "Ya tengo web, pero es antigua. ¿La rehacéis?",
    a: "Sí. El rediseño entra en los mismos paquetes: migramos tus textos y fotos, mantenemos tu dominio y redirigimos las páginas antiguas para no perder el posicionamiento que tengas.",
  },
  {
    q: "¿Cómo se paga?",
    a: "Mitad al empezar y mitad al publicar, con factura en cada pago. El mantenimiento es mensual y sin permanencia: si un mes no lo quieres, no lo pagas y la web sigue siendo tuya.",
  },
  {
    q: "¿Qué necesitáis de mí para empezar?",
    a: "Los servicios que ofreces, tu equipo, horario y fotos del centro si las tienes. Si no tienes textos, los redactamos contigo a partir de una llamada corta; no necesitas saber nada técnico.",
  },
  {
    q: "¿Garantizáis salir primero en Google?",
    a: "No, y desconfía de quien lo garantice. Lo que sí hacemos: web rápida, páginas por servicio, ficha de Google bien configurada y medición de citas, que es la base real del posicionamiento local.",
  },
  {
    q: "¿Y la protección de datos de mis pacientes?",
    a: "La web pública no recoge datos de salud: la reserva entra en tu software de gestión, que es quien los trata. Incluimos aviso legal, privacidad y cookies adaptados a tu centro.",
  },
  {
    q: "¿Qué pasa si quiero cambios después de publicar?",
    a: "Con el mantenimiento de 39 €/mes, los cambios pequeños de textos y fotos están incluidos. Sin mantenimiento, te presupuestamos cada cambio por escrito antes de hacerlo; nunca trabajamos a ciegas.",
  },
  {
    q: "¿Necesito cambiar mi software de gestión?",
    a: "No. Conectamos la cita online con el programa que ya usas si ofrece reserva online; si no la ofrece, te lo decimos antes de firmar y valoramos opciones en la comparativa, sin venderte ninguno.",
  },
  {
    q: "¿La web es mía o vuestra?",
    a: "Tuya. El dominio se registra a tu nombre y, si un día cambias de proveedor, te entregamos todo sin coste de salida.",
  },
];

export default function WebsParaClinicas() {
  return (
    <article className="mx-auto max-w-5xl">
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <JsonLd datos={jsonLdFaq(FAQ)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">
        Webs para clínicas y centros de salud
      </h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-neutral-600">
        Comparamos el software de gestión de las clínicas españolas cada semana. También sabemos lo
        que pasa cuando un paciente busca tu centro en Google y no encuentra nada — o encuentra una
        web lenta y antigua. Hacemos webs rápidas, claras y conectadas a tu agenda, con paquetes
        cerrados y precio por escrito antes de empezar.
      </p>
      <div className="mt-4 flex flex-wrap gap-2" aria-label="Especialidades">
        {["Fisioterapia", "Psicología", "Nutrición", "Podología", "Clínicas multi-especialidad"].map((e) => (
          <span key={e} className="rounded-full border border-primary/30 bg-white px-3 py-1 text-sm font-medium text-primary">
            {e}
          </span>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href="#presupuesto" className="inline-flex min-h-11 items-center rounded-full bg-primary px-6 py-2.5 font-semibold text-white hover:bg-primary-mid">
          Pedir propuesta cerrada
        </a>
        <Link href="/webs-para-clinicas/ejemplo" className="inline-flex min-h-11 items-center rounded-full border border-primary/40 bg-white px-6 py-2.5 font-semibold text-primary">
          Ver la web de ejemplo
        </Link>
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium text-neutral-700" aria-label="Garantías">
        <li>✓ Precio cerrado por escrito</li>
        <li>✓ Sin permanencia</li>
        <li>✓ Dominio a tu nombre</li>
        <li>✓ La ves antes de publicarla</li>
      </ul>
      <figure className="mt-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/fotos/clinica-moderna.jpg"
          alt="Interior luminoso de una clínica moderna"
          width={1200}
          height={675}
          decoding="async"
          className="w-full rounded-3xl object-cover"
        />
        <figcaption className="mt-2 text-xs text-neutral-500">Foto: StockSnap (CC0)</figcaption>
      </figure>

      <div className="mt-6 rounded-3xl bg-fondo-suave p-6">
        <h2 className="font-display text-lg font-bold text-primary">Mira primero el ejemplo</h2>
        <p className="mt-2 leading-relaxed text-neutral-700">
          Hemos construido una web completa de una clínica ficticia para que veas exactamente qué
          recibes: servicios, equipo, cita online y contacto.
        </p>
        <Link
          href="/webs-para-clinicas/ejemplo"
          className="mt-4 inline-block rounded-full bg-primary px-5 py-2.5 font-semibold text-white hover:bg-primary-mid"
        >
          Ver la web de ejemplo
        </Link>
      </div>

      <h2 className="mt-10 font-display text-2xl font-bold text-primary">Paquetes cerrados</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {PAQUETES.map((p) => (
          <section
            key={p.nombre}
            className={`rounded-3xl border p-6 ${p.destacado ? "border-primary bg-white shadow-md" : "border-borde bg-white"}`}
          >
            <h3 className="font-display text-lg font-bold text-neutral-900">{p.nombre}</h3>
            <p className="mt-2 font-display text-2xl font-bold text-primary">{p.precio}</p>
            <p className="text-xs uppercase tracking-wide text-neutral-500">{p.detalle}</p>
            <p className="mt-1 text-sm font-semibold text-primary">{p.plazo}</p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">{p.ideal}</p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-700">
              {p.incluye.map((i) => (
                <li key={i} className="flex gap-2">
                  <span aria-hidden="true" className="text-primary">✓</span>
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <a href={`/webs-para-clinicas?paquete=${p.slug}#presupuesto`} className="mt-5 inline-flex min-h-11 items-center rounded-full border border-primary/40 px-5 py-2 text-sm font-semibold text-primary hover:bg-fondo-suave">
              Quiero este paquete
            </a>
          </section>
        ))}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-neutral-500">
        Precios sin IVA (total con IVA en cada paquete). El presupuesto cerrado se firma antes de
        empezar: si tu caso necesita algo fuera del paquete, te lo decimos por escrito y decides tú.
      </p>
      <div className="mt-4 rounded-2xl border border-borde bg-white p-5">
        <h3 className="font-display font-bold text-neutral-900">Qué no incluye ningún paquete</h3>
        <ul className="mt-2 grid gap-1 text-sm leading-relaxed text-neutral-600 sm:grid-cols-2">
          <li>· Publicidad pagada (Google Ads, redes sociales)</li>
          <li>· Sesión de fotos profesional (te guiamos con el móvil)</li>
          <li>· Tu software de gestión: lo contratas tú, sin intermediarios</li>
          <li>· Tienda online ni área privada de pacientes</li>
        </ul>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
          Si necesitas algo de esto, te lo presupuestamos aparte por escrito antes de empezar.
          Nada entra en la factura sin tu firma.
        </p>
      </div>

      <h2 className="mt-10 font-display text-2xl font-bold text-primary">Cómo trabajamos</h2>
      <ol className="mt-4 space-y-3 leading-relaxed text-neutral-700">
        <li><strong>1. Llamada de 20 minutos.</strong> Qué hace tu centro, qué software usas y qué necesitas que haga la web.</li>
        <li><strong>2. Propuesta cerrada.</strong> Paquete, precio y plazo por escrito. Sin sorpresas después.</li>
        <li><strong>3. Construcción.</strong> Te enseñamos la web en un enlace privado antes de publicar nada.</li>
        <li><strong>4. Publicación y medición.</strong> Dominio, ficha de Google y medición de citas desde el primer día.</li>
      </ol>

      <h2 className="mt-10 font-display text-2xl font-bold text-primary">Lo que te garantizamos por escrito</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {[
          {
            t: "Precio cerrado antes de empezar",
            x: "El presupuesto firmado es el precio final del paquete. Si surge algo fuera, te lo decimos antes y decides tú; nunca aparece en la factura por sorpresa.",
          },
          {
            t: "La ves antes de publicarla",
            x: "Trabajamos en un enlace privado. Nada se publica con tu nombre hasta que tú lo apruebas página a página.",
          },
          {
            t: "Sin permanencia ni rehenes",
            x: "Dominio a tu nombre, web tuya y mantenimiento cancelable mes a mes. Si te vas, te llevas todo.",
          },
        ].map((g) => (
          <section key={g.t} className="rounded-2xl border border-borde bg-fondo-suave p-5">
            <h3 className="font-display font-bold text-primary">{g.t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{g.x}</p>
          </section>
        ))}
      </div>

      <h2 className="mt-10 font-display text-2xl font-bold text-primary">Por qué con nosotros</h2>
      <div className="mt-4 space-y-3 leading-relaxed text-neutral-700">
        <p>
          Somos el comparador independiente del software de clínicas: no vendemos ningún programa y
          ningún fabricante paga por aparecer antes. Esa neutralidad es la misma que aplicamos a tu
          web: conectamos la cita online con el software que ya uses o el que elijas en la
          comparativa, no con el que nos pague a nosotros.
        </p>
        <p>
          Y trabajamos con paquetes cerrados, no con presupuestos abiertos: sabes el precio y el
          plazo antes de empezar, ves la web en un enlace privado antes de publicarla y el dominio
          queda a tu nombre desde el primer día.
        </p>
      </div>

      <h2 className="mt-10 font-display text-2xl font-bold text-primary">Qué necesitamos de ti</h2>
      <ul className="mt-4 grid gap-2 leading-relaxed text-neutral-700 sm:grid-cols-2">
        {[
          "Tus servicios y especialidades",
          "Equipo: nombres, fotos y nº de colegiado si aplica",
          "Horario, dirección y teléfono del centro",
          "Fotos reales del centro (o te decimos cuáles hacer con el móvil)",
          "Acceso a tu dominio actual, si ya tienes web",
          "Qué software de gestión usas, para conectar la cita",
        ].map((i) => (
          <li key={i} className="flex gap-2">
            <span aria-hidden="true" className="text-primary">✓</span>
            <span>{i}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-neutral-600">
        ¿No tienes textos ni fotos? No pasa nada: los textos base los redactamos contigo y te
        guiamos con las fotos. Tú solo apruebas.
      </p>

      <h2 className="mt-10 font-display text-2xl font-bold text-primary">Preguntas frecuentes</h2>
      <div className="mt-4 space-y-4">
        {FAQ.map((f) => (
          <section key={f.q} className="rounded-2xl border border-borde bg-white p-5">
            <h3 className="font-display font-bold text-neutral-900">{f.q}</h3>
            <p className="mt-1 text-sm leading-relaxed text-neutral-600">{f.a}</p>
          </section>
        ))}
      </div>

      <section id="presupuesto" className="mt-10 scroll-mt-24 rounded-3xl border border-borde bg-white p-6">
        <h2 className="font-display text-2xl font-bold text-primary">Pide tu propuesta cerrada</h2>
        <p className="mt-2 leading-relaxed text-neutral-700">
          Cuéntanos tu centro y tu especialidad.{" "}
          Te respondemos con paquete, precio cerrado y plazo por escrito, sin compromiso y sin
          llamadas comerciales insistentes. También puedes escribirnos directamente a{" "}
          <a href={`mailto:${EMAIL_CONTACTO}`} className="font-semibold text-primary underline">{EMAIL_CONTACTO}</a>.
        </p>
        <FormularioPresupuesto />
      </section>
    </article>
  );
}
