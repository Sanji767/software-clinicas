import type { Metadata } from "next";
import { herramientas } from "@/lib/herramientas";

export const metadata: Metadata = {
  title: "Cómo comparamos: metodología y fuentes verificadas",
  description:
    "Metodología del comparador independiente: precios verificados en la web oficial de cada fabricante, sin posiciones pagadas y con fecha de verificación en cada ficha.",
};

export default function Metodologia() {
  return (
    <article className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold tracking-tight text-primary">Cómo comparamos</h1>
      <div className="mt-4 space-y-4 leading-relaxed text-neutral-700">
        <p>
          Somos un comparador independiente: no vendemos software y ningún fabricante paga por mejorar su
          posición en nuestras comparativas. Si en el futuro incluimos enlaces de afiliado o inclusiones
          patrocinadas, irán señalados como tales y nunca cambiarán el orden, que es por precio de entrada
          verificado salvo que indiques otro criterio.
        </p>
        <h2 className="pt-2 text-xl font-bold text-primary">De dónde salen los datos</h2>
        <p>
          Cada precio y función de esta web se verificó en la página oficial de precios o funcionalidades de
          cada fabricante el 6 de diciembre de 2026. En cada ficha indicamos la fuente y la fecha. Cuando un
          fabricante no publica su precio, lo decimos tal cual («no publicado») en lugar de mostrar una
          estimación de terceros.
        </p>
        <h2 className="pt-2 text-xl font-bold text-primary">Cómo calculamos el coste real</h2>
        <p>
          El precio de entrada no es el coste de tu clínica. En los modelos por profesional multiplicamos el
          precio de entrada por el número de profesionales; en modelos por plan o por clínica lo mantenemos.
          Es una estimación orientativa: los planes superiores, extras como WhatsApp o IA y el IVA pueden
          cambiar el coste final. Confirma siempre el precio en la web oficial antes de contratar.
        </p>
        <h2 className="pt-2 text-xl font-bold text-primary">Correcciones</h2>
        <p>
          Si eres un fabricante y detectas un dato inexacto, escríbenos: corregir hechos es gratis y no
          requiere ningún acuerdo comercial. Las correcciones se aplican con nueva fecha de verificación.
        </p>
      </div>
      <h2 className="mt-8 text-xl font-bold text-primary">Fuentes consultadas (6 de diciembre de 2026)</h2>
      <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-neutral-600">
        {herramientas.map((h) => (
          <li key={h.slug}>
            {h.herramienta}: {h.fuente_secundaria}
          </li>
        ))}
      </ol>
    </article>
  );
}
