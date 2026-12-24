import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Migas from "@/components/Migas";
import Plantillas from "@/components/Plantillas";
import { PLANTILLAS } from "@/lib/plantillas";
import { jsonLdBreadcrumb, jsonLdFaq, jsonLdPlantillas } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Plantillas gratuitas para elegir y cambiar de software de clínica",
  description:
    "Tres plantillas en texto para descargar sin registro: preguntas para pedir presupuesto a un fabricante, hoja de valoración de una demo y registro de migración e incidencias.",
  alternates: { canonical: "/plantillas" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Plantillas", ruta: "/plantillas" },
];

const FAQ = [
  {
    q: "¿Las plantillas son gratis de verdad o piden el correo?",
    a: "Gratis y sin correo: se copian o se descargan en texto (.txt) al momento, desde tu navegador. No hay registro, no se guarda nada en un servidor nuestro y no te escribiremos después. La lista de correos llegará solo cuando podamos hacerlo con todas las garantías legales; mientras tanto, la plantilla es tuya sin dar nada a cambio.",
  },
  {
    q: "¿Por qué no hay una plantilla de consentimiento informado?",
    a: "Porque un consentimiento informado es un texto legal y clínico: lo que debe decir depende de tu especialidad, de cada tratamiento y de tu comunidad autónoma, y ofrecer uno genérico como «descarga y firma» sería irresponsable. Estas plantillas son de trabajo interno (elegir programa, valorar una demo, registrar una migración). El consentimiento debe salir de tu colegio profesional o de tu asesor, adaptado a tu centro.",
  },
  {
    q: "¿Puedo modificar las plantillas para mi clínica?",
    a: "Sí, para eso están: son texto plano. Añade las preguntas de tu especialidad, quita lo que no uses y guarda tu versión. Lo único que te pedimos es que, si compartes una plantilla modificada, no la presentes como verificada por ClinicaSoftware.es.",
  },
  {
    q: "¿Qué hago con las respuestas de los fabricantes?",
    a: "Compáralas con los datos verificados de cada ficha y con el coste de tu equipo en el comparador libre: si un fabricante te dice un precio distinto al publicado en su web oficial, pide que te lo deje por escrito con IVA, pago y extras. Y antes de firmar, pasa la checklist de migración: exportación, permanencia y declaración responsable de VeriFactu, también por escrito.",
  },
];

export default function PlantillasPage() {
  return (
    <div>
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <JsonLd datos={jsonLdPlantillas()} />
      <JsonLd datos={jsonLdFaq(FAQ)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
        Plantillas para elegir y cambiar de software de clínica
      </h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-neutral-600">
        {PLANTILLAS.length} documentos de trabajo en texto plano, para copiar o descargar sin
        registro y sin correo: las preguntas que hay que hacer a cada fabricante antes de firmar,
        la hoja para valorar una demo con los mismos criterios y el registro de conteos e
        incidencias de una migración. Rellena los corchetes con tu caso y guarda las respuestas
        por escrito: en software de clínica, lo que no está por escrito no existe.
      </p>
      <noscript>
        <p className="mt-3 max-w-3xl rounded-bloque bg-fondo-suave p-4 text-sm leading-relaxed text-neutral-700">
          Sin JavaScript puedes leer esta página, pero no cambiar de plantilla ni descargar el
          texto. Activa JavaScript para usar las plantillas.
        </p>
      </noscript>
      <div className="mt-6 max-w-3xl">
        <Plantillas />
      </div>

      <section aria-label="Cómo encajan con el resto de herramientas" className="mt-12 max-w-3xl">
        <h2 className="font-display text-2xl font-bold text-primary">
          Cómo encajan con el resto de herramientas
        </h2>
        <div className="mt-4 space-y-3 leading-relaxed text-neutral-700">
          <p>
            El orden que recomendamos: primero el{" "}
            <Link href="/recomendador" className="font-semibold text-primary-text underline">
              recomendador en 5 preguntas
            </Link>{" "}
            para quedarte con pocos candidatos, después el{" "}
            <Link href="/comparador" className="font-semibold text-primary-text underline">
              comparador libre
            </Link>{" "}
            y la{" "}
            <Link href="/calculadora-precio" className="font-semibold text-primary-text underline">
              calculadora de coste real
            </Link>{" "}
            para ver lo que pagarías con tu equipo, y solo entonces las demos con la hoja de
            valoración y el cuestionario al fabricante. Si ya has elegido, la{" "}
            <Link href="/checklist-migracion" className="font-semibold text-primary-text underline">
              checklist de migración
            </Link>{" "}
            y su registro te acompañan hasta la baja del programa viejo.
          </p>
          <p>
            Ninguna plantilla recoge datos de pacientes ni sustituye a tu asesor de protección de
            datos o a tu gestoría: los puntos de RGPD y VeriFactu piden confirmación por escrito al
            fabricante, como explicamos en la{" "}
            <Link href="/guias/verifactu-para-clinicas" className="font-semibold text-primary-text underline">
              guía de VeriFactu para clínicas
            </Link>
            .
          </p>
        </div>
      </section>

      <section aria-label="Preguntas frecuentes" className="mt-12 max-w-3xl">
        <h2 className="font-display text-2xl font-bold text-primary">Preguntas frecuentes</h2>
        <div className="mt-4 space-y-5">
          {FAQ.map((f) => (
            <div key={f.q}>
              <h3 className="font-display font-bold text-neutral-900">{f.q}</h3>
              <p className="mt-1 leading-relaxed text-neutral-700">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
