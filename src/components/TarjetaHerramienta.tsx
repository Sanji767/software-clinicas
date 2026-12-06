import Link from "next/link";
import { colorSector, esSi, idealPara, insignias, mejorPara, precioFmt, type Herramienta } from "@/lib/herramientas";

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

function Spec({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  const positivo = esSi(valor);
  return (
    <div className={`flex items-center gap-2 rounded-lg px-3 py-2 ${positivo ? "bg-fondo-suave" : "bg-neutral-50"}`}>
      <Icono positivo={positivo} />
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">{etiqueta}</p>
        <p className={`line-clamp-2 text-[13px] font-medium leading-tight ${positivo ? "text-primary-text" : "text-neutral-500"}`}>{valor || "—"}</p>
      </div>
    </div>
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
    <article className="flex flex-col overflow-hidden rounded-2xl border border-borde bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className={`h-1.5 ${color.barra}`} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {puesto !== undefined && (
              <span className="mb-1 inline-block rounded-full bg-primary px-2.5 py-0.5 text-xs font-bold text-white">#{puesto}</span>
            )}
            {destacado && !insignias(h, lista).includes(destacado) && (
              <span className="mb-1 ml-1 inline-block rounded-full bg-acento px-2.5 py-0.5 text-xs font-bold text-white">{destacado}</span>
            )}
            <h3 className="text-lg font-bold text-neutral-900">
              <Link href={`/herramienta/${h.slug}`} className="hover:underline">{h.herramienta}</Link>
            </h3>
            <span className={`mt-1 inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${color.chip}`}>
              {mejorPara(h)}
            </span>
          </div>
          <div className="max-w-[130px] shrink-0 rounded-xl border border-borde bg-fondo-suave px-3 py-2 text-right">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">Desde</p>
            <p className="font-display text-lg font-bold leading-tight text-primary">{precioFmt(h.precio_desde)}</p>
            <p className="text-[11px] leading-tight text-neutral-500">{h.modelo_cobro}</p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {insignias(h, lista).map((b) => (
            <span key={b} className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${ESTILO_BADGE[b] ?? "border-primary/25 bg-white text-primary-text"}`}>{b}</span>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Spec etiqueta="VeriFactu" valor={h.verifactu} />
          <Spec etiqueta="WhatsApp" valor={h.whatsapp} />
          <Spec etiqueta="Cita online" valor={h.cita_online} />
          <Spec etiqueta="Prueba" valor={h.prueba_gratis} />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-neutral-700">
          <strong className="text-neutral-900">Ideal para:</strong> {idealPara(h)}.
        </p>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-neutral-600">{h.precio_texto}</p>
        <div className="mt-auto flex gap-2 pt-4">
          <Link href={`/herramienta/${h.slug}`} className="flex-1 rounded-full bg-primary px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-primary-mid">
            Ver ficha completa
          </Link>
          <Link href={`/alternativas/${h.slug}`} className="rounded-full border border-borde px-4 py-2.5 text-sm font-medium text-primary transition hover:border-primary">
            Comparar
          </Link>
        </div>
        <p className="mt-3 text-[11px] text-neutral-400">Precio verificado en web oficial · {h.fecha_fuente}</p>
      </div>
    </article>
  );
}
