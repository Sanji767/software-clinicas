import type { Metadata } from "next";
import Link from "next/link";
import CalculadoraAusencias from "@/components/CalculadoraAusencias";
import JsonLd from "@/components/JsonLd";
import Migas from "@/components/Migas";
import { jsonLdBreadcrumb, jsonLdCalculadoraAusencias, jsonLdFaq } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Calculadora de ausencias: cuánto te cuestan los huecos de agenda",
  description:
    "Calcula con tus propios números cuánto ingreso pierdes al mes por citas a las que el paciente no viene, y cuántas sesiones tendrías que recuperar para que los recordatorios se paguen solos. Sin registro y sin medias inventadas.",
  alternates: { canonical: "/calculadora-ausencias" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Calculadora de ausencias", ruta: "/calculadora-ausencias" },
];

const FAQ = [
  {
    q: "¿De dónde salen los números de la calculadora?",
    a: "De ti: citas por semana, % de ausencias, ingreso medio por cita, el % que supones que recuperarías con recordatorios y el coste mensual extra. Los valores iniciales son un ejemplo editable, no una media del sector: no publicamos ninguna estadística de ausencias porque no la hemos verificado en una fuente oficial. La única constante es aritmética: un mes medio tiene 52/12 ≈ 4,33 semanas.",
  },
  {
    q: "¿Los recordatorios por WhatsApp recuperan de verdad ese porcentaje?",
    a: "Nadie puede garantizártelo, y nosotros no lo prometemos: por eso el porcentaje recuperable es un supuesto que pones tú. La forma honesta de decidir es mirar el punto de equilibrio que calcula la página (cuántas sesiones al mes cubren el coste) y juzgar si en tu centro es plausible evitar al menos esas ausencias. Mide tu % real durante unas semanas antes y después si lo pruebas.",
  },
  {
    q: "¿La pérdida calculada es beneficio perdido?",
    a: "No: es ingreso bruto no facturado (huecos × ingreso medio por cita). No descuenta el coste del profesional, materiales ni la posibilidad de rellenar el hueco con lista de espera. Sirve para dimensionar el problema y comparar contra el coste de los recordatorios, no como cifra contable.",
  },
  {
    q: "¿Tengo que dejar mi correo para ver el resultado?",
    a: "No. El resultado completo se ve sin registro y la URL guarda tus números para compartir el cálculo con tu equipo o tu socio.",
  },
];

export default function CalculadoraAusenciasPage() {
  return (
    <div>
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <JsonLd datos={jsonLdCalculadoraAusencias()} />
      <JsonLd datos={jsonLdFaq(FAQ)} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
        Calculadora de ausencias: cuánto te cuestan los huecos de agenda
      </h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-neutral-600">
        Cada cita a la que el paciente no viene y no avisa es un hueco que no factura. Esta
        calculadora pone ese coste en euros al mes y al año con <strong>tus</strong> números —sin
        medias del sector inventadas— y te dice cuántas sesiones tendrías que recuperar para que
        unos recordatorios por WhatsApp o SMS se paguen solos. Sin registro y sin correo.
      </p>
      <noscript>
        <p className="mt-3 max-w-3xl rounded-bloque bg-fondo-suave p-4 text-sm leading-relaxed text-neutral-700">
          Sin JavaScript ves el cálculo del ejemplo (60 citas/semana, 10 % de ausencias, 40 € por
          cita). Activa JavaScript para poner los números de tu centro.
        </p>
      </noscript>
      <div className="mt-6">
        <CalculadoraAusencias />
      </div>

      <section aria-label="Cómo medir tus ausencias reales" className="mt-12 max-w-3xl">
        <h2 className="font-display text-2xl font-bold text-primary">
          Antes de pagar recordatorios: mide tu % real
        </h2>
        <div className="mt-4 space-y-3 leading-relaxed text-neutral-700">
          <p>
            Durante 4 semanas, apunta cada cita agendada y marca solo los huecos que no pudiste
            rellenar (ausencia sin aviso o aviso demasiado tarde). Tu % real es huecos ÷ citas
            agendadas. Las cancelaciones con tiempo que reasignas a otro paciente no son pérdida y
            no deben contar: si las incluyes, inflarás el problema y cualquier herramienta parecerá
            rentable.
          </p>
          <p>
            Con ese % y tu ingreso medio por cita, el punto de equilibrio de arriba te dice si el
            coste de los recordatorios es pequeño frente a tus huecos o si ni recuperándolos todos
            se cubriría. Si compensa, compara qué programas declaran WhatsApp —y si va incluido o es
            un extra— en el{" "}
            <Link href="/recomendador?whatsapp=si" className="font-semibold text-primary-text underline">
              recomendador en 5 preguntas
            </Link>
            , y el coste total por equipo en la{" "}
            <Link href="/calculadora-precio" className="font-semibold text-primary-text underline">
              calculadora de coste real
            </Link>
            . Así{" "}
            <Link href="/metodologia" className="font-semibold text-primary-text underline">
              verificamos cada precio y cada función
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
