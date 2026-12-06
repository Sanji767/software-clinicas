import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import ListaComparativa from "@/components/ListaComparativa";
import Migas from "@/components/Migas";
import Podio from "@/components/Podio";
import { AVISO_PRECIOS, esSi, precioFmt, type Herramienta } from "@/lib/herramientas";
import { jsonLdBreadcrumb, jsonLdFaq, jsonLdItemList } from "@/lib/seo";

function faqsDe(sector: string, lista: Herramienta[]) {
  const conPrecio = lista.filter((h) => h.precio_desde !== null);
  const barato = [...conPrecio].sort((a, b) => (a.precio_desde ?? 0) - (b.precio_desde ?? 0))[0];
  const gratis = lista.filter((h) => esSi(h.plan_gratis));
  const verifactu = lista.filter((h) => esSi(h.verifactu));
  const faqs = [
    {
      q: `¿Cuánto cuesta un software para ${sector.toLowerCase()}?`,
      a: barato
        ? `El precio de entrada verificado más bajo de esta comparativa es ${barato.herramienta}, desde ${precioFmt(barato.precio_desde)} (${barato.modelo_cobro.toLowerCase()}). El coste real depende de tu equipo: usa la calculadora para estimar 1, 3 o 5 profesionales. Precios verificados en la web oficial de cada fabricante el 6 de diciembre de 2026.`
        : "En esta categoría ningún fabricante publica su precio de forma abierta: hay que pedir presupuesto. Lo indicamos en cada ficha en lugar de mostrar estimaciones de terceros.",
    },
    {
      q: `¿Qué programas para ${sector.toLowerCase()} declaran VeriFactu?`,
      a: verifactu.length
        ? `Según sus webs oficiales verificadas el 6 de diciembre de 2026: ${verifactu.map((h) => h.herramienta).join(", ")}. Confirma siempre la compatibilidad vigente antes de contratar, porque las fechas de obligación han cambiado antes.`
        : "Ninguno de los programas de esta lista declara compatibilidad con VeriFactu en su web oficial a fecha de verificación (6 de diciembre de 2026). Pregúntalo antes de contratar.",
    },
    {
      q: `¿Hay opciones gratuitas para ${sector.toLowerCase()}?`,
      a: gratis.length
        ? `Sí: ${gratis.map((h) => `${h.herramienta} (${h.plan_gratis})`).join("; ")}. El resto ofrece pruebas gratuitas, normalmente de 14 a 30 días.`
        : "No hay planes gratuitos permanentes en esta categoría según las webs oficiales verificadas; la mayoría ofrece prueba gratuita de 14 a 30 días.",
    },
  ];
  return faqs;
}

export default function PaginaEspecialidad({
  titulo,
  intro,
  lista,
  ruta,
  sector,
}: {
  titulo: string;
  intro: string;
  lista: Herramienta[];
  ruta: string;
  sector: string;
}) {
  const faqs = faqsDe(sector, lista);
  const migas = [
    { nombre: "Inicio", ruta: "/" },
    { nombre: sector, ruta },
  ];
  return (
    <div>
      <JsonLd datos={jsonLdItemList(titulo, lista, ruta)} />
      <JsonLd datos={jsonLdFaq(faqs)} />
      <JsonLd datos={jsonLdBreadcrumb(migas)} />
      <Migas migas={migas} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">{titulo}</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-neutral-600">{intro}</p>
      <p className="mt-2 text-xs font-medium uppercase tracking-wide text-neutral-400">
        Última verificación de precios: 6 de diciembre de 2026 · {lista.length} programas
      </p>
      <div className="mt-6">
        <Podio lista={lista} />
        <ListaComparativa lista={lista} />
      </div>
      <section className="mt-10 rounded-2xl border border-borde bg-fondo-suave p-6">
        <h2 className="text-xl font-bold text-primary">Cómo elegir software para {sector.toLowerCase()}</h2>
        <div className="mt-3 grid gap-4 text-sm leading-relaxed text-neutral-700 md:grid-cols-3">
          <p>
            <strong className="text-neutral-900">1. Mira el modelo de cobro, no solo el precio.</strong> Un
            programa «por profesional» de 19 € cuesta 57 €/mes con 3 profesionales; uno «por clínica» de 45 €
            puede salir más barato a partir de cierto equipo. Compara tu coste real en la calculadora.
          </p>
          <p>
            <strong className="text-neutral-900">2. Exige VeriFactu por escrito.</strong> Si facturas con el
            programa, tendrá que generar registros verificables. Comprueba en la ficha qué declara cada
            fabricante en su web oficial y la fecha de verificación.
          </p>
          <p>
            <strong className="text-neutral-900">3. Prueba antes de pagar.</strong> Casi todos ofrecen 14–30
            días gratis. Agenda una semana real de citas, emite una factura de prueba y comprueba WhatsApp y
            la cita online con tus propios pacientes antes de decidir.
          </p>
        </div>
        <p className="mt-4 text-sm">
          Guías relacionadas:{" "}
          <Link href="/guias/como-elegir-software-fisioterapia" className="font-semibold text-primary underline">
            Cómo elegir software de fisioterapia
          </Link>{" "}
          ·{" "}
          <Link href="/guias/cuanto-cuesta-software-clinica" className="font-semibold text-primary underline">
            ¿Cuánto cuesta un software para una clínica?
          </Link>
        </p>
      </section>
      <section className="mt-8">
        <h2 className="mb-3 text-xl font-bold text-primary">Preguntas frecuentes</h2>
        <div className="space-y-2">
          {faqs.map((f) => (
            <details key={f.q} className="rounded-2xl border border-borde bg-white px-5 py-4 shadow-sm">
              <summary className="cursor-pointer font-display font-bold text-neutral-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
    </div>
  );
}
