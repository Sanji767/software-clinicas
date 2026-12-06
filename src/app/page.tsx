import Link from "next/link";
import ListaComparativa from "@/components/ListaComparativa";
import Podio from "@/components/Podio";
import { AVISO_PRECIOS, herramientas, porSector } from "@/lib/herramientas";

export default function Home() {
  const fisio = porSector("Fisioterapia");
  const escalera = [...herramientas]
    .filter((h) => h.precio_desde !== null)
    .sort((a, b) => (a.precio_desde ?? 0) - (b.precio_desde ?? 0))
    .slice(0, 8);
  const maxAnual = Math.max(...escalera.map((h) => (h.precio_desde ?? 0) * 12));
  return (
    <div>
      <section className="mb-10 rounded-3xl bg-fondo-suave px-6 py-12 text-center">
        <p className="mx-auto mb-4 inline-block rounded-full border border-primary/20 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wide text-primary-text">
          Independiente · Precios verificados el 6 de diciembre de 2026
        </p>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-primary sm:text-5xl">
          El comparador independiente de software para clínicas y fisioterapia
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-neutral-600">
          Los fabricantes se ponen primeros en sus propias comparativas. Aquí comparamos {herramientas.length}{" "}
          programas con el coste real según el tamaño de tu equipo, VeriFactu verificado en la web oficial de
          cada uno y sin vender posiciones.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/software-fisioterapia" className="rounded-full bg-primary px-7 py-3 font-semibold text-white hover:bg-primary-mid">
            Comparar software de fisioterapia
          </Link>
          <Link href="/calculadora-precio" className="rounded-full border border-primary/30 bg-white px-7 py-3 font-semibold text-primary hover:border-primary">
            Calcular mi coste real
          </Link>
        </div>
        <p className="mt-6 text-sm text-neutral-500">
          19.931 centros autorizados con fisioterapia en España · {herramientas.length} programas comparados · 276 comparaciones por pares
        </p>
      </section>

      <Podio lista={fisio} />

      <section className="mb-10 rounded-2xl border border-borde bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-primary">Escalera de precios: coste anual de entrada</h2>
        <p className="mt-1 text-sm text-neutral-500">Precio de entrada × 12 meses, sin IVA salvo indicación. Verificado el 6 de diciembre de 2026.</p>
        <div className="mt-4 space-y-2">
          {escalera.map((h) => {
            const anual = (h.precio_desde ?? 0) * 12;
            return (
              <div key={h.slug} className="flex items-center gap-3 text-sm">
                <span className="w-24 shrink-0 truncate font-medium text-neutral-700 sm:w-36">{h.herramienta}</span>
                <div className="h-4 flex-1 rounded-full bg-fondo-suave">
                  <div className="h-4 rounded-full bg-primary-mid" style={{ width: `${Math.max(4, (anual / maxAnual) * 100)}%` }} />
                </div>
                <span className="w-20 shrink-0 text-right font-semibold text-primary sm:w-24">{anual.toLocaleString("es-ES", { maximumFractionDigits: 0 })} €/año</span>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold text-primary">Todas las herramientas, por precio de entrada</h2>
        <ListaComparativa lista={herramientas} />
        <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
      </section>

      <section className="mt-10 rounded-2xl bg-primary p-6 text-primary-light">
        <h2 className="text-xl font-bold text-white">Cómo comparamos</h2>
        <p className="mt-2 max-w-2xl leading-relaxed">
          Precios verificados en la web oficial de cada fabricante, sin posiciones pagadas y con la fecha de
          verificación en cada ficha. Si un fabricante no publica su precio, lo decimos en lugar de inventarlo.
        </p>
        <Link href="/metodologia" className="mt-4 inline-block rounded-full bg-white px-5 py-2 text-sm font-semibold text-primary">
          Ver metodología y fuentes
        </Link>
      </section>
    </div>
  );
}
