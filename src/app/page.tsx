import Link from "next/link";
import TablaComparativa from "@/components/TablaComparativa";
import { AVISO_PRECIOS, herramientas } from "@/lib/herramientas";

export default function Home() {
  return (
    <div>
      <section className="mb-12 rounded-3xl bg-fondo-suave px-6 py-14 text-center">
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
          19.931 centros autorizados con fisioterapia en España · 24 programas comparados · 276 comparaciones por pares
        </p>
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-bold text-primary">Todas las herramientas, por precio de entrada</h2>
        <TablaComparativa lista={herramientas} />
        <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
      </section>
    </div>
  );
}
