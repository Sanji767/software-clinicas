import TarjetaHerramienta from "@/components/TarjetaHerramienta";
import type { Herramienta } from "@/lib/herramientas";

export default function Podio({ lista }: { lista: Herramienta[] }) {
  const conPrecio = [...lista]
    .filter((h) => h.precio_desde !== null)
    .sort((a, b) => (a.precio_desde ?? 0) - (b.precio_desde ?? 0));
  const top = conPrecio.slice(0, 3);
  if (top.length < 3) return null;
  const etiquetas = ["Precio más bajo", "Segunda opción", "Tercera opción"];
  return (
    <section className="mb-10">
      <div className="mb-4 rounded-2xl border border-primary/20 bg-fondo-suave p-5">
        <p className="text-xs font-bold uppercase tracking-wide text-primary-text">Respuesta corta</p>
        <p className="mt-1 leading-relaxed text-neutral-700">
          Por precio de entrada verificado, las tres opciones más baratas son{" "}
          <strong>{top[0].herramienta}</strong>, <strong>{top[1].herramienta}</strong> y{" "}
          <strong>{top[2].herramienta}</strong>. El coste real depende de tu equipo: usa la calculadora para
          comparar 1, 3 o 5 profesionales antes de decidir.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {top.map((h, i) => (
          <div key={h.slug} className={i === 0 ? "md:-mt-2 md:mb-2" : ""}>
            <TarjetaHerramienta h={h} lista={lista} puesto={i + 1} destacado={etiquetas[i]} />
          </div>
        ))}
      </div>
    </section>
  );
}
