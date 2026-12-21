import TarjetaHerramienta from "@/components/TarjetaHerramienta";
import { compararPrecioEntrada, type Herramienta } from "@/lib/herramientas";

export default function Podio({ lista, ambito }: { lista: Herramienta[]; ambito: string }) {
  // Orden normalizado sin IVA (la cifra mostrada es la oficial); empate
  // a precio, desempate determinista por nombre.
  const conPrecio = [...lista].filter((h) => h.precio_desde !== null).sort(compararPrecioEntrada);
  const top = conPrecio.slice(0, 3);
  if (top.length < 3) return null;
  const etiquetas = ["Precio más bajo", "2ª opción", "3ª opción"];
  return (
    <section className="mb-10">
      <h2 className="sr-only">Respuesta corta: las tres opciones más baratas para {ambito} por precio de entrada</h2>
      <div className="mb-4 rounded-bloque bg-gradient-to-br from-primary to-primary-mid p-5 text-white shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wide text-primary-light">Respuesta corta</p>
        <p className="mt-1 leading-relaxed text-white/95">
          Por precio de entrada verificado (comparado sin IVA), las tres opciones más baratas para {ambito} son{" "}
          <strong>{top[0].herramienta}</strong>, <strong>{top[1].herramienta}</strong> y{" "}
          <strong>{top[2].herramienta}</strong>. El coste real depende de tu equipo: usa la calculadora para
          comparar 1, 3, 5 o 10 profesionales antes de decidir.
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
