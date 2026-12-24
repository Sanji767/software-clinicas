import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Migas from "@/components/Migas";
import { jsonLdBreadcrumb } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Guías para elegir software de clínica y fisioterapia",
  description:
    "Guías independientes con datos verificados: cómo elegir software de fisioterapia, cuánto cuesta un programa de gestión de clínica y qué pasa con VeriFactu.",
  alternates: { canonical: "/guias" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Guías", ruta: "/guias" },
];

const GUIAS = [
  {
    ruta: "/guias/como-elegir-software-fisioterapia",
    titulo: "Cómo elegir software de fisioterapia en España (2026)",
    desc: "Las funciones que de verdad importan, los modelos de cobro explicados y los errores típicos al contratar, con ejemplos de los programas comparados.",
    foto: "/fotos/consulta-clinica.jpg",
    alt: "Consulta en una clínica moderna con el profesional trabajando en el ordenador",
  },
  {
    ruta: "/guias/cuanto-cuesta-software-clinica",
    titulo: "¿Cuánto cuesta un software para una clínica en España?",
    desc: "Rangos de precio de entrada por especialidad y coste real estimado para equipos de 1, 3, 5 y 10 profesionales, con precios verificados en webs oficiales.",
    foto: "/fotos/clinica-moderna.jpg",
    alt: "Recepción y consulta de una clínica moderna",
  },
  {
    ruta: "/software-fisioterapia-gratis",
    titulo: "Software de fisioterapia gratis: planes gratuitos reales y pruebas (2026)",
    desc: "Qué programas son gratis de verdad: planes permanentes verificados, pruebas declaradas por cada fabricante y los límites que hay que mirar antes de empezar.",
    foto: null,
    alt: "",
  },
  {
    ruta: "/guias/verifactu-para-clinicas",
    titulo: "VeriFactu para clínicas: fechas, declaración responsable y qué exigir a tu software",
    desc: "La obligación para usuarios llega antes del 6 de octubre de 2028 (Real Decreto-ley 43/2026). Modalidades, cómo comprobar la declaración responsable, TicketBAI y qué declaran los programas comparados.",
    foto: null,
    alt: "",
  },
  {
    ruta: "/verifactu-clinicas",
    titulo: "Software que declara VeriFactu para clínicas: la lista con fecha",
    desc: "Qué programas declaran VeriFactu en su web oficial, con fecha de verificación y enlace a cada ficha completa.",
    foto: null,
    alt: "",
  },
  {
    ruta: "/recomendador",
    titulo: "Encuentra tu software de clínica en 5 preguntas",
    desc: "Especialidad, equipo, presupuesto, VeriFactu y WhatsApp: solo los programas que cumplen tus cinco respuestas, ordenados por el coste de tu equipo. Sin registro.",
    foto: null,
    alt: "",
  },
  {
    ruta: "/calculadora-precio",
    titulo: "Calculadora de coste real por tamaño de equipo",
    desc: "El precio de entrada engaña: calcula lo que pagarías con 1, 3, 5 o 10 profesionales según el modelo de cobro de cada programa.",
    foto: null,
    alt: "",
  },
  {
    ruta: "/comparador",
    titulo: "Comparador libre: elige 2–4 programas y míralos lado a lado",
    desc: "Coste estimado para tu equipo, VeriFactu y su declaración responsable, WhatsApp, plan gratis y prueba, frente a frente con datos verificados. Sin registro.",
    foto: null,
    alt: "",
  },
  {
    ruta: "/checklist-migracion",
    titulo: "Cambiar de software de clínica sin perder pacientes: la checklist",
    desc: "29 puntos en 6 fases: qué pedir por escrito antes de firmar, inventario de datos, prueba de exportación, periodo en paralelo y baja del programa viejo. Interactiva, sin registro.",
    foto: null,
    alt: "",
  },
  {
    ruta: "/plantillas",
    titulo: "Plantillas para elegir y cambiar de software de clínica",
    desc: "Tres documentos en texto para descargar sin registro: preguntas para pedir presupuesto a un fabricante, hoja de valoración de una demo y registro de migración e incidencias.",
    foto: null,
    alt: "",
  },
  {
    ruta: "/calculadora-ausencias",
    titulo: "Calculadora de ausencias: cuánto te cuestan los huecos de agenda",
    desc: "Con tus propios números: ingreso que pierdes al mes por pacientes que no vienen y cuántas sesiones tendrías que recuperar para que los recordatorios se paguen solos.",
    foto: null,
    alt: "",
  },
];

export default function Guias() {
  return (
    <article className="mx-auto max-w-4xl">
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">Guías para elegir bien</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-neutral-700">
        Antes de comparar programas, conviene entender qué estás comprando. Estas guías usan los datos
        verificados de nuestro comparador (precios comprobados en la web oficial de cada fabricante) y
        enlazan a las comparativas y a la calculadora para que decidas con números.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {GUIAS.map((g) => (
          <Link
            key={g.ruta}
            href={g.ruta}
            className="group flex flex-col overflow-hidden rounded-tarjeta bg-white shadow-tarjeta ring-1 ring-neutral-100 transition hover:-translate-y-1 hover:shadow-tarjeta-hover"
          >
            {g.foto && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={g.foto} alt={g.alt} className="h-44 w-full object-cover" loading="lazy" />
            )}
            <span className="flex flex-1 flex-col p-6">
              <span className="font-display text-lg font-bold leading-snug text-neutral-900 group-hover:text-primary">{g.titulo}</span>
              <span className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">{g.desc}</span>
              <span className="mt-4 text-sm font-semibold text-primary-text">Leer la guía →</span>
            </span>
          </Link>
        ))}
      </div>
      <p className="mt-8 text-sm leading-relaxed text-neutral-600">
        ¿Prefieres ir directo a los programas? Empieza por la{" "}
        <Link href="/software-fisioterapia" className="font-medium text-primary underline">comparativa de fisioterapia</Link>{" "}
        o por las <Link href="/software-clinicas" className="font-medium text-primary underline">clínicas multi-especialidad</Link>.
      </p>
    </article>
  );
}
