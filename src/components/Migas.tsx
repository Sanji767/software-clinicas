import Link from "next/link";

export default function Migas({ migas }: { migas: { nombre: string; ruta: string }[] }) {
  return (
    <nav aria-label="Migas de pan" className="mb-2 flex flex-wrap items-center gap-1.5 text-sm text-neutral-500">
      {migas.map((m, i) => (
        <span key={m.ruta} className="flex items-center gap-1.5">
          {i > 0 && <span aria-hidden className="text-neutral-300">›</span>}
          {i === migas.length - 1 ? (
            <span className="inline-flex min-h-11 items-center font-medium text-primary" aria-current="page">{m.nombre}</span>
          ) : (
            <Link href={m.ruta} className="inline-flex min-h-11 items-center hover:text-primary hover:underline">{m.nombre}</Link>
          )}
        </span>
      ))}
    </nav>
  );
}
