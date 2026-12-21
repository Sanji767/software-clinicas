import Link from "next/link";
import {
  clasesBoton,
  clasesInsignia,
  clasesTarjeta,
  type VarianteBoton,
} from "@/lib/ui-clases";

/**
 * Componentes únicos del sistema de diseño (J35).
 * Uso y reglas: docs/SISTEMA-DISENO.md.
 */

type BotonEnlaceProps = {
  href: string;
  variante?: VarianteBoton;
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
};

/** Enlace con aspecto de botón. Externo (/go o http) abre en pestaña nueva. */
export function BotonEnlace({
  href,
  variante = "primario",
  className = "",
  ariaLabel,
  children,
}: BotonEnlaceProps) {
  const clases = clasesBoton(variante, className);
  if (href.startsWith("/go/") || href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener" aria-label={ariaLabel} className={clases}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} aria-label={ariaLabel} className={clases}>
      {children}
    </Link>
  );
}

type TarjetaProps = {
  como?: "section" | "div" | "article" | "li";
  className?: string;
  children: React.ReactNode;
};

/** Tarjeta blanca estándar (radio, sombra y anillo de token). */
export function Tarjeta({ como: Etiqueta = "section", className = "", children }: TarjetaProps) {
  return <Etiqueta className={clasesTarjeta(className)}>{children}</Etiqueta>;
}

/** Etiqueta pequeña no interactiva (sector, característica). */
export function Insignia({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <span className={clasesInsignia(className)}>{children}</span>;
}
