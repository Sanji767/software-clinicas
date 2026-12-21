import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ejemplo de web para una clínica de fisioterapia (demostración)",
  description:
    "Web de ejemplo construida por ClinicaSoftware.es: así se vería la página de tu centro, con servicios, equipo, precios orientativos y cita online. Clínica ficticia.",
  alternates: { canonical: "/webs-para-clinicas/ejemplo" },
  robots: { index: false, follow: true },
};

const SERVICIOS = [
  { nombre: "Fisioterapia deportiva", texto: "Recuperación de lesiones, readaptación y prevención para deportistas de todos los niveles.", precio: "Sesión 45 € · Bono 5 sesiones 200 €" },
  { nombre: "Suelo pélvico", texto: "Valoración y tratamiento de disfunciones del suelo pélvico, pre y postparto.", precio: "Valoración 50 € · Sesión 45 €" },
  { nombre: "Dolor de espalda y cuello", texto: "Tratamiento manual y ejercicio terapéutico para dolor lumbar y cervical.", precio: "Sesión 40 € · Bono 5 sesiones 180 €" },
  { nombre: "Pilates terapéutico", texto: "Clases reducidas dirigidas por fisioterapeutas, adaptadas a tu lesión.", precio: "Clase 15 € · Bono mensual 50 €" },
  { nombre: "Fisioterapia neurológica", texto: "Rehabilitación tras ictus o lesión medular, con objetivos medibles y seguimiento familiar.", precio: "Sesión 50 €" },
  { nombre: "Drenaje linfático", texto: "Técnica manual suave para edemas y recuperación postoperatoria.", precio: "Sesión 45 €" },
];

const EQUIPO = [
  { nombre: "Lucía Ferrer", rol: "Fisioterapeuta · Colegiada nº 0000", texto: "Especialista en suelo pélvico y dolor crónico. 10 años de experiencia clínica." },
  { nombre: "Marcos Vidal", rol: "Fisioterapeuta · Colegiado nº 0000", texto: "Fisioterapia deportiva y readaptación de lesiones. Acompaña a equipos locales." },
  { nombre: "Ana Beltrán", rol: "Fisioterapeuta · Colegiada nº 0000", texto: "Fisioterapia neurológica y geriatría. Planes de ejercicio en casa." },
];

const PASOS = [
  { t: "Reserva en 1 minuto", x: "Elige servicio, profesional y hora. Recibes confirmación y recordatorio automáticos." },
  { t: "Valoración completa", x: "Primera visita con exploración, diagnóstico funcional e informe con tu plan." },
  { t: "Tratamiento y seguimiento", x: "Sesiones con objetivos medibles y ejercicios para casa entre visitas." },
];

const FAQ = [
  { q: "¿Necesito volante médico para venir?", a: "No. Puedes pedir cita directamente; si tu caso necesita valoración médica, te lo diremos en la primera visita." },
  { q: "¿Cuánto dura una sesión?", a: "Entre 45 y 60 minutos, siempre individual y con el mismo profesional." },
  { q: "¿Trabajáis con mutuas?", a: "Emitimos factura para que la presentes a tu mutua o seguro de reembolso." },
  { q: "¿Puedo cancelar mi cita?", a: "Sí, gratis hasta 24 horas antes desde el enlace de confirmación." },
];

