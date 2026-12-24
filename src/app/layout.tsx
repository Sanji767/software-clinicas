import { EMAIL_CONTACTO } from "@/lib/contacto";
import type { Metadata } from "next";
import Link from "next/link";
import { Space_Grotesk } from "next/font/google";
import Header from "@/components/Header";
import { FECHA_VERIFICACION_TEXTO } from "@/lib/herramientas";
import BarraMovil from "@/components/BarraMovil";
import Analitica from "@/components/Analitica";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL("https://clinicasoftware.es"),
  title: {
    default: "Comparador independiente de software para clínicas y fisioterapia en España",
    template: "%s | ClinicaSoftware.es",
  },
  description:
    "Compara precios reales por tamaño de equipo, VeriFactu, WhatsApp y cita online de los principales programas de gestión para clínicas y fisioterapia en España.",
  // Sin title/description aquí: og:title y og:description se derivan del
  // title y la description de cada página (antes todas compartían el
  // mismo texto genérico al compartir enlaces).
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "ClinicaSoftware.es",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={spaceGrotesk.variable}>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:rounded-full focus:bg-primary focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Saltar al contenido
        </a>
        <Analitica />
        <Header />
        <main id="contenido" tabIndex={-1} className="mx-auto max-w-contenido px-4 py-10 pb-24 focus:outline-none md:pb-10">{children}</main>
        <BarraMovil />
        <footer className="bg-primary">
          <div className="mx-auto max-w-contenido px-4 pt-10 pb-24 text-sm leading-relaxed text-primary-light md:pb-10">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
              <div className="sm:col-span-2">
                <p className="flex items-center gap-2.5 font-display text-base font-bold text-white">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10" aria-hidden>
                    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 12h4l2.5-6 4 12L16 12h5" />
                    </svg>
                  </span>
                  ClinicaSoftware.es
                </p>
                <p className="mt-3">
                  Contacto:{" "}
                  <a href={`mailto:${EMAIL_CONTACTO}`} className="inline-flex min-h-11 items-center font-semibold text-white underline">{EMAIL_CONTACTO}</a>
                </p>
                <p className="mt-3 max-w-md">
                  Comparador independiente de software para clínicas y fisioterapia en España. No vendemos
                  software ni aceptamos pago por mejorar posiciones. Si en el futuro incluimos enlaces de
                  afiliado, estarán señalados como tales. Verifica siempre precios y condiciones en la web
                  oficial de cada fabricante.
                </p>
              </div>
              <div>
                <p className="font-display font-bold text-white">Por especialidad</p>
                <ul className="mt-3 space-y-2">
                  <li><Link href="/software-fisioterapia" className="inline-flex min-h-11 items-center py-1 hover:text-white">Fisioterapia</Link></li>
                  <li><Link href="/software-clinicas" className="inline-flex min-h-11 items-center py-1 hover:text-white">Clínicas multi-especialidad</Link></li>
                  <li><Link href="/software-psicologia" className="inline-flex min-h-11 items-center py-1 hover:text-white">Psicología</Link></li>
                  <li><Link href="/software-nutricion" className="inline-flex min-h-11 items-center py-1 hover:text-white">Nutrición</Link></li>
                  <li><Link href="/software-podologia" className="inline-flex min-h-11 items-center py-1 hover:text-white">Podología</Link></li>
                  <li><Link href="/software-fisioterapia-gratis" className="inline-flex min-h-11 items-center py-1 hover:text-white">Fisioterapia gratis</Link></li>
                </ul>
              </div>
              <div>
                <p className="font-display font-bold text-white">Guías</p>
                <ul className="mt-3 space-y-2">
                  <li><Link href="/guias" className="inline-flex min-h-11 items-center py-1 hover:text-white">Todas las guías</Link></li>
                  <li><Link href="/guias/como-elegir-software-fisioterapia" className="inline-flex min-h-11 items-center py-1 hover:text-white">Cómo elegir software de fisio</Link></li>
                  <li><Link href="/guias/cuanto-cuesta-software-clinica" className="inline-flex min-h-11 items-center py-1 hover:text-white">Cuánto cuesta un software de clínica</Link></li>
                  <li><Link href="/guias/verifactu-para-clinicas" className="inline-flex min-h-11 items-center py-1 hover:text-white">VeriFactu para clínicas</Link></li>
                  <li><Link href="/verifactu-clinicas" className="inline-flex min-h-11 items-center py-1 hover:text-white">Software con VeriFactu</Link></li>
                </ul>
              </div>
              <div>
                <p className="font-display font-bold text-white">Herramientas</p>
                <ul className="mt-3 space-y-2">
                  <li><Link href="/recomendador" className="inline-flex min-h-11 items-center py-1 hover:text-white">Recomendador en 5 preguntas</Link></li>
                  <li><Link href="/calculadora-precio" className="inline-flex min-h-11 items-center py-1 hover:text-white">Calculadora de coste real</Link></li>
                  <li><Link href="/calculadora-ausencias" className="inline-flex min-h-11 items-center py-1 hover:text-white">Calculadora de ausencias</Link></li>
                  <li><Link href="/comparador" className="inline-flex min-h-11 items-center py-1 hover:text-white">Comparador libre</Link></li>
                  <li><Link href="/checklist-migracion" className="inline-flex min-h-11 items-center py-1 hover:text-white">Checklist de migración</Link></li>
                  <li><Link href="/plantillas" className="inline-flex min-h-11 items-center py-1 hover:text-white">Plantillas descargables</Link></li>
                  <li><Link href="/webs-para-clinicas" className="inline-flex min-h-11 items-center py-1 hover:text-white">Webs para clínicas</Link></li>
                  <li><Link href="/comparar/serenna-vs-tufisio" className="inline-flex min-h-11 items-center py-1 hover:text-white">Serenna vs TUFISIO</Link></li>
                  <li><Link href="/metodologia" className="inline-flex min-h-11 items-center py-1 hover:text-white">Cómo comparamos</Link></li>
                  <li><Link href="/insignia-precio-verificado" className="inline-flex min-h-11 items-center py-1 hover:text-white">Insignia de precio verificado</Link></li>
                </ul>
              </div>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5 text-xs">
              <p>Precios verificados en webs oficiales el {FECHA_VERIFICACION_TEXTO}.</p>
              <nav className="flex flex-wrap gap-x-4 gap-y-1" aria-label="Legal">
                <Link href="/quienes-somos" className="inline-flex min-h-11 items-center py-1 hover:text-white">Quiénes somos</Link>
                <Link href="/contacto" className="inline-flex min-h-11 items-center py-1 hover:text-white">Contacto</Link>
                <Link href="/aviso-legal" className="inline-flex min-h-11 items-center py-1 hover:text-white">Aviso legal</Link>
                <Link href="/privacidad" className="inline-flex min-h-11 items-center py-1 hover:text-white">Privacidad</Link>
                <Link href="/cookies" className="inline-flex min-h-11 items-center py-1 hover:text-white">Cookies</Link>
              </nav>
              <p>28 programas · Comparaciones con análisis propio · Sin posiciones pagadas</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
