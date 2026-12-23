import type { Metadata } from "next";
import Link from "next/link";
import ChecklistMigracion from "@/components/ChecklistMigracion";
import JsonLd from "@/components/JsonLd";
import Migas from "@/components/Migas";
import { FASES_MIGRACION, TODOS_IDS } from "@/lib/migracion";
import { jsonLdBreadcrumb, jsonLdChecklistMigracion, jsonLdFaq } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Checklist para cambiar de software de clínica sin perder pacientes",
  description:
    "Los 29 puntos de una migración de software de clínica en 6 fases: qué pedir por escrito antes de firmar, inventario de datos, prueba de exportación, periodo en paralelo y cierre. Interactiva, sin registro.",
  alternates: { canonical: "/checklist-migracion" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Checklist de migración", ruta: "/checklist-migracion" },
];

const FAQ = [
  {
    q: "¿Cuánto se tarda en cambiar de software de clínica?",
    a: "Depende de cuánto importe el programa nuevo y de cuánto tengas que mover a mano: no publicamos una cifra porque no la hemos medido y cada centro es distinto. Lo que sí puedes controlar es el orden: prueba de exportación e inventario antes de firmar, migración en un día flojo y unas semanas con el programa viejo en solo lectura. Si un fabricante te promete «migración en 24 horas», pide por escrito qué entra en esas 24 horas y qué queda fuera.",
  },
  {
    q: "¿Puedo llevarme las historias clínicas a otro programa?",
    a: "Depende de tu contrato actual y de lo que el programa permita exportar: por eso la checklist pone la prueba de exportación antes que la firma y antes que la baja. Exporta, abre el fichero y comprueba que las notas y documentos de pacientes conocidos están y se entienden. Si algo no se puede exportar, lo sabrás con tiempo para decidir, no con el contrato ya cancelado.",
  },
  {
    q: "¿Tengo que avisar a mis pacientes del cambio?",
    a: "Solo si cambia algo para ellos: el enlace de cita online, el remitente de los recordatorios o cómo confirman su cita. En ese caso, aviso breve y enlace actualizado en web, Google y redes. Si para el paciente no cambia nada, no hace falta anunciar un cambio interno.",
  },
  {
    q: "¿La checklist guarda mis datos o pide mi correo?",
    a: "No. No hay registro ni correo, y no se guarda nada en tu navegador ni en un servidor nuestro: tu progreso vive en el enlace de la página (los puntos marcados), que puedes copiar para seguir otro día o compartirlo con tu equipo. No escribas datos de pacientes en esta página: no los necesita.",
  },
  {
    q: "¿Esto sustituye a mi asesor de protección de datos o a mi gestoría?",
    a: "No. Es una lista práctica de comprobación, no asesoramiento legal ni fiscal. Los puntos de RGPD (contrato de encargado, ubicación de datos) y de facturación (series, VeriFactu) deben confirmarse con el fabricante por escrito y, si hay duda, con tu asesor antes de migrar.",
  },
];

export default function ChecklistMigracionPage() {
  return (
    <div>
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <JsonLd datos={jsonLdChecklistMigracion()} />
      <JsonLd datos={jsonLdFaq(FAQ)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
        Cambiar de software de clínica sin perder pacientes: la checklist
      </h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-neutral-600">
        El miedo a cambiar de programa no es el programa nuevo: es perder la agenda, las historias
        o los bonos a medias por el camino. Esta checklist ordena el cambio en{" "}
        {FASES_MIGRACION.length} fases y {TODOS_IDS.length} puntos comprobables, desde lo que hay
        que pedir por escrito antes de firmar hasta la baja del programa viejo. Márcalos a tu
        ritmo: el progreso queda en el enlace, sin registro y sin correo.
      </p>
      <noscript>
        <p className="mt-3 max-w-3xl rounded-bloque bg-fondo-suave p-4 text-sm leading-relaxed text-neutral-700">
          Sin JavaScript puedes leer la checklist completa, pero no marcar puntos ni copiar tu
          progreso. Activa JavaScript para usarla como lista de trabajo.
        </p>
      </noscript>
      <div className="mt-6 max-w-3xl">
        <ChecklistMigracion />
      </div>

      <section aria-label="Antes de migrar, elige bien el destino" className="mt-12 max-w-3xl">
        <h2 className="font-display text-2xl font-bold text-primary">
          Antes de migrar, elige bien el destino
        </h2>
        <div className="mt-4 space-y-3 leading-relaxed text-neutral-700">
          <p>
            Una migración bien hecha a un programa equivocado sigue siendo un error caro. Compara
            los candidatos lado a lado en el{" "}
            <Link href="/comparador" className="font-semibold text-primary-text underline">
              comparador libre
            </Link>{" "}
            (coste para tu equipo, VeriFactu y su declaración responsable, WhatsApp, plan gratis),
            calcula el coste total con la{" "}
            <Link href="/calculadora-precio" className="font-semibold text-primary-text underline">
              calculadora de coste real
            </Link>{" "}
            y, si aún no tienes candidatos, empieza por el{" "}
            <Link href="/recomendador" className="font-semibold text-primary-text underline">
              recomendador en 5 preguntas
            </Link>
            . Así{" "}
            <Link href="/metodologia" className="font-semibold text-primary-text underline">
              verificamos cada precio y cada función
            </Link>
            : en la web oficial de cada fabricante, con fecha.
          </p>
          <p>
            Y si tu duda es si el programa nuevo cumple con VeriFactu, no te quedes con el «sí» de
            su página comercial: en la{" "}
            <Link href="/guias/verifactu-para-clinicas" className="font-semibold text-primary-text underline">
              guía de VeriFactu para clínicas
            </Link>{" "}
            explicamos cómo comprobar la declaración responsable y qué declaran los programas
            comparados.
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
