/**
 * Checklist de migración de software de clínica (J33): cambiar de programa
 * sin perder pacientes, agenda ni facturación. Lógica pura, sin
 * dependencias: se prueba con node --test.
 *
 * Reglas: la checklist es orientación práctica, no asesoramiento legal ni
 * fiscal; los puntos de RGPD/VeriFactu piden confirmación por escrito al
 * fabricante y, si hay duda, a un asesor. Ningún punto afirma que un
 * programa concreto exporte o importe algo: eso se comprueba en la
 * prueba de exportación, antes de cancelar nada.
 */

export type PuntoMigracion = {
  id: string;
  titulo: string;
  detalle: string;
};

export type FaseMigracion = {
  id: string;
  titulo: string;
  cuando: string;
  puntos: PuntoMigracion[];
};

export const FASES_MIGRACION: FaseMigracion[] = [
  {
    id: "antes-de-firmar",
    titulo: "1. Antes de firmar con el nuevo programa",
    cuando: "Cuando aún puedes decir que no: todo lo importante, por escrito.",
    puntos: [
      {
        id: "exportacion-escrito",
        titulo: "Exportación completa por escrito",
        detalle:
          "Pregunta al programa nuevo (y revisa tu contrato actual) qué datos podrás exportar si un día te vas: pacientes, agenda, historias, documentos y facturas, en qué formato (CSV/Excel u otro), en qué plazo y con qué coste. Si la respuesta es «ya lo veremos», trátalo como un no.",
      },
      {
        id: "importacion-escrito",
        titulo: "Qué importa el nuevo programa, y qué no",
        detalle:
          "Pide por escrito qué entra en la importación (pacientes, citas futuras, historias, bonos, saldos) y qué no entra nunca. Lo que no entre tendrás que moverlo a mano: cuenta esas horas antes de firmar, no después.",
      },
      {
        id: "permanencia-baja",
        titulo: "Permanencia, preaviso y datos tras la baja",
        detalle:
          "Revisa en ambos contratos: permanencia, plazo de preaviso para cancelar y cuánto tiempo conservas acceso de lectura a tus datos tras la baja. El acceso de lectura es tu red de seguridad si algo falta.",
      },
      {
        id: "coste-total",
        titulo: "Coste total de tu equipo, con extras",
        detalle:
          "Precio por tu tamaño de equipo según el tramo publicado, más los extras que de verdad usarás: WhatsApp o SMS, migración, formación, centros o salas adicionales. El precio de entrada de un solo profesional no es tu factura.",
      },
      {
        id: "verifactu-declaracion",
        titulo: "VeriFactu: declaración responsable localizada",
        detalle:
          "No basta con que la web diga «compatible con VeriFactu»: busca la declaración responsable publicada por el fabricante. Si no la localizas, pídesela por escrito antes de migrar tu facturación.",
      },
      {
        id: "rgpd-encargado",
        titulo: "Contrato de encargado del tratamiento (RGPD)",
        detalle:
          "El programa tratará datos de salud de tus pacientes: pide el contrato de encargado del tratamiento, dónde se alojan los datos y qué subencargados intervienen. Si algo no te cuadra, consúltalo con tu asesor de protección de datos antes de firmar.",
      },
    ],
  },
  {
    id: "inventario",
    titulo: "2. Inventario: todo lo que tiene que viajar",
    cuando: "Antes de exportar nada: la lista contra la que comprobarás la migración.",
    puntos: [
      {
        id: "pacientes",
        titulo: "Pacientes y datos de contacto",
        detalle:
          "Cuenta cuántos pacientes hay en el programa actual y qué campos guardas de cada uno (teléfono, correo, fecha de nacimiento, consentimientos). Ese total es tu cifra de control tras importar.",
      },
      {
        id: "agenda-futura",
        titulo: "Agenda futura ya reservada",
        detalle:
          "Citas ya reservadas, sesiones recurrentes y bloqueos de agenda (vacaciones, festivos). Anota cuántas citas futuras hay: ninguna puede quedarse solo en el programa viejo.",
      },
      {
        id: "historias-documentos",
        titulo: "Historias clínicas y documentos adjuntos",
        detalle:
          "Notas de evolución, valoraciones, consentimientos firmados y adjuntos (informes, imágenes). Comprueba si viajan con el paciente o si solo existen dentro del programa actual.",
      },
      {
        id: "bonos-saldos",
        titulo: "Bonos, sesiones pendientes y saldos",
        detalle:
          "Bonos a medias, sesiones pagadas sin consumir y cantidades pendientes de cobro por paciente. Es el punto que más reclamaciones genera si se pierde: déjalo por escrito paciente a paciente si hace falta.",
      },
      {
        id: "facturacion",
        titulo: "Facturación: series, numeración y pendientes",
        detalle:
          "Series de facturación, último número emitido de cada serie, facturas pendientes de cobro y, si ya emites con VeriFactu, cómo quedan los registros ya enviados. La numeración no puede duplicarse ni saltar sin explicación.",
      },
      {
        id: "catalogo-plantillas",
        titulo: "Servicios, precios, equipo y plantillas",
        detalle:
          "Catálogo de servicios y precios, profesionales, salas, horarios, y las plantillas que usas (consentimientos, recordatorios, correos). Recrearlas desde cero lleva más tiempo del que parece.",
      },
    ],
  },
  {
    id: "prueba-exportacion",
    titulo: "3. Prueba de exportación (antes de cancelar nada)",
    cuando: "El paso que separa una migración tranquila de un disgusto.",
    puntos: [
      {
        id: "exportar-y-abrir",
        titulo: "Exporta y abre el fichero de verdad",
        detalle:
          "Haz la exportación completa del programa actual y abre el resultado: cuenta los pacientes y compáralo con tu inventario, y revisa que teléfono, correo y notas vienen en campos utilizables, no pegados en un solo texto.",
      },
      {
        id: "adjuntos-comprobar",
        titulo: "Comprueba historias y adjuntos en la exportación",
        detalle:
          "Busca en lo exportado a dos o tres pacientes que conozcas bien: ¿están sus notas, sus consentimientos y sus documentos, y se entiende a qué paciente pertenece cada cosa?",
      },
      {
        id: "copia-segura",
        titulo: "Guarda la copia en un sitio seguro",
        detalle:
          "La exportación contiene datos de salud: guárdala con acceso restringido a quien la necesite, nunca en un correo sin proteger ni en una carpeta compartida con todo el equipo. Borra las copias temporales cuando termines.",
      },
      {
        id: "no-cancelar-aun",
        titulo: "No canceles el programa actual todavía",
        detalle:
          "La baja se pide al final, con la migración verificada. Cancelar antes para «ahorrar un mes» es la forma más rápida de quedarte sin acceso a tus propios datos.",
      },
    ],
  },
  {
    id: "migracion",
    titulo: "4. Migración y periodo en paralelo",
    cuando: "El cambio en sí: un responsable, una fecha floja y comprobación con números.",
    puntos: [
      {
        id: "fecha-responsable",
        titulo: "Fecha de corte y una persona responsable",
        detalle:
          "Elige un día de poca agenda (o el fin de semana) y nombra a una sola persona responsable de la migración. Dos personas importando «cada una su parte» duplican pacientes.",
      },
      {
        id: "contar-antes-despues",
        titulo: "Cuenta registros antes y después",
        detalle:
          "Pacientes, citas futuras, bonos activos y facturas pendientes: los totales del programa nuevo tienen que cuadrar con tu inventario, o la diferencia tiene que tener explicación escrita.",
      },
      {
        id: "muestreo-pacientes",
        titulo: "Muestreo de pacientes conocidos",
        detalle:
          "Abre en el programa nuevo a varios pacientes que conozcas: contacto, próxima cita, historial, bono y saldo. Si el muestreo falla, no sigas: corrige la importación antes de trabajar encima.",
      },
      {
        id: "agenda-14-dias",
        titulo: "Revisa la agenda de los próximos 14 días cita a cita",
        detalle:
          "Compara la agenda de las dos próximas semanas entre el programa viejo y el nuevo. Es donde un error se convierte en un paciente esperando en recepción.",
      },
      {
        id: "paralelo-lectura",
        titulo: "Programa viejo en solo lectura durante el paralelo",
        detalle:
          "Durante las primeras semanas, el programa actual se consulta pero no se escribe en él: todo lo nuevo nace en el programa nuevo. Si se escribe en los dos, ninguno de los dos es verdad.",
      },
      {
        id: "formacion-permisos",
        titulo: "Equipo formado y permisos por rol",
        detalle:
          "Que cada persona sepa hacer su trabajo diario (agendar, cobrar, facturar) antes del primer día, y que cada rol vea solo los datos que necesita.",
      },
    ],
  },
  {
    id: "pacientes",
    titulo: "5. Comunicación con tus pacientes",
    cuando: "Para que nadie reserve en el sitio equivocado ni deje de recibir recordatorios.",
    puntos: [
      {
        id: "enlace-cita",
        titulo: "Actualiza el enlace de cita online en todas partes",
        detalle:
          "Web, ficha de Google, Instagram, WhatsApp y cualquier directorio donde aparezcas: el enlace antiguo deja de funcionar el día que canceles, y cada reserva perdida es un paciente que no vuelve.",
      },
      {
        id: "recordatorios",
        titulo: "Comprueba los recordatorios con una cita de prueba",
        detalle:
          "Reserva una cita para ti y verifica que el recordatorio llega, desde qué número o correo sale y qué texto lleva. Revisa también que solo se envía a quien debe recibirlo.",
      },
      {
        id: "aviso-pacientes",
        titulo: "Avisa solo si cambia algo para el paciente",
        detalle:
          "Si cambia el enlace de reserva, el remitente de los mensajes o cómo confirman su cita, un aviso breve en recepción y en tus canales. Si para el paciente no cambia nada, no hace falta ruido.",
      },
    ],
  },
  {
    id: "cierre",
    titulo: "6. Primera semana y cierre",
    cuando: "Verificar con dinero real y cerrar el programa viejo sin prisa.",
    puntos: [
      {
        id: "primera-factura",
        titulo: "Primera factura revisada al detalle",
        detalle:
          "Numeración correlativa con la serie anterior, datos fiscales correctos y, si aplica, registro VeriFactu generado. La primera semana es cuando se caza un error de serie, no en la gestoría a fin de trimestre.",
      },
      {
        id: "copia-final",
        titulo: "Copia final del programa viejo antes de la baja",
        detalle:
          "Última exportación completa y guardada en sitio seguro, aunque creas que ya no la necesitas. Es tu archivo histórico si dentro de un año alguien reclama una factura o un consentimiento.",
      },
      {
        id: "baja-confirmada",
        titulo: "Baja pedida y confirmada por escrito",
        detalle:
          "Con todo verificado, pide la baja respetando el preaviso y guarda la confirmación. Pregunta también cuándo se borran tus datos de sus sistemas y pide que te lo confirmen.",
      },
      {
        id: "documentos-guardados",
        titulo: "Contratos y facturas de ambos programas guardados",
        detalle:
          "Contrato, condiciones aceptadas y facturas de los dos programas, en la misma carpeta que la copia final. Si un día hay una reclamación, lo tendrás todo junto.",
      },
    ],
  },
];

