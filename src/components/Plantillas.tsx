"use client";

import { useMemo, useState } from "react";
import { PLANTILLAS, textoPlantilla } from "@/lib/plantillas";
import { clasesBoton, clasesChip, clasesTarjeta } from "@/lib/ui-clases";

// Plantillas descargables (J33). Sin registro ni correo: el texto se
// copia o se descarga como .txt desde el propio navegador (Blob), sin
// enviar nada a ningún servidor.

export default function Plantillas() {
  const [activaId, setActivaId] = useState(PLANTILLAS[0].id);
  const [copiada, setCopiada] = useState(false);
  const activa = useMemo(
    () => PLANTILLAS.find((p) => p.id === activaId) ?? PLANTILLAS[0],
    [activaId],
  );
  const texto = useMemo(() => textoPlantilla(activa), [activa]);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiada(true);
      window.setTimeout(() => setCopiada(false), 2500);
    } catch {
      setCopiada(false);
    }
  };

  const descargar = () => {
    const blob = new Blob([texto], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = activa.fichero;
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Elige una plantilla">
        {PLANTILLAS.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={p.id === activa.id}
            className={clasesChip(p.id === activa.id)}
            onClick={() => {
              setActivaId(p.id);
              setCopiada(false);
            }}
          >
            {p.titulo}
          </button>
        ))}
      </div>

      <section aria-label={activa.titulo} className={clasesTarjeta("mt-5 p-5")}>
        <h2 className="font-display text-xl font-bold text-neutral-900">{activa.titulo}</h2>
        <p className="mt-2 leading-relaxed text-neutral-700">{activa.paraQue}</p>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">{activa.aviso}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className={clasesBoton("primarioCompacto")} onClick={descargar}>
            Descargar en texto (.txt)
          </button>
          <button type="button" className={clasesBoton("secundario")} onClick={copiar}>
            {copiada ? "Plantilla copiada" : "Copiar plantilla"}
          </button>
        </div>
        <p className="mt-3 text-sm text-neutral-600" aria-live="polite">
          {copiada
            ? "Copiada. Pégala en tu editor o en un correo y rellena los corchetes."
            : "Se descarga al momento, sin registro y sin pedir tu correo."}
        </p>
        <pre className="mt-4 max-h-[32rem] overflow-auto whitespace-pre-wrap rounded-bloque bg-fondo-suave p-4 text-sm leading-relaxed text-neutral-800">
          {texto}
        </pre>
      </section>
    </div>
  );
}
