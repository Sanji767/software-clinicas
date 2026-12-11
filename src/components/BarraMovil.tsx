"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Barra fija móvil: aparece solo tras hacer scroll, para no tapar
 * el CTA del hero en la primera pantalla.
 */
export default function BarraMovil() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const alScroll = () => setVisible(window.scrollY > 560);
    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-10 border-t border-borde bg-white/95 px-4 pt-2 backdrop-blur transition-transform duration-300 md:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-md gap-2">
        <Link
          href="/software-fisioterapia"
          tabIndex={visible ? undefined : -1}
          className="flex min-h-11 flex-1 items-center justify-center rounded-full bg-primary px-3 py-2.5 text-center text-sm font-semibold text-white"
        >
          Comparar fisio
        </Link>
        <Link
          href="/calculadora-precio"
          tabIndex={visible ? undefined : -1}
          className="flex min-h-11 flex-1 items-center justify-center rounded-full border border-primary/30 px-3 py-2.5 text-center text-sm font-semibold text-primary"
        >
          Calculadora
        </Link>
      </div>
    </div>
  );
}
