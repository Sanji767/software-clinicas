"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";

export interface EntradaBuscador {
  nombre: string;
  detalle: string;
  href: string;
}

const normalizar = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

/** Buscador del hero: programas y especialidades, sin servidor. */
export default function BuscadorHero({ entradas }: { entradas: EntradaBuscador[] }) {
  const router = useRouter();
  const [texto, setTexto] = useState("");
  const [abierto, setAbierto] = useState(false);
  const contenedor = useRef<HTMLDivElement>(null);

  const resultados = useMemo(() => {
    const q = normalizar(texto.trim());
    if (!q) return [];
    return entradas
      .filter((e) => normalizar(`${e.nombre} ${e.detalle}`).includes(q))
      .slice(0, 6);
  }, [texto, entradas]);

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    if (resultados.length > 0) {
      router.push(resultados[0].href);
    } else {
      router.push("/software-fisioterapia");
    }
  };

  return (
    <div ref={contenedor} className="relative">
      <form
        onSubmit={enviar}
        role="search"
        className="flex items-center gap-2 rounded-full bg-white p-1.5 shadow-lg"
      >
        <label htmlFor="buscador-hero" className="sr-only">
          Busca un programa o especialidad
        </label>
        <svg
          viewBox="0 0 24 24"
          className="ml-3 h-5 w-5 shrink-0 text-neutral-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          aria-hidden
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.8-3.8" />
        </svg>
        <input
          id="buscador-hero"
          type="search"
          value={texto}
          onChange={(e) => {
            setTexto(e.target.value);
            setAbierto(true);
          }}
          onFocus={() => setAbierto(true)}
          onBlur={() => window.setTimeout(() => setAbierto(false), 150)}
          placeholder="Busca un programa o especialidad"
          autoComplete="off"
          className="min-h-11 min-w-0 flex-1 rounded-full bg-transparent px-4 text-base text-neutral-900 placeholder:text-neutral-500 focus:outline-none"
        />
        <button
          type="submit"
          className="min-h-11 shrink-0 rounded-full bg-acento px-5 py-2.5 font-semibold text-primary transition hover:brightness-105"
        >
          Comparar
        </button>
      </form>
      {abierto && texto.trim() && (
        <ul
          className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-3xl bg-white text-left shadow-xl ring-1 ring-neutral-100"
          aria-label="Resultados de búsqueda"
        >
          {resultados.length === 0 ? (
            <li className="px-5 py-4 text-sm text-neutral-600">
              Sin resultados para «{texto.trim()}». Prueba con una especialidad o mira la{" "}
              <Link href="/software-fisioterapia" className="font-semibold text-primary-text underline">
                comparativa de fisioterapia
              </Link>
              .
            </li>
          ) : (
            resultados.map((r) => (
              <li key={r.href + r.nombre}>
                <Link
                  href={r.href}
                  className="flex min-h-11 items-center justify-between gap-3 px-5 py-3 transition hover:bg-fondo-suave"
                >
                  <span className="font-display font-bold text-neutral-900">{r.nombre}</span>
                  <span className="shrink-0 text-xs font-medium text-neutral-500">{r.detalle}</span>
                </Link>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
