"use client";

import { useState } from "react";

/**
 * Captación de clientes de servicios web.
 * El envío se activa definiendo NEXT_PUBLIC_CONTACTO_EMAIL en el entorno
 * (Cloudflare) cuando hola@clinicasoftware.es esté confirmado funcionando:
 * entonces el botón abre el correo del visitante con la solicitud ya redactada.
 * Mientras tanto el formulario valida y deja la solicitud lista para copiar,
 * sin publicar ninguna dirección que pueda rebotar.
 */
const EMAIL = process.env.NEXT_PUBLIC_CONTACTO_EMAIL;

const ESPECIALIDADES = [
  "Fisioterapia",
  "Psicología",
  "Nutrición",
  "Podología",
  "Clínica multi-especialidad",
  "Otra especialidad sanitaria",
];

const PAQUETES = ["Web Esencial (desde 490 €)", "Web + Cita Online (desde 890 €)", "Mantenimiento (39 €/mes)", "No lo sé, quiero consejo"];

const inputCls =
  "mt-1 min-h-11 w-full rounded-xl border border-borde bg-white px-3 py-2 text-neutral-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40";
const labelCls = "block text-sm font-semibold text-neutral-800";

export default function FormularioPresupuesto() {
  const [centro, setCentro] = useState("");
  const [especialidad, setEspecialidad] = useState(ESPECIALIDADES[0]);
  const [paquete, setPaquete] = useState(PAQUETES[1]);
  const [contacto, setContacto] = useState("");
  const [webActual, setWebActual] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [consentimiento, setConsentimiento] = useState(false);
  const [error, setError] = useState("");
  const [listo, setListo] = useState("");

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
    if (!centro.trim() || !contacto.trim()) {
      setError("Indica el nombre de tu centro y un correo o teléfono para responderte.");
      return;
    }
    if (!consentimiento) {
      setError("Marca la casilla de consentimiento para que podamos responderte.");
      return;
    }
    setError("");
    const cuerpo = construirSolicitud();
    if (EMAIL) {
      const asunto = encodeURIComponent(`Presupuesto web — ${centro.trim()}`);
      window.location.href = `mailto:${EMAIL}?subject=${asunto}&body=${encodeURIComponent(cuerpo)}`;
      setListo("Se ha abierto tu correo con la solicitud redactada: solo tienes que pulsar enviar.");
    } else {
      setListo(cuerpo);
    }
  }

  return (
    <form onSubmit={enviar} noValidate className="mt-4 grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="fp-centro" className={labelCls}>Nombre de tu centro *</label>
        <input id="fp-centro" className={inputCls} value={centro} onChange={(e) => setCentro(e.target.value)} autoComplete="organization" required />
      </div>
      <div>
        <label htmlFor="fp-contacto" className={labelCls}>Tu correo o teléfono *</label>
        <input id="fp-contacto" className={inputCls} value={contacto} onChange={(e) => setContacto(e.target.value)} autoComplete="email" required />
      </div>
      <div>
        <label htmlFor="fp-especialidad" className={labelCls}>Especialidad</label>
        <select id="fp-especialidad" className={inputCls} value={especialidad} onChange={(e) => setEspecialidad(e.target.value)}>
          {ESPECIALIDADES.map((e) => (
            <option key={e}>{e}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="fp-paquete" className={labelCls}>Paquete que te interesa</label>
        <select id="fp-paquete" className={inputCls} value={paquete} onChange={(e) => setPaquete(e.target.value)}>
          {PAQUETES.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="fp-web" className={labelCls}>Tu web actual (si tienes)</label>
        <input id="fp-web" className={inputCls} value={webActual} onChange={(e) => setWebActual(e.target.value)} inputMode="url" placeholder="www.tucentro.es" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="fp-mensaje" className={labelCls}>¿Qué necesitas? (opcional)</label>
        <textarea id="fp-mensaje" className={inputCls} rows={3} value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
      </div>
      <label className="flex min-h-11 items-start gap-3 text-sm leading-relaxed text-neutral-700 sm:col-span-2">
        <input
          type="checkbox"
          className="mt-1 h-5 w-5 shrink-0 accent-emerald-900"
          checked={consentimiento}
          onChange={(e) => setConsentimiento(e.target.checked)}
        />
        <span>Acepto que ClinicaSoftware.es use estos datos solo para responder a mi solicitud de presupuesto. Sin listas de correo ni cesión a terceros.</span>
      </label>
      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800 sm:col-span-2">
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
          {EMAIL
            ? "Sin compromiso: te respondemos con paquete, precio cerrado y plazo por escrito antes de que decidas nada."
            : "Sin compromiso. Estamos activando el canal de correo: al enviar, tu solicitud quedará redactada y lista para copiar, sin que ningún dato salga de tu navegador."}
        </p>
      </div>
      {listo && (
        <div aria-live="polite" className="rounded-xl bg-fondo-suave px-4 py-3 text-sm leading-relaxed text-neutral-800 sm:col-span-2">
          {EMAIL ? (
            <p>{listo}</p>
          ) : (
            <>
              <p className="font-semibold">Tu solicitud está lista. Estamos activando el canal de correo; cópiala y guárdala, o vuelve en unos días y podrás enviarla desde aquí.</p>
              <pre className="mt-2 whitespace-pre-wrap rounded-lg bg-white p-3 text-xs">{listo}</pre>
            </>
          )}
        </div>
      )}
    </form>
  );
}
