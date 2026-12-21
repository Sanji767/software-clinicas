"use client";

import { useState } from "react";

export interface ProgramaInsignia {
  slug: string;
  nombre: string;
  /** Fecha de verificación corta, p. ej. «12 dic 2026». */
  fechaCorta: string;
  /** false = el fabricante no publica precio: la insignia no afirma precio. */
  conPrecio: boolean;
}

const BASE = "https://clinicasoftware.es";

// Insignia como enlace con estilos en línea: sin imagen externa, sin
// JavaScript, sin cookies y sin seguimiento. Quien la pega no carga
// nada desde nuestro servidor.
function codigoInsignia(p: ProgramaInsignia): string {
  const texto = p.conPrecio
    ? `✓ Precio verificado en ClinicaSoftware.es · ${p.fechaCorta}`
    : `Ficha revisada en ClinicaSoftware.es · precio no publicado · ${p.fechaCorta}`;
  return `<a href="${BASE}/herramienta/${p.slug}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border:1px solid #163300;border-radius:999px;background:#f4f7f2;color:#1b5e20;font:600 13px/1.4 system-ui,sans-serif;text-decoration:none">${texto}</a>`;
}

// Tarjeta-enlace a la calculadora. No ofrecemos iframe: el sitio envía
// cabeceras anti-clickjacking (frame-ancestors 'self') y no las
// relajamos para incrustar; el enlace con estilos logra lo mismo sin
// cargar nada de terceros en la página de quien lo pega.
const CODIGO_CALCULADORA = `<a href="${BASE}/calculadora-precio" style="display:block;max-width:420px;padding:16px 18px;border:1px solid #dce8dc;border-radius:16px;background:#f4f7f2;color:#163300;font:400 15px/1.5 system-ui,sans-serif;text-decoration:none"><strong>Calculadora de coste real de software para clínicas</strong><br>Cuánto cuesta cada programa según tu equipo (1, 3, 5 o 10 profesionales), con precios verificados en la web oficial de cada fabricante. ClinicaSoftware.es</a>`;

function BloqueCodigo({
  id,
  etiqueta,
  codigo,
}: {
  id: string;
  etiqueta: string;
  codigo: string;
}) {
  const [copiado, setCopiado] = useState(false);
  async function copiar() {
    try {
      await navigator.clipboard.writeText(codigo);
      setCopiado(true);
    } catch {
      const campo = document.getElementById(id) as HTMLTextAreaElement | null;
      campo?.select();
      setCopiado(false);
    }
  }
  return (
    <div className="mt-4">
      <label htmlFor={id} className="text-sm font-semibold text-primary">
        {etiqueta}
      </label>
      <textarea
        id={id}
        readOnly
        rows={4}
        value={codigo}
        onFocus={(e) => e.currentTarget.select()}
        className="mt-2 w-full rounded-control border border-borde bg-white p-3 font-mono text-xs leading-relaxed text-neutral-700"
      />
      <button
        type="button"
        onClick={copiar}
        className="mt-2 inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-white"
      >
        {copiado ? "Copiado ✓" : "Copiar código"}
      </button>
      <span aria-live="polite" className="sr-only">
        {copiado ? "Código copiado al portapapeles" : ""}
      </span>
    </div>
  );
}

export default function InsigniaGenerador({
  programas,
}: {
  programas: ProgramaInsignia[];
}) {
  // Por defecto, el primer programa con precio publicado: la vista previa
  // inicial muestra la insignia tal como la usaría la mayoría.
  const [slug, setSlug] = useState(
    programas.find((p) => p.conPrecio)?.slug ?? programas[0]?.slug ?? "",
  );
  const programa = programas.find((p) => p.slug === slug) ?? programas[0];
  if (!programa) return null;
  const textoVista = programa.conPrecio
    ? `✓ Precio verificado en ClinicaSoftware.es · ${programa.fechaCorta}`
    : `Ficha revisada en ClinicaSoftware.es · precio no publicado · ${programa.fechaCorta}`;
  return (
    <div>
      <section
        aria-labelledby="insignia-fabricantes"
        className="rounded-bloque border border-borde bg-white p-5"
      >
        <h2 id="insignia-fabricantes" className="font-display text-lg font-bold text-primary">
          Para fabricantes: insignia de tu ficha
        </h2>
        <p className="mt-2 leading-relaxed text-neutral-700">
          Elige tu programa y pega el código donde quieras (tu página de precios, tu pie de
          página, tu blog). La insignia enlaza a tu ficha, donde constan el precio que
          comprobamos en tu web oficial, la fecha y el historial de cambios.
        </p>
        <label htmlFor="insignia-programa" className="mt-4 block text-sm font-semibold text-primary">
          Programa
        </label>
        <select
          id="insignia-programa"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          className="mt-2 min-h-11 w-full rounded-control border border-borde bg-white px-3 text-base text-neutral-800 sm:max-w-sm"
        >
          {programas.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.nombre}
              {p.conPrecio ? "" : " (sin precio publicado)"}
            </option>
          ))}
        </select>
        <p className="mt-4 text-sm font-semibold text-primary">Vista previa</p>
        <p className="mt-2">
          <a
            href={`/herramienta/${programa.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-primary bg-fondo-suave px-3.5 py-2 text-[13px] font-semibold leading-tight text-primary-text no-underline"
          >
            {textoVista}
          </a>
        </p>
        <BloqueCodigo
          id="insignia-codigo"
          etiqueta={`Código HTML de la insignia de ${programa.nombre}`}
          codigo={codigoInsignia(programa)}
        />
      </section>

      <section
        aria-labelledby="insignia-calculadora"
        className="mt-6 rounded-bloque border border-borde bg-white p-5"
      >
        <h2 id="insignia-calculadora" className="font-display text-lg font-bold text-primary">
          Para blogs y colegios: tarjeta de la calculadora
        </h2>
        <p className="mt-2 leading-relaxed text-neutral-700">
          Si escribes para clínicas o colegiados que abren centro, esta tarjeta enlaza a la
          calculadora de coste real por tamaño de equipo. Es un enlace con estilos: no carga
          scripts, imágenes ni cookies en tu página.
        </p>
        <p className="mt-4 text-sm font-semibold text-primary">Vista previa</p>
        <a
          href="/calculadora-precio"
          className="mt-2 block max-w-[420px] rounded-bloque border border-borde bg-fondo-suave p-4 leading-relaxed text-primary no-underline"
        >
          <strong>Calculadora de coste real de software para clínicas</strong>
          <br />
          Cuánto cuesta cada programa según tu equipo (1, 3, 5 o 10 profesionales), con precios
          verificados en la web oficial de cada fabricante. ClinicaSoftware.es
        </a>
        <BloqueCodigo
          id="calculadora-codigo"
          etiqueta="Código HTML de la tarjeta de la calculadora"
          codigo={CODIGO_CALCULADORA}
        />
      </section>
    </div>
  );
}
