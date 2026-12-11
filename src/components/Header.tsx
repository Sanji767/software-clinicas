"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FECHA_VERIFICACION_TEXTO } from "@/lib/herramientas";

const ENLACES = [
  { href: "/software-fisioterapia", texto: "Fisioterapia" },
  { href: "/software-clinicas", texto: "Clínicas" },
  { href: "/software-psicologia", texto: "Psicología" },
  { href: "/verifactu-clinicas", texto: "VeriFactu" },
  { href: "/guias", texto: "Guías" },
  { href: "/webs-para-clinicas", texto: "Webs para clínicas" },
];

function LogoMarca() {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-mid to-primary text-white shadow-sm" aria-hidden>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h4l2.5-6 4 12L16 12h5" />
      </svg>
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);
  const botonMenu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const alPulsar = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAbierto(false);
        botonMenu.current?.focus();
      }
    };
    document.addEventListener("keydown", alPulsar);
    return () => document.removeEventListener("keydown", alPulsar);
  }, [abierto]);
  const activo = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-20">
      <div className="bg-primary px-4 py-1.5 text-center text-xs font-medium leading-snug tracking-wide text-primary-light">
        Comparador independiente · Precios verificados en webs oficiales el {FECHA_VERIFICACION_TEXTO} · Sin posiciones pagadas
      </div>
      <div className="border-b border-borde bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className="flex min-h-11 items-center gap-2.5" aria-label="ClinicaSoftware.es, inicio">
            <LogoMarca />
            <span className="font-display text-lg font-bold tracking-tight text-primary">
              Clinica<span className="text-primary-mid">Software</span>.es
            </span>
          </Link>
          <nav className="hidden items-center gap-1 text-sm font-medium text-neutral-600 md:flex" aria-label="Principal">
            {ENLACES.map((e) => (
              <Link
                key={e.href}
                href={e.href}
                aria-current={activo(e.href) ? "page" : undefined}
                className={
                  activo(e.href)
                    ? "inline-flex min-h-11 items-center rounded-full bg-fondo-suave px-3.5 py-2 font-semibold text-primary"
                    : "inline-flex min-h-11 items-center rounded-full px-3.5 py-2 transition hover:bg-neutral-50 hover:text-primary"
                }
              >
                {e.texto}
              </Link>
            ))}
            <Link
              href="/calculadora-precio"
              className="ml-2 inline-flex min-h-11 items-center rounded-full bg-acento px-4 py-2 font-semibold text-primary shadow-sm transition hover:brightness-105"
            >
              Calculadora de precio
            </Link>
          </nav>
          <Link
            href="/#buscador"
            aria-label="Buscar programas o especialidades"
            className="ml-auto flex h-11 w-11 items-center justify-center rounded-xl text-primary ring-1 ring-neutral-200 transition hover:bg-fondo-suave md:ml-2"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.8-3.8" />
            </svg>
          </Link>
          <button
            ref={botonMenu}
            type="button"
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            className="flex h-11 w-11 items-center justify-center rounded-xl text-primary ring-1 ring-neutral-200 md:hidden"
          >
            {abierto ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            )}
          </button>
        </div>
        {abierto && (
          <nav id="menu-movil" className="border-t border-neutral-100 px-4 py-3 md:hidden" aria-label="Menú móvil">
            <ul className="space-y-1 text-sm font-medium text-neutral-700">
              {ENLACES.map((e) => (
                <li key={e.href}>
                  <Link
                    href={e.href}
                    onClick={() => setAbierto(false)}
                    aria-current={activo(e.href) ? "page" : undefined}
                    className={
                      activo(e.href)
                        ? "flex min-h-11 items-center rounded-xl bg-fondo-suave px-4 py-2.5 font-semibold text-primary"
                        : "flex min-h-11 items-center rounded-xl px-4 py-2.5 transition hover:bg-neutral-50"
                    }
                  >
                    {e.texto}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/calculadora-precio"
                  onClick={() => setAbierto(false)}
                  className="flex min-h-11 items-center justify-center rounded-xl bg-acento px-4 py-3 text-center font-semibold text-primary"
                >
                  Calculadora de precio
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
