import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ejemplo de web para una clínica de fisioterapia (demostración)",
  description:
    "Web de ejemplo construida por ClinicaSoftware.es: así se vería la página de tu centro, con servicios, equipo y cita online.",
  alternates: { canonical: "/webs-para-clinicas/ejemplo" },
  robots: { index: false, follow: true },
};

const SERVICIOS = [
  { nombre: "Fisioterapia deportiva", texto: "Recuperación de lesiones, readaptación y prevención para deportistas de todos los niveles." },
  { nombre: "Suelo pélvico", texto: "Valoración y tratamiento de disfunciones del suelo pélvico, pre y postparto." },
  { nombre: "Dolor de espalda y cuello", texto: "Tratamiento manual y ejercicio terapéutico para dolor lumbar y cervical." },
  { nombre: "Pilates terapéutico", texto: "Clases reducidas dirigidas por fisioterapeutas, adaptadas a tu lesión." },
];

const EQUIPO = [
  { nombre: "Lucía Ferrer", rol: "Fisioterapeuta · Colegiada nº 0000", texto: "Especialista en suelo pélvico y dolor crónico." },
  { nombre: "Marcos Vidal", rol: "Fisioterapeuta · Colegiado nº 0000", texto: "Fisioterapia deportiva y readaptación de lesiones." },
];

export default function Ejemplo() {
  return (
    <article className="mx-auto max-w-5xl">
      <p className="rounded-full bg-amber-100 px-4 py-2 text-center text-sm font-medium text-amber-800">
        Web de demostración: clínica, personas y datos ficticios.{" "}
        <Link href="/webs-para-clinicas" className="underline">Volver a los paquetes</Link>
      </p>

      <section className="mt-6 rounded-3xl bg-primary p-8 text-white sm:p-12">
        <p className="text-sm font-medium uppercase tracking-wide text-white/80">Clínica de fisioterapia · Tu ciudad</p>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-5xl">Clínica Fisio Ejemplo</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">
          Fisioterapia con tiempo para escucharte: valoración completa, plan de tratamiento claro y
          seguimiento hasta que vuelvas a moverte sin dolor.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <span className="rounded-full bg-white px-5 py-2.5 font-semibold text-primary">Reservar cita online</span>
          <span className="rounded-full border border-white/60 px-5 py-2.5 font-semibold">Llamar ahora</span>
        </div>
        <p className="mt-4 text-sm text-white/80">Cita en menos de 48 horas · Primera valoración con informe incluido</p>
      </section>

      <figure className="mt-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/fotos/consulta-clinica.jpg"
          alt="Consulta de fisioterapia luminosa y ordenada"
          width={1200}
          height={675}
          decoding="async"
          className="w-full rounded-3xl object-cover"
        />
        <figcaption className="mt-2 text-xs text-neutral-500">Foto: StockSnap (CC0) — en tu web irían fotos reales de tu centro.</figcaption>
      </figure>

      <h2 className="mt-10 font-display text-2xl font-bold text-primary">Servicios</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {SERVICIOS.map((s) => (
          <section key={s.nombre} className="rounded-3xl border border-borde bg-white p-6">
            <h3 className="font-display text-lg font-bold text-neutral-900">{s.nombre}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{s.texto}</p>
            <p className="mt-3 text-sm font-semibold text-primary">Reservar este servicio →</p>
          </section>
        ))}
      </div>

      <h2 className="mt-10 font-display text-2xl font-bold text-primary">Nuestro equipo</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {EQUIPO.map((p) => (
          <section key={p.nombre} className="rounded-3xl bg-fondo-suave p-6">
            <h3 className="font-display text-lg font-bold text-neutral-900">{p.nombre}</h3>
            <p className="text-sm font-medium text-primary">{p.rol}</p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{p.texto}</p>
          </section>
        ))}
      </div>

      <section className="mt-10 grid gap-4 rounded-3xl border border-borde bg-white p-6 sm:grid-cols-3">
        <div>
          <h3 className="font-display font-bold text-neutral-900">Horario</h3>
          <p className="mt-1 text-sm text-neutral-600">Lunes a viernes, 9:00–20:00<br />Sábados, 10:00–14:00</p>
        </div>
        <div>
          <h3 className="font-display font-bold text-neutral-900">Dónde estamos</h3>
          <p className="mt-1 text-sm text-neutral-600">Calle Ejemplo 12<br />Tu ciudad</p>
        </div>
        <div>
          <h3 className="font-display font-bold text-neutral-900">Contacto</h3>
          <p className="mt-1 text-sm text-neutral-600">Tel. 600 000 000<br />hola@clinicaejemplo.es</p>
        </div>
      </section>

      <section className="mt-10 rounded-3xl bg-fondo-suave p-6 text-center">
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
