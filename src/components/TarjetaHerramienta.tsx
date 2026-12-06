import Link from "next/link";
import { esSi, insignias, mejorPara, precioFmt, type Herramienta } from "@/lib/herramientas";

function Spec({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  const positivo = esSi(valor);
  return (
    <div className="rounded-lg bg-fondo-suave px-3 py-2">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">{etiqueta}</p>
      <p className={`mt-0.5 text-sm font-medium ${positivo ? "text-primary-text" : "text-neutral-600"}`}>{valor || "—"}</p>
    </div>
  );
}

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
  return (
    <article className="flex flex-col rounded-2xl border border-borde bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          {puesto !== undefined && (
            <span className="mb-1 inline-block rounded-full bg-primary px-2.5 py-0.5 text-xs font-bold text-white">#{puesto}</span>
          )}
          {destacado && (
            <span className="mb-1 ml-1 inline-block rounded-full bg-primary-light px-2.5 py-0.5 text-xs font-bold text-primary">{destacado}</span>
          )}
          <h3 className="text-lg font-bold text-neutral-900">
            <Link href={`/herramienta/${h.slug}`} className="hover:underline">{h.herramienta}</Link>
          </h3>
          <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">Mejor para: {mejorPara(h)}</p>
        </div>
        <div className="max-w-[130px] shrink-0 rounded-xl border border-borde px-3 py-2 text-right">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">Desde</p>
          <p className="font-display text-lg font-bold leading-tight text-primary">{precioFmt(h.precio_desde)}</p>
          <p className="text-[11px] leading-tight text-neutral-500">{h.modelo_cobro}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {insignias(h, lista).map((b) => (
          <span key={b} className="rounded-full border border-primary/25 bg-white px-2.5 py-0.5 text-xs font-medium text-primary-text">{b}</span>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Spec etiqueta="VeriFactu" valor={h.verifactu} />
        <Spec etiqueta="WhatsApp" valor={h.whatsapp} />
        <Spec etiqueta="Cita online" valor={h.cita_online} />
        <Spec etiqueta="Prueba" valor={h.prueba_gratis} />
      </div>
      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-600">{h.precio_texto}</p>
      <div className="mt-auto flex gap-2 pt-4">
        <Link href={`/herramienta/${h.slug}`} className="flex-1 rounded-full bg-primary px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-primary-mid">
          Ver ficha completa
        </Link>
        <Link href={`/alternativas/${h.slug}`} className="rounded-full border border-borde px-4 py-2.5 text-sm font-medium text-primary hover:border-primary">
          Comparar
        </Link>
      </div>
      <p className="mt-3 text-[11px] text-neutral-400">Precio verificado en web oficial · {h.fecha_fuente}</p>
    </article>
  );
}
