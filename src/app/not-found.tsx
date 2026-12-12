import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página no encontrada",
  description: "Esta página no existe en ClinicaSoftware.es. Vuelve a las comparativas por especialidad, la calculadora de coste o las guías.",
  robots: { index: false, follow: true },
};

const RUTAS = [
  { href: "/software-fisioterapia", texto: "Software de fisioterapia", principal: true },
  { href: "/software-clinicas", texto: "Clínicas multi-especialidad" },
  { href: "/software-psicologia", texto: "Psicología" },
  { href: "/software-nutricion", texto: "Nutrición" },
  { href: "/software-podologia", texto: "Podología" },
  { href: "/calculadora-precio", texto: "Calculadora de coste por equipo" },
  { href: "/verifactu-clinicas", texto: "Software que declara VeriFactu" },
  { href: "/guias", texto: "Guías" },
  { href: "/webs-para-clinicas", texto: "Webs para clínicas" },
  { href: "/", texto: "Inicio" },
];

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl py-16 text-center">
      <p className="font-display text-6xl font-bold text-primary">404</p>
      <h1 className="mt-4 text-2xl font-bold text-neutral-900">Esta página no existe</h1>
      <p className="mt-3 leading-relaxed text-neutral-600">
        Puede que el programa haya cambiado de nombre, que la comparación ya no esté disponible o que el
        enlace tenga una errata. Desde aquí llegas a todo lo demás:
      </p>
      <nav aria-label="Rutas principales" className="mt-6 flex flex-wrap justify-center gap-2">
        {RUTAS.map((r) => (
          <Link
            key={r.href}
            href={r.href}
            className={
              r.principal
                ? "inline-flex min-h-11 items-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-mid"
                : "inline-flex min-h-11 items-center rounded-full border border-borde bg-white px-5 py-2.5 text-sm font-medium text-primary hover:border-primary"
            }
          >
            {r.texto}
          </Link>
        ))}
      </nav>
      <p className="mt-6 text-sm leading-relaxed text-neutral-600">
        ¿Buscabas un programa concreto? En la{" "}
        <Link href="/#buscador" className="font-semibold text-primary-text underline">
          portada tienes el buscador
        </Link>{" "}
        con los 28 programas comparados.
      </p>
    </div>
  );
}
