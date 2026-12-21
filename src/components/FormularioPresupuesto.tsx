"use client";

import { useEffect, useState } from "react";
import { EMAIL_CONTACTO } from "@/lib/contacto";

/**
 * Captación de clientes de servicios web.
 * El botón intenta abrir el correo del visitante con la solicitud ya
 * redactada hacia EMAIL_CONTACTO (hola@clinicasoftware.es). Como un
 * mailto puede no abrir nada (sin cliente de correo configurado), nunca
 * se declara éxito: siempre se muestra la solicitud como texto copiable
 * para enviarla a mano a la misma dirección.
 */
const EMAIL = EMAIL_CONTACTO;

const ESPECIALIDADES = [
  "Fisioterapia",
  "Psicología",
  "Nutrición",
  "Podología",
  "Clínica multi-especialidad",
  "Otra especialidad sanitaria",
];

const PAQUETES = ["Web Esencial (desde 490 €)", "Web + Cita Online (desde 890 €)", "Mantenimiento (39 €/mes)", "No lo sé, quiero consejo"];

/** Contacto con pinta de correo o de teléfono (9–15 dígitos). */
function contactoValido(valor: string): boolean {
  const v = valor.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return true;
  const digitos = v.replace(/\D/g, "");
  return /^[+()\-.\s\d]+$/.test(v) && digitos.length >= 9 && digitos.length <= 15;
}

const inputCls =
  "mt-1 min-h-11 w-full rounded-control border border-borde bg-white px-3 py-2 text-neutral-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40";
const labelCls = "block text-sm font-semibold text-neutral-800";