export const TODOS_IDS: string[] = FASES_MIGRACION.flatMap((f) =>
  f.puntos.map((p) => p.id),
);

/** Ids marcados válidos, sin duplicados y en el orden de la checklist. */
export function normalizarHechos(pedidos: string[]): string[] {
  const conjunto = new Set(pedidos.map((id) => id.trim().toLowerCase()));
  return TODOS_IDS.filter((id) => conjunto.has(id));
}

/** Hechos desde el parámetro ?hecho=a,b,c de la URL compartida. */
export function hechosDesdeParametro(parametro: string | null): string[] {
  if (!parametro) return [];
  return normalizarHechos(parametro.split(","));
}

export type Progreso = { hechos: number; total: number; porcentaje: number };

export function progreso(hechos: string[]): Progreso {
  const validos = normalizarHechos(hechos);
  const total = TODOS_IDS.length;
  return {
    hechos: validos.length,
    total,
    porcentaje: total === 0 ? 100 : Math.round((validos.length / total) * 100),
  };
}

export function progresoFase(fase: FaseMigracion, hechos: string[]): Progreso {
  const conjunto = new Set(normalizarHechos(hechos));
  const total = fase.puntos.length;
  const marcados = fase.puntos.filter((p) => conjunto.has(p.id)).length;
  return {
    hechos: marcados,
    total,
    porcentaje: total === 0 ? 100 : Math.round((marcados / total) * 100),
  };
}

