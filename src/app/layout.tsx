import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Comparador independiente de software para clínicas y fisioterapia en España",
  description:
    "Compara precios reales por tamaño de equipo, VeriFactu, WhatsApp y cita online de los principales programas de gestión para clínicas y fisioterapia en España.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="border-b border-neutral-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
            <Link href="/" className="text-lg font-bold tracking-tight text-neutral-900">
              Software<span className="text-emerald-700">Clínicas</span>
            </Link>
            <nav className="flex flex-wrap gap-4 text-sm font-medium text-neutral-600">
              <Link href="/software-fisioterapia" className="hover:text-emerald-700">Fisioterapia</Link>
              <Link href="/software-clinicas" className="hover:text-emerald-700">Clínicas</Link>
              <Link href="/calculadora-precio" className="hover:text-emerald-700">Calculadora de precio</Link>
              <Link href="/verifactu-clinicas" className="hover:text-emerald-700">VeriFactu</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>
        <footer className="border-t border-neutral-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-8 text-sm leading-relaxed text-neutral-500">
            <p className="font-semibold text-neutral-700">Comparador independiente</p>
            <p>
              No vendemos software ni aceptamos pago por mejorar posiciones en las comparativas. Si en el
              futuro incluimos enlaces de afiliado, estarán señalados como tales. Verifica siempre precios
              y condiciones en la web oficial de cada fabricante.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
