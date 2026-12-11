import { fechaFmt } from "@/lib/herramientas";

/**
 * Sello de verificación reutilizable: hace visible nuestro diferenciador
 * (precio comprobado en la web oficial del fabricante, con fecha).
 * Variante "claro" para fondos oscuros (hero), "normal" para tarjetas/fichas.
 */
export default function SelloVerificacion({
  fecha,
  texto = "Precio verificado en web oficial",
  variante = "normal",
  className = "",
}: {
  /** Fecha ISO de verificación (fecha_fuente). */
  fecha: string;
  texto?: string;
  variante?: "normal" | "claro" | "destacado";
  className?: string;
}) {
  const estilos =
    variante === "claro"
      ? "border-white/30 bg-white/10 text-primary-light"
      : variante === "destacado"
        ? "border-primary/25 bg-fondo-suave text-primary-text"
        : "border-primary/20 bg-fondo-suave text-primary-text";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold leading-tight ${estilos} ${className}`}
    >
      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden>
        <path
          fillRule="evenodd"
          d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
          clipRule="evenodd"
        />
      </svg>
      {texto} · {fechaFmt(fecha)}
    </span>
  );
}