export default function FormularioPresupuesto() {
  const [centro, setCentro] = useState("");
  const [especialidad, setEspecialidad] = useState(ESPECIALIDADES[0]);
  // Sin preselección (?paquete=), el defecto es pedir consejo: no dar
  // por elegido el paquete caro.
  const [paquete, setPaquete] = useState(PAQUETES[3]);
  const [contacto, setContacto] = useState("");
  const [webActual, setWebActual] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [consentimiento, setConsentimiento] = useState(false);
  const [error, setError] = useState("");
  const [solicitud, setSolicitud] = useState("");
  const [copiado, setCopiado] = useState(false);

  // Al corregir cualquier campo, el error anterior deja de aplicar.
  function alCorregir<T>(setter: (v: T) => void) {
    return (v: T) => {
      setter(v);
      setError("");
    };
  }

  useEffect(() => {
    const elegido = new URLSearchParams(window.location.search).get("paquete");
    const mapa: Record<string, string> = {
      esencial: PAQUETES[0],
      "cita-online": PAQUETES[1],
      mantenimiento: PAQUETES[2],
    };
    if (elegido && mapa[elegido]) setPaquete(mapa[elegido]);
  }, []);

  function construirSolicitud() {
    return [
      `Centro: ${centro.trim()}`,
      `Especialidad: ${especialidad}`,
      `Paquete que me interesa: ${paquete}`,
      `Contacto para responderme: ${contacto.trim()}`,
      webActual.trim() ? `Web actual: ${webActual.trim()}` : "Web actual: no tengo / no la uso",
      mensaje.trim() ? `Mensaje: ${mensaje.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!centro.trim()) {
      setError("Indica el nombre de tu centro.");
      return;
    }
    if (!contactoValido(contacto)) {
      setError("Indica un correo o un teléfono válido para responderte (p. ej. tu@centro.es o 600 123 456).");
      return;
    }
    if (!consentimiento) {
      setError("Marca la casilla de consentimiento para que podamos responderte.");
      return;
    }
    setError("");
    setCopiado(false);
    const cuerpo = construirSolicitud();
    // La solicitud queda visible y copiable pase lo que pase con el
    // mailto: no afirmamos que se haya abierto ni enviado nada.
    setSolicitud(cuerpo);
    if (EMAIL) {
      const asunto = encodeURIComponent(`Presupuesto web — ${centro.trim()}`);
      window.location.href = `mailto:${EMAIL}?subject=${asunto}&body=${encodeURIComponent(cuerpo)}`;
    }
  }

  async function copiarSolicitud() {
    try {
      await navigator.clipboard.writeText(solicitud);
      setCopiado(true);
    } catch {
      setCopiado(false);
    }
  }

  return (
    <form onSubmit={enviar} noValidate className="mt-4 grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="fp-centro" className={labelCls}>Nombre de tu centro *</label>
        <input id="fp-centro" className={inputCls} value={centro} onChange={(e) => alCorregir(setCentro)(e.target.value)} autoComplete="organization" required />
      </div>
      <div>
        <label htmlFor="fp-contacto" className={labelCls}>Tu correo o teléfono *</label>
        <input id="fp-contacto" className={inputCls} value={contacto} onChange={(e) => alCorregir(setContacto)(e.target.value)} autoComplete="email" required />
      </div>
      <div>
        <label htmlFor="fp-especialidad" className={labelCls}>Especialidad</label>
        <select id="fp-especialidad" className={inputCls} value={especialidad} onChange={(e) => alCorregir(setEspecialidad)(e.target.value)}>
          {ESPECIALIDADES.map((e) => (
            <option key={e}>{e}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="fp-paquete" className={labelCls}>Paquete que te interesa</label>
        <select id="fp-paquete" className={inputCls} value={paquete} onChange={(e) => alCorregir(setPaquete)(e.target.value)}>
          {PAQUETES.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="fp-web" className={labelCls}>Tu web actual (si tienes)</label>
        <input id="fp-web" className={inputCls} value={webActual} onChange={(e) => alCorregir(setWebActual)(e.target.value)} inputMode="url" placeholder="www.tucentro.es" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="fp-mensaje" className={labelCls}>¿Qué necesitas? (opcional)</label>
        <textarea id="fp-mensaje" className={inputCls} rows={3} value={mensaje} onChange={(e) => alCorregir(setMensaje)(e.target.value)} />
      </div>
      <label className="flex min-h-11 items-start gap-3 text-sm leading-relaxed text-neutral-700 sm:col-span-2">
        <input
          type="checkbox"
          className="mt-1 h-5 w-5 shrink-0 accent-emerald-900"
          checked={consentimiento}
          onChange={(e) => alCorregir(setConsentimiento)(e.target.checked)}
        />
        <span>Acepto que ClinicaSoftware.es use estos datos solo para responder a mi solicitud de presupuesto. Sin listas de correo ni cesión a terceros.</span>
      </label>
      {error && (
        <p role="alert" className="rounded-control bg-red-50 px-4 py-3 text-sm font-medium text-red-800 sm:col-span-2">
          {error}
        </p>
      )}
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center rounded-full bg-primary px-6 py-2.5 font-semibold text-white hover:bg-primary-mid focus:outline-none focus:ring-2 focus:ring-primary/50"
        >
          Pedir propuesta cerrada
        </button>
        <p className="mt-2 text-xs leading-relaxed text-neutral-500">
          Sin compromiso: al pulsar, intentaremos abrir tu correo con la solicitud redactada hacia{" "}
          {EMAIL}; si no se abre, te dejamos el texto listo para copiar y enviarlo tú. Te respondemos
          con paquete, precio cerrado y plazo por escrito antes de que decidas nada.
        </p>
      </div>
      {solicitud && (
        <div aria-live="polite" className="rounded-control bg-fondo-suave px-4 py-3 text-sm leading-relaxed text-neutral-800 sm:col-span-2">
          <p>
            Hemos intentado abrir tu correo con la solicitud redactada: si se abrió, solo tienes que
            pulsar enviar allí. <strong>La solicitud aún no se ha enviado.</strong> Si no se abrió tu
            correo, copia este texto y envíalo a {EMAIL}:
          </p>
          <label className="sr-only" htmlFor="fp-solicitud">Texto de tu solicitud, listo para copiar</label>
          <textarea
            id="fp-solicitud"
            readOnly
            rows={6}
            value={solicitud}
            onFocus={(e) => e.target.select()}
            className="mt-3 w-full rounded-control border border-borde bg-white px-3 py-2 text-sm text-neutral-800"
          />
          <button
            type="button"
            onClick={copiarSolicitud}
            className="mt-3 inline-flex min-h-11 items-center rounded-full border border-primary px-5 py-2 text-sm font-semibold text-primary hover:bg-white"
          >
            {copiado ? "Texto copiado" : "Copiar texto de la solicitud"}
          </button>
        </div>
      )}
    </form>
  );
}
