import Link from "next/link";
import TablaComparativa from "@/components/TablaComparativa";
import { AVISO_PRECIOS, herramientas } from "@/lib/herramientas";

export default function Home() {
  return (
    <div>
      <section className="mb-10 text-center">
        <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-neutral-900">
          El comparador independiente de software para clínicas y fisioterapia
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-600">
          Los fabricantes se ponen primeros en sus propias comparativas. Aquí comparamos {herramientas.length}{" "}
          programas con el coste real según el tamaño de tu equipo, VeriFactu verificado y sin vender posiciones.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/software-fisioterapia" className="rounded-full bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800">
            Comparar software de fisioterapia
          </Link>
          <Link href="/calculadora-precio" className="rounded-full border border-neutral-300 bg-white px-6 py-3 font-semibold text-neutral-800 hover:border-emerald-600">
            Calcular mi coste real
          </Link>
        </div>
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-bold text-neutral-900">Todas las herramientas, por precio de entrada</h2>
        <TablaComparativa lista={herramientas} />
        <p className="mt-4 text-xs leading-relaxed text-neutral-500">{AVISO_PRECIOS}</p>
      </section>
    </div>
  );
}