export default function Ejemplo() {
  return (
    <article className="mx-auto max-w-5xl">
      <p className="rounded-bloque bg-amber-100 px-4 py-3 text-center text-sm font-medium text-amber-800">
        Web de demostración de ClinicaSoftware.es: clínica, personas, precios y datos ficticios.{" "}
        <Link href="/webs-para-clinicas" className="underline">Volver a los paquetes</Link>
      </p>

      <nav aria-label="Secciones de la clínica de ejemplo" className="mt-4 flex flex-wrap gap-2 text-sm font-semibold text-primary">
        {["Servicios", "Precios", "Equipo", "Cómo funciona", "Preguntas", "Contacto"].map((s) => (
          <a key={s} href={`#${s.toLowerCase().replace(" ", "-")}`} className="inline-flex min-h-11 items-center rounded-full border border-primary/30 bg-white px-4 py-2">
            {s}
          </a>
        ))}
      </nav>

      <section className="mt-4 rounded-tarjeta bg-primary p-8 text-white sm:p-12">
        <p className="text-sm font-medium uppercase tracking-wide text-white/80">Clínica de fisioterapia · Tu ciudad</p>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-5xl">Clínica Fisio Ejemplo</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">
          Fisioterapia con tiempo para escucharte: valoración completa, plan de tratamiento claro y
          seguimiento hasta que vuelvas a moverte sin dolor.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#contacto" className="inline-flex min-h-11 items-center rounded-full bg-white px-6 py-2.5 font-semibold text-primary">Reservar cita online</a>
          <a href="#contacto" className="inline-flex min-h-11 items-center rounded-full border border-white/60 px-6 py-2.5 font-semibold">Llamar ahora</a>
        </div>
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-white/85">
          <li>✓ Cita en menos de 48 horas</li>
          <li>✓ Primera valoración con informe</li>
          <li>✓ Sesiones individuales de 45–60 min</li>
        </ul>
      </section>

      <figure className="mt-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/fotos/consulta-clinica.jpg"
          alt="Consulta de fisioterapia luminosa y ordenada"
          width={1200}
          height={675}
          decoding="async"
          className="w-full rounded-tarjeta object-cover"
        />
        <figcaption className="mt-2 text-xs text-neutral-500">Foto: StockSnap (CC0) — en tu web irían fotos reales de tu centro.</figcaption>
      </figure>

      <h2 id="servicios" className="mt-10 scroll-mt-24 font-display text-2xl font-bold text-primary">Servicios</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICIOS.map((s) => (
          <section key={s.nombre} className="flex flex-col rounded-tarjeta border border-borde bg-white p-6">
            <h3 className="font-display text-lg font-bold text-neutral-900">{s.nombre}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">{s.texto}</p>
            <p className="mt-3 text-sm font-semibold text-primary">{s.precio}</p>
            <a href="#contacto" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline">
              Reservar este servicio →
            </a>
          </section>
        ))}
      </div>
      <p className="mt-3 text-xs text-neutral-500">Precios ficticios de ejemplo: en tu web irían tus tarifas reales, o «consultar» si prefieres no publicarlas.</p>

      <h2 id="precios" className="mt-10 scroll-mt-24 font-display text-2xl font-bold text-primary">Precios claros, sin sorpresas</h2>
      <div className="mt-4 overflow-x-auto rounded-tarjeta border border-borde bg-white">
        <table className="w-full min-w-[320px] text-left text-sm">
          <caption className="px-5 pt-4 text-left font-semibold text-neutral-900">Tarifas de ejemplo (ficticias)</caption>
          <thead>
            <tr className="border-b border-borde text-neutral-500">
              <th scope="col" className="px-5 py-3 font-medium">Tratamiento</th>
              <th scope="col" className="px-5 py-3 font-medium">Duración</th>
              <th scope="col" className="px-5 py-3 font-medium">Precio</th>
            </tr>
          </thead>
          <tbody className="text-neutral-700">
            {[
              ["Primera valoración + informe", "60 min", "50 €"],
              ["Sesión de fisioterapia", "45–60 min", "40–45 €"],
              ["Bono 5 sesiones", "—", "desde 180 €"],
              ["Pilates terapéutico (clase)", "50 min", "15 €"],
            ].map(([a, b, c]) => (
              <tr key={a} className="border-b border-borde last:border-0">
                <th scope="row" className="px-5 py-3 font-semibold text-neutral-900">{a}</th>
                <td className="px-5 py-3">{b}</td>
                <td className="px-5 py-3 font-semibold text-primary">{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="equipo" className="mt-10 scroll-mt-24 font-display text-2xl font-bold text-primary">Nuestro equipo</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {EQUIPO.map((p) => (
          <section key={p.nombre} className="rounded-tarjeta bg-fondo-suave p-6">
            <p aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-white">
              {p.nombre.split(" ").map((n) => n[0]).join("")}
            </p>
            <h3 className="mt-3 font-display text-lg font-bold text-neutral-900">{p.nombre}</h3>
            <p className="text-sm font-medium text-primary">{p.rol}</p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{p.texto}</p>
          </section>
        ))}
      </div>
      <p className="mt-3 text-xs text-neutral-500">Personas ficticias de ejemplo: en tu web irían tu equipo real, sus fotos y sus números de colegiado.</p>

      <h2 id="cómo-funciona" className="mt-10 scroll-mt-24 font-display text-2xl font-bold text-primary">Cómo funciona</h2>
      <ol className="mt-4 grid gap-4 sm:grid-cols-3">
        {PASOS.map((p, i) => (
          <li key={p.t} className="rounded-tarjeta border border-borde bg-white p-6">
            <p className="font-display text-2xl font-bold text-primary">{i + 1}</p>
            <h3 className="mt-1 font-display font-bold text-neutral-900">{p.t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{p.x}</p>
          </li>
        ))}
      </ol>

      <h2 id="preguntas" className="mt-10 scroll-mt-24 font-display text-2xl font-bold text-primary">Preguntas frecuentes</h2>
      <div className="mt-4 space-y-4">
        {FAQ.map((f) => (
          <section key={f.q} className="rounded-bloque border border-borde bg-white p-5">
            <h3 className="font-display font-bold text-neutral-900">{f.q}</h3>
            <p className="mt-1 text-sm leading-relaxed text-neutral-600">{f.a}</p>
          </section>
        ))}
      </div>

      <section id="contacto" className="mt-10 scroll-mt-24 grid gap-4 rounded-tarjeta border border-borde bg-white p-6 sm:grid-cols-3">
        <div>
          <h3 className="font-display font-bold text-neutral-900">Horario</h3>
          <p className="mt-1 text-sm leading-relaxed text-neutral-600">Lunes a viernes, 9:00–20:00<br />Sábados, 10:00–14:00</p>
        </div>
        <div>
          <h3 className="font-display font-bold text-neutral-900">Dónde estamos</h3>
          <p className="mt-1 text-sm leading-relaxed text-neutral-600">Calle Ejemplo 12<br />Tu ciudad<br />Metro y bus a 2 minutos</p>
          <p className="mt-2 flex min-h-24 items-center justify-center rounded-bloque bg-fondo-suave px-4 text-center text-sm font-medium text-neutral-500">
            Aquí iría el mapa de tu centro
          </p>
        </div>
        <div>
          <h3 className="font-display font-bold text-neutral-900">Reserva tu cita</h3>
          <p className="mt-1 text-sm leading-relaxed text-neutral-600">Tel. 600 000 000<br />hola@clinicaejemplo.es</p>
          <p className="mt-3 inline-flex min-h-11 items-center rounded-full bg-primary px-5 py-2.5 font-semibold text-white">
            Reservar cita online
          </p>
          <p className="mt-2 text-xs leading-relaxed text-neutral-500">
            En tu web, este botón abre la reserva de tu software de gestión: la cita entra directa en tu agenda.
          </p>
        </div>
      </section>
      <p className="mt-3 text-xs text-neutral-500">Horario, dirección y contacto ficticios de ejemplo. Sin reseñas inventadas: en tu web enlazaríamos tus reseñas reales de Google.</p>

      <section className="mt-10 rounded-tarjeta bg-fondo-suave p-6 text-center">
        <h2 className="font-display text-xl font-bold text-primary">Así quedaría la web de tu centro</h2>
        <p className="mx-auto mt-2 max-w-2xl leading-relaxed text-neutral-700">
          Esto es lo que recibirías con el paquete Web + Cita Online (desde 890 € sin IVA), con tus
          servicios, tu equipo y tu agenda real conectada. Precio cerrado por escrito y la ves en un
          enlace privado antes de publicarla.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link
            href="/webs-para-clinicas?paquete=cita-online#presupuesto"
            className="inline-flex min-h-11 items-center rounded-full bg-primary px-6 py-2.5 font-semibold text-white hover:bg-primary-mid"
          >
            Pedir propuesta cerrada
          </Link>
          <Link
            href="/webs-para-clinicas"
            className="inline-flex min-h-11 items-center rounded-full border border-primary/40 bg-white px-6 py-2.5 font-semibold text-primary"
          >
            Ver paquetes y precios
          </Link>
        </div>
      </section>
    </article>
  );
}
