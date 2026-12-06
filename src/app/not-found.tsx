import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl py-16 text-center">
      <p className="font-display text-6xl font-bold text-primary">404</p>
      <h1 className="mt-4 text-2xl font-bold text-neutral-900">Esta página no existe</h1>
      <p className="mt-3 leading-relaxed text-neutral-600">
        Puede que la herramienta haya cambiado de nombre o que la comparación ya no esté disponible. Estas
        son las rutas que más se usan:
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Link href="/software-fisioterapia" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-mid">
          Software de fisioterapia
        </Link>
        <Link href="/calculadora-precio" className="rounded-full border border-borde px-5 py-2.5 text-sm font-medium text-primary hover:border-primary">
          Calculadora de precio
        </Link>
        <Link href="/" className="rounded-full border border-borde px-5 py-2.5 text-sm font-medium text-primary hover:border-primary">
          Inicio
        </Link>
      </div>
    </div>
  );
}