/** Puntos que faltan, en orden de fase, para copiar y repartir. */
export function pendientes(hechos: string[]): { fase: string; titulo: string }[] {
  const conjunto = new Set(normalizarHechos(hechos));
  const faltan: { fase: string; titulo: string }[] = [];
  for (const fase of FASES_MIGRACION) {
    for (const punto of fase.puntos) {
      if (!conjunto.has(punto.id)) faltan.push({ fase: fase.titulo, titulo: punto.titulo });
    }
  }
  return faltan;
}

/** Texto listo para pegar en un correo o nota del equipo. */
export function textoPendientes(hechos: string[]): string {
  const faltan = pendientes(hechos);
  const p = progreso(hechos);
  if (faltan.length === 0) {
    return `Checklist de migración de software completada (${p.hechos}/${p.total}). ClinicaSoftware.es/checklist-migracion`;
  }
  const lineas = [
    `Checklist de migración de software: ${p.hechos}/${p.total} hechos. Pendiente:`,
  ];
  let faseActual = "";
  for (const item of faltan) {
    if (item.fase !== faseActual) {
      faseActual = item.fase;
      lineas.push("", faseActual);
    }
    lineas.push(`- ${item.titulo}`);
  }
  lineas.push("", "ClinicaSoftware.es/checklist-migracion");
  return lineas.join("\n");
}
