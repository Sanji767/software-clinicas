import type { Metadata } from "next";
import Link from "next/link";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Comparador independiente de software para clínicas y fisioterapia en España",
  description:
    "Compara precios reales por tamaño de equipo, VeriFactu, WhatsApp y cita online de los principales programas de gestión para clínicas y fisioterapia en España.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={spaceGrotesk.variable}>
      <body>
        <header className="border-b border-borde bg-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 md:py-4">
            <Link href="/" className="font-display text-lg font-bold tracking-tight text-primary">
              Software<span className="text-primary-mid">Clínicas</span>
            </Link>
            <nav className="-mx-4 flex w-full flex-nowrap gap-5 overflow-x-auto whitespace-nowrap px-4 pb-1 text-sm font-medium text-neutral-600 md:mx-0 md:w-auto md:flex-wrap md:overflow-visible md:px-0 md:pb-0">
              <Link href="/software-fisioterapia" className="hover:text-primary">Fisioterapia</Link>
              <Link href="/software-clinicas" className="hover:text-primary">Clínicas</Link>
              <Link href="/software-psicologia" className="hover:text-primary">Psicología</Link>
              <Link href="/calculadora-precio" className="hover:text-primary">Calculadora de precio</Link>
              <Link href="/verifactu-clinicas" className="hover:text-primary">VeriFactu</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-10 pb-24 md:pb-10">{children}</main>
        <div className="fixed inset-x-0 bottom-0 z-10 border-t border-borde bg-white/95 px-4 py-2 backdrop-blur md:hidden">
          <div className="mx-auto flex max-w-md gap-2">
            <Link href="/software-fisioterapia" className="flex-1 rounded-full bg-primary px-3 py-2.5 text-center text-sm font-semibold text-white">
              Comparar fisio
            </Link>
            <Link href="/calculadora-precio" className="flex-1 rounded-full border border-primary/30 px-3 py-2.5 text-center text-sm font-semibold text-primary">
              Calculadora
            </Link>
          </div>
        </div>
        <footer className="bg-primary">
          <div className="mx-auto max-w-6xl px-4 pt-10 pb-24 text-sm leading-relaxed text-primary-light md:pb-10">
            <p className="font-display text-base font-bold text-white">Comparador independiente</p>
            <p className="mt-2 max-w-2xl">
              No vendemos software ni aceptamos pago por mejorar posiciones en las comparativas. Si en el
              futuro incluimos enlaces de afiliado, estarán señalados como tales. Verifica siempre precios
              y condiciones en la web oficial de cada fabricante.
            </p>
            <p className="mt-4 text-xs">
              Precios verificados en webs oficiales el 6 de diciembre de 2026.{" "}
              <Link href="/metodologia" className="font-semibold text-white underline">
                Cómo comparamos
              </Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
