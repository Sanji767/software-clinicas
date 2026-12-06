import type { Metadata } from "next";
import Link from "next/link";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL("https://software-clinicas-one.vercel.app"),
  title: {
    default: "Comparador independiente de software para clínicas y fisioterapia en España",
    template: "%s | SoftwareClínicas",
  },
  description:
    "Compara precios reales por tamaño de equipo, VeriFactu, WhatsApp y cita online de los principales programas de gestión para clínicas y fisioterapia en España.",
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "SoftwareClínicas",
    title: "Comparador independiente de software para clínicas y fisioterapia en España",
    description:
      "Precios verificados en la web oficial de cada fabricante, coste real por equipo y comparaciones X vs Y sin posiciones pagadas.",
  },
  twitter: { card: "summary" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={spaceGrotesk.variable}>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Saltar al contenido
        </a>
        <header className="sticky top-0 z-20 border-b border-borde bg-white/95 shadow-sm backdrop-blur">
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
              <Link href="/guias" className="hover:text-primary">Guías</Link>
            </nav>
          </div>
        </header>
        <main id="contenido" className="mx-auto max-w-6xl px-4 py-10 pb-24 md:pb-10">{children}</main>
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
            <div className="grid gap-8 md:grid-cols-4">
              <div className="md:col-span-2">
                <p className="font-display text-base font-bold text-white">SoftwareClínicas · Comparador independiente</p>
                <p className="mt-2 max-w-md">
                  No vendemos software ni aceptamos pago por mejorar posiciones en las comparativas. Si en el
                  futuro incluimos enlaces de afiliado, estarán señalados como tales. Verifica siempre precios
                  y condiciones en la web oficial de cada fabricante.
                </p>
              </div>
              <div>
                <p className="font-display font-bold text-white">Por especialidad</p>
                <ul className="mt-2 space-y-1.5">
                  <li><Link href="/software-fisioterapia" className="hover:text-white">Fisioterapia</Link></li>
                  <li><Link href="/software-clinicas" className="hover:text-white">Clínicas multi-especialidad</Link></li>
                  <li><Link href="/software-psicologia" className="hover:text-white">Psicología</Link></li>
                  <li><Link href="/software-nutricion" className="hover:text-white">Nutrición</Link></li>
                  <li><Link href="/software-podologia" className="hover:text-white">Podología</Link></li>
                  <li><Link href="/software-fisioterapia-gratis" className="hover:text-white">Fisioterapia gratis</Link></li>
                </ul>
              </div>
              <div>
                <p className="font-display font-bold text-white">Herramientas</p>
                <ul className="mt-2 space-y-1.5">
                  <li><Link href="/calculadora-precio" className="hover:text-white">Calculadora de coste real</Link></li>
                  <li><Link href="/verifactu-clinicas" className="hover:text-white">Software con VeriFactu</Link></li>
                  <li><Link href="/metodologia" className="hover:text-white">Cómo comparamos</Link></li>
                  <li><Link href="/comparar/serenna-vs-tufisio" className="hover:text-white">Serenna vs TUFISIO</Link></li>
                  <li><Link href="/guias" className="hover:text-white">Todas las guías</Link></li>
                  <li><Link href="/guias/como-elegir-software-fisioterapia" className="hover:text-white">Guía: cómo elegir software de fisio</Link></li>
                  <li><Link href="/guias/cuanto-cuesta-software-clinica" className="hover:text-white">Guía: cuánto cuesta un software de clínica</Link></li>
                </ul>
              </div>
            </div>
            <p className="mt-8 border-t border-white/15 pt-4 text-xs">
              Precios verificados en webs oficiales el 6 de diciembre de 2026.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
