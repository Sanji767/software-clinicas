import Link from "next/link";
import logos from "@/data/logos.json";
import SelloVerificacion from "@/components/SelloVerificacion";
import { colorSector, idealPara, iniciales, insignias, mejorPara, precioFmt, tieneFuncion, type Herramienta } from "@/lib/herramientas";

const LOGOS = logos as Record<string, string>;

function Icono({ positivo }: { positivo: boolean }) {
  return positivo ? (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-primary-mid" fill="currentColor" aria-hidden>
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-neutral-300" fill="currentColor" aria-hidden>
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
    </svg>
  );
}

function Fila({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  const positivo = tieneFuncion(valor);
  return (
    <li className="flex items-baseline gap-2 py-1.5">
      <span className="translate-y-0.5"><Icono positivo={positivo} /></span>
      <span className="text-sm text-neutral-500">{etiqueta}:</span>
      <span className={`text-sm ${positivo ? "font-medium text-neutral-800" : "text-neutral-500"}`}>{valor || "—"}</span>
    </li>
  );
}

const ESTILO_BADGE: Record<string, string> = {
  "Precio más bajo": "border-acento/40 bg-acento-suave text-amber-800",
  "Plan gratis": "border-acento/40 bg-acento-suave text-amber-800",
  "Precio publicado": "border-primary/25 bg-white text-primary-text",
  VeriFactu: "border-sky-200 bg-sky-50 text-sky-700",
  "Por clínica": "border-teal-200 bg-teal-50 text-teal-700",
  "Prueba 30 días": "border-violet-200 bg-violet-50 text-violet-700",
};

export default function TarjetaHerramienta({
  h,
  lista,
  puesto,
  destacado,
}: {
  h: Herramienta;
  lista: Herramienta[];
  puesto?: number;
  destacado?: string;
}) {
  const color = colorSector(h.sector_principal);
  return (
    <article className="flex min-w-0 max-w-full flex-col rounded-3xl bg-white p-5 sm:p-6 shadow-[0_2px_16px_rgba(22,51,0,0.07)] ring-1 ring-neutral-100 transition hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(22,51,0,0.12)]">
      <div className="flex items-start gap-3.5">
        {LOGOS[h.slug] ? (
          <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white ring-1 ring-neutral-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGOS[h.slug]} alt={`Logo de ${h.herramienta}`} width={40} height={40} className="h-10 w-10 object-contain" loading="lazy" decoding="async" />
          </span>
        ) : (
          <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display text-base font-bold text-white ${color.avatar}`} aria-hidden>
            {iniciales(h.herramienta)}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {puesto !== undefined && (
              <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-bold text-white">#{puesto}</span>
            )}
            {destacado && !insignias(h, lista).includes(destacado) && (
              <span className="whitespace-nowrap rounded-full bg-acento px-2.5 py-0.5 text-xs font-bold text-primary">{destacado}</span>
            )}
          </div>
          <h3 className="mt-0.5 truncate text-xl font-bold text-neutral-900">
            <Link href={`/herramienta/${h.slug}`} className="inline-flex min-h-11 items-center hover:underline">{h.herramienta}</Link>
          </h3>
          <span className={`mt-1 inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${color.chip}`}>
            {mejorPara(h)}
          </span>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">Desde</p>
          <p className="whitespace-nowrap font-display text-xl font-bold leading-none text-primary sm:text-2xl">{precioFmt(h.precio_desde)}</p>
          <p className="ml-auto mt-1 max-w-[120px] text-[11px] leading-tight text-neutral-500">{h.modelo_cobro}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {insignias(h, lista).map((b) => (
          <span key={b} className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${ESTILO_BADGE[b] ?? "border-primary/25 bg-white text-primary-text"}`}>{b}</span>
        ))}
      </div>

      <ul className="mt-3 divide-y divide-neutral-100">
        <Fila etiqueta="VeriFactu" valor={h.verifactu} />
        <Fila etiqueta="WhatsApp" valor={h.whatsapp} />
        <Fila etiqueta="Cita online" valor={h.cita_online} />
        <Fila etiqueta="Prueba" valor={h.prueba_gratis} />
      </ul>

      <p className="mt-3 rounded-2xl bg-fondo-suave px-4 py-3 text-sm leading-relaxed text-neutral-700">
        <strong className="text-primary-text">Ideal para:</strong> {idealPara(h)}.
      </p>
      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-500">{h.precio_texto}</p>

      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        <Link href={`/herramienta/${h.slug}`} aria-label={`Ver ficha completa de ${h.herramienta}`} className="flex min-h-11 flex-1 items-center justify-center rounded-full bg-primary px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-primary-mid">
          Ver ficha completa
        </Link>
        <Link href={`/alternativas/${h.slug}`} aria-label={`Comparar ${h.herramienta} con sus alternativas`} className="flex min-h-11 items-center rounded-full px-4 py-3 text-sm font-medium text-primary ring-1 ring-neutral-200 transition hover:ring-primary">
          Comparar
        </Link>
        <a href={`/go/${h.slug}`} target="_blank" rel="noopener" aria-label={`Visitar la web oficial de ${h.herramienta} (enlace directo, sin afiliación)`} className="flex min-h-11 items-center rounded-full px-4 py-3 text-sm font-medium text-primary ring-1 ring-neutral-200 transition hover:ring-primary">
          Web oficial ↗
        </a>
      </div>
      <div className="mt-3"><SelloVerificacion fecha={h.fecha_fuente} /></div>
    </article>
  );
}
