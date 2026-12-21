import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Migas from "@/components/Migas";
import { AVISO_PRECIOS, compararPrecioEntrada, FECHA_VERIFICACION_TEXTO, costeEquipo, esSi, porSector, porSlug, precioFmt, tieneFuncion } from "@/lib/herramientas";
import { jsonLdArticulo, jsonLdBreadcrumb, jsonLdFaq } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Cómo elegir software de fisioterapia en España (2026): guía independiente",
  description:
    "Guía independiente para elegir programa de gestión de fisioterapia en España: funciones que importan, modelos de cobro con ejemplos reales, errores comunes y checklist de prueba.",
  alternates: { canonical: "/guias/como-elegir-software-fisioterapia" },
};

const MIGAS = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Guías", ruta: "/guias/como-elegir-software-fisioterapia" },
  { nombre: "Cómo elegir software de fisioterapia", ruta: "/guias/como-elegir-software-fisioterapia" },
];

export default function GuiaElegirSoftwareFisioterapia() {
  const fisio = porSector("Fisioterapia");
  const conPrecio = fisio.filter((h) => h.precio_desde !== null).sort(compararPrecioEntrada);
  const precioMin = conPrecio.length ? conPrecio[0].precio_desde : null;
  const precioMax = conPrecio.length ? conPrecio[conPrecio.length - 1].precio_desde : null;
  const conVerifactu = fisio.filter((h) => esSi(h.verifactu)).length;
  const conBonos = fisio.filter((h) => tieneFuncion(h.bonos)).length;
  const conWhatsapp = fisio.filter((h) => tieneFuncion(h.whatsapp)).length;

  // Ejemplos reales de cada modelo de cobro, calculados desde los datos.
  const ejProfesional = porSlug("serenna");
  const ejPlan = porSlug("tufisio");
  const ejClinica = porSlug("tactivo");

  const faq = [
    {
      q: "¿Cuánto cuesta un software de fisioterapia en España?",
      a: `De los ${fisio.length} programas que declaran fisioterapia, ${conPrecio.length} publican precio verificado el ${FECHA_VERIFICACION_TEXTO}: el precio de entrada va de ${precioFmt(precioMin)} a ${precioFmt(precioMax)} (comparado sin IVA; la cifra es la oficial de cada fabricante). El coste real depende del modelo de cobro y del tamaño de tu equipo: puedes estimarlo en nuestra calculadora de coste por equipo.`,
    },
    {
      q: "¿Qué funciones son imprescindibles en un programa de fisioterapia?",
      a: "Agenda por profesional con bloqueos y lista de espera, historia clínica con evolutivos por sesión, gestión de bonos y packs de sesiones, cita online para el paciente, recordatorios automáticos (WhatsApp o SMS) y facturación adaptada a VeriFactu (o TicketBAI en el País Vasco). El multicentro solo es imprescindible si tienes o planeas más de un centro.",
    },
    {
      q: "¿Necesito que mi software cumpla VeriFactu?",
      a: "Si facturas con un programa informático, ese programa tendrá que generar registros de facturación verificables conforme a VeriFactu. El Real Decreto-ley 43/2026 (BOE del 25 de noviembre de 2026, pendiente de convalidación parlamentaria) fijó la obligación para los usuarios antes del 6 de octubre de 2028, la misma fecha para sociedades y autónomos, sustituyendo las de enero y julio de 2027. Confirma la fecha vigente en la Agencia Tributaria y pide al fabricante su declaración responsable por escrito.",
    },
    {
      q: "¿Es mejor pagar por profesional, por plan o por clínica?",
      a: "Depende de tu equipo. Con un solo profesional, un modelo por profesional suele salir más barato. Con varios profesionales o previsión de crecer, un precio por clínica o por plan fijo evita que la factura suba con cada contratación. Compara siempre el coste estimado con tu equipo actual y con el que tendrás dentro de un año.",
    },
    {
      q: "¿Puedo probar un programa de fisioterapia antes de pagar?",
      a: "Muchos fabricantes declaran prueba gratuita de entre 7 y 30 días, a menudo sin tarjeta; otros no publican la duración u ofrecen solo demo (consta en cada ficha). Aprovecha la prueba con datos reales de tu clínica (agenda de una semana, bonos activos y facturación) y comprueba también cómo exportar tus datos si decides cambiar.",
    },
  ];

  return (
    <article className="mx-auto max-w-3xl">
      <JsonLd datos={jsonLdBreadcrumb(MIGAS)} />
      <JsonLd datos={jsonLdFaq(faq)} />
      <JsonLd datos={jsonLdArticulo("Cómo elegir software de fisioterapia en España (2026): guía independiente", "/guias/como-elegir-software-fisioterapia", "2026-12-12")} />
      <Migas migas={MIGAS} />
      <h1 className="text-3xl font-bold tracking-tight text-primary">
        Cómo elegir software de fisioterapia en España (2026)
      </h1>
      <p className="mt-2 text-xs font-medium uppercase tracking-wide text-neutral-500">
        Guía independiente · Precios verificados el {FECHA_VERIFICACION_TEXTO}
      </p>
      <figure className="mt-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/fotos/consulta-clinica.jpg" alt="Consulta en una clínica moderna con el profesional trabajando en el ordenador" className="w-full rounded-tarjeta object-cover" loading="lazy" />
        <figcaption className="mt-2 text-xs text-neutral-500">Una clínica moderna: agenda, historia clínica y facturación en el mismo programa. Foto: StockSnap (CC0).</figcaption>
      </figure>
      <div className="mt-4 space-y-4 leading-relaxed text-neutral-700">
        <p>
          En España hay 19.931 centros autorizados con fisioterapia (REGCESS) y más de 66.000
          fisioterapeutas colegiados (INE, 31 de diciembre de 2022). Con tanta oferta, elegir programa de
          gestión no debería depender de quién se ponga primero en su propia comparativa: debería depender
          de cómo trabaja tu clínica. Esta guía resume qué mirar, con ejemplos calculados desde los{" "}
          {fisio.length} programas de fisioterapia que comparamos con datos verificados en la web oficial
          de cada fabricante.
        </p>

                <nav aria-label="Índice de la guía" className="rounded-tarjeta bg-fondo-suave px-5 py-4">
          <p className="font-display text-sm font-bold uppercase tracking-wide text-primary-text">En esta guía</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-neutral-700">
            <li><a href="#1-las-funciones-que-de-verdad-importan" className="hover:text-primary hover:underline">1. Las funciones que de verdad importan</a></li>
            <li><a href="#2-entiende-el-modelo-de-cobro-antes-que-el-precio" className="hover:text-primary hover:underline">2. Entiende el modelo de cobro antes que el precio</a></li>
            <li><a href="#3-errores-comunes-al-elegir" className="hover:text-primary hover:underline">3. Errores comunes al elegir</a></li>
            <li><a href="#4-checklist-para-tu-prueba-gratuita" className="hover:text-primary hover:underline">4. Checklist para tu prueba gratuita</a></li>
            <li><a href="#5-por-donde-empezar" className="hover:text-primary hover:underline">5. Por dónde empezar</a></li>
            <li><a href="#preguntas-frecuentes" className="hover:text-primary hover:underline">Preguntas frecuentes</a></li>
          </ol>
        </nav>

        <h2 id="1-las-funciones-que-de-verdad-importan" className="pt-2 text-xl font-bold text-primary">1. Las funciones que de verdad importan</h2>
        <p>
          Casi todos los programas prometen lo mismo. Estas son las funciones que separan a unos de otros
          en el día a día de una clínica de fisioterapia, y cuántos de los programas comparados las
          declaran según su web oficial:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Agenda por profesional.</strong> Vista por fisio, bloqueos de vacaciones, citas
            recurrentes y lista de espera. Es el corazón del programa: si la agenda es lenta, todo lo
            demás sobra.
          </li>
          <li>
            <strong>Historia clínica con evolutivos.</strong> Ficha del paciente con anamnesis, sesiones,
            evolución y documentos adjuntos. Comprueba que puedes registrar la evolución sesión a sesión,
            no solo una nota genérica.
          </li>
          <li>
            <strong>Bonos y packs de sesiones.</strong> {conBonos} de los {fisio.length} programas
            comparados declaran gestión de bonos. Si vendes packs de 5 o 10 sesiones, exige que el
            programa descuente sesiones automáticamente y avise cuando el bono se agota.
          </li>
          <li>
            <strong>Cita online.</strong> Que el paciente reserve desde tu web o un enlace, con las
            reglas que tú marques (antelación, tipos de sesión, profesional). Reduce llamadas y huecos.
          </li>
          <li>
            <strong>Recordatorios por WhatsApp.</strong> {conWhatsapp} de los {fisio.length} programas
            declaran WhatsApp, pero con matices: incluido, como add-on de pago o con coste por mensaje.
            Pregunta siempre el coste por envío, porque ahí se esconde buena parte del gasto mensual.
          </li>
          <li>
            <strong>VeriFactu y TicketBAI.</strong> {conVerifactu} de los {fisio.length} programas
            declaran compatibilidad con VeriFactu. El Real Decreto-ley 43/2026 (BOE del 25 de noviembre
            de 2026, pendiente de convalidación) fijó la obligación para los usuarios antes del 6 de
            octubre de 2028, sustituyendo las fechas de 2027. Sin alarmismo: pide al fabricante confirmación
            escrita de su adaptación y confirma la fecha vigente en la Agencia Tributaria. En el País
            Vasco, el equivalente es TicketBAI. Lo explicamos en detalle en{" "}
            <Link href="/verifactu-clinicas" className="font-medium text-primary hover:underline">
              software con VeriFactu para clínicas
            </Link>
            .
          </li>
          <li>
            <strong>Multicentro.</strong> Solo si tienes más de un centro o piensas abrirlo: agendas y
            pacientes compartidos entre sedes, con permisos por centro.
          </li>
        </ul>

        <h2 id="2-entiende-el-modelo-de-cobro-antes-que-el-precio" className="pt-2 text-xl font-bold text-primary">2. Entiende el modelo de cobro antes que el precio</h2>
        <p>
          El precio de entrada engaña: dos programas de {precioFmt(precioMin)} pueden costar el doble uno
          que otro según cómo cobren. Estos son los tres modelos habituales, con ejemplos reales de
          fisioterapia calculados desde nuestros datos verificados:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          {ejProfesional && (
            <li>
              <strong>Por profesional</strong> (ejemplo: {ejProfesional.herramienta}, desde{" "}
              {precioFmt(ejProfesional.precio_desde)}): no pagas el precio de entrada multiplicado,
              sino el tramo que cubre a tu equipo. Con 3 profesionales la estimación sería{" "}
              {precioFmt(costeEquipo(ejProfesional, 3))} y con 5, {precioFmt(costeEquipo(ejProfesional, 5))}.
              Barato para empezar en solitario; revísalo si vas a contratar.
            </li>
          )}
          {ejPlan && (
            <li>
              <strong>Por plan</strong> (ejemplo: {ejPlan.herramienta}, desde{" "}
              {precioFmt(ejPlan.precio_desde)}): pagas por un paquete de funciones y de tamaño de
              equipo. Con 3 profesionales pasarías al plan de clínica y la estimación sería{" "}
              {precioFmt(costeEquipo(ejPlan, 3))}; los planes superiores pueden ser necesarios para
              desbloquear funciones.
            </li>
          )}
          {ejClinica && (
            <li>
              <strong>Por clínica</strong> (ejemplo: {ejClinica.herramienta}, desde{" "}
              {precioFmt(ejClinica.precio_desde)}): un precio único para todo el centro. Con 5
              profesionales la estimación seguiría siendo {precioFmt(costeEquipo(ejClinica, 5))}. Suele
              compensar en equipos medianos o en crecimiento.
            </li>
          )}
        </ul>
        <p>
          Son estimaciones orientativas según el modelo de cobro declarado; los planes superiores, extras
          como WhatsApp o IA y el IVA pueden cambiar el coste final. Para ver tu caso concreto, usa la{" "}
          <Link href="/calculadora-precio" className="font-medium text-primary hover:underline">
            calculadora de coste real por equipo
          </Link>
          .
        </p>

        <h2 id="3-errores-comunes-al-elegir" className="pt-2 text-xl font-bold text-primary">3. Errores comunes al elegir</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Comparar solo el precio de entrada.</strong> Un programa «barato» por profesional puede
            salir más caro que uno «caro» por clínica en cuanto sois tres.
          </li>
          <li>
            <strong>No preguntar por el coste de los mensajes.</strong> WhatsApp y SMS a veces se cobran
            por envío o por paquetes. Con cientos de citas al mes, es un gasto relevante.
          </li>
          <li>
            <strong>Olvidar la migración.</strong> Pregunta cómo importar tus pacientes e historiales, y
            cuánto cuesta (si cuesta) que lo haga el fabricante.
          </li>
          <li>
            <strong>No comprobar la salida.</strong> Antes de firmar, verifica que puedes exportar tus
            datos (pacientes, citas, facturas) en un formato usable si un día cambias de programa.
          </li>
          <li>
            <strong>Decidir por la comparativa del propio fabricante.</strong> Todos se ponen primeros en
            la suya. Contrasta funciones y precios en fuentes independientes y en la web oficial de
            precios de cada uno.
          </li>
          <li>
            <strong>Ignorar VeriFactu hasta el último momento.</strong> Aunque las fechas se han movido,
            cambiar de programa con la obligación encima es la peor negociación posible.
          </li>
        </ul>

        <h2 id="4-checklist-para-tu-prueba-gratuita" className="pt-2 text-xl font-bold text-primary">4. Checklist para tu prueba gratuita</h2>
        <p>
          La mayoría de fabricantes ofrece entre 7 y 30 días de prueba, a menudo sin tarjeta. No la uses
          para «mirar pantallas»: úsala para trabajar. Esto es lo mínimo que deberías completar antes de
          pagar:
        </p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>Crea la agenda de una semana real con tus profesionales, bloqueos y tipos de sesión.</li>
          <li>Da de alta 10 pacientes reales y registra la evolución de varias sesiones.</li>
          <li>Vende un bono de sesiones y comprueba que se descuenta y avisa al agotarse.</li>
          <li>Activa la cita online y haz una reserva como si fueras un paciente, desde el móvil.</li>
          <li>Envía recordatorios por WhatsApp/SMS y anota cuánto cuesta cada mensaje.</li>
          <li>Emite una factura y comprueba cómo queda registrada de cara a VeriFactu o TicketBAI.</li>
          <li>Exporta pacientes, citas y facturas: ¿el archivo es usable fuera del programa?</li>
          <li>Escribe a soporte con una duda real y mide tiempo y calidad de la respuesta.</li>
          <li>
            Calcula el coste con tu equipo de hoy y con el de dentro de un año en la{" "}
            <Link href="/calculadora-precio" className="font-medium text-primary hover:underline">
              calculadora
            </Link>
            .
          </li>
        </ol>

        <h2 id="5-por-donde-empezar" className="pt-2 text-xl font-bold text-primary">5. Por dónde empezar</h2>
        <p>
          Empieza por la{" "}
          <Link href="/software-fisioterapia" className="font-medium text-primary hover:underline">
            comparativa de software de fisioterapia
          </Link>
          , ordenada por precio de entrada verificado, y quédate con dos o tres finalistas. Después lee
          sus fichas completas — por ejemplo{" "}
          <Link href="/herramienta/serenna" className="font-medium text-primary hover:underline">
            Serenna
          </Link>
          ,{" "}
          <Link href="/herramienta/tufisio" className="font-medium text-primary hover:underline">
            TUFISIO
          </Link>{" "}
          o{" "}
          <Link href="/herramienta/tactivo" className="font-medium text-primary hover:underline">
            Tactivo
          </Link>{" "}
          — y enfréntalos en las comparaciones por pares antes de pedir la prueba.
        </p>

        <h2 id="preguntas-frecuentes" className="pt-2 text-xl font-bold text-primary">Preguntas frecuentes</h2>
        <div className="space-y-4">
          {faq.map((f) => (
            <div key={f.q}>
              <h3 className="font-display font-bold text-neutral-900">{f.q}</h3>
              <p className="mt-1 text-sm">{f.a}</p>
            </div>
          ))}
        </div>

        <p className="pt-4 text-xs leading-relaxed text-neutral-500">
          {AVISO_PRECIOS} Datos de esta guía verificados en la web oficial de cada fabricante el{" "}
          {FECHA_VERIFICACION_TEXTO}. Somos un comparador independiente: ningún fabricante paga por su posición
          en esta guía.
        </p>
      </div>
    </article>
  );
}
