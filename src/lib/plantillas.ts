/**
 * Plantillas descargables para clínicas (J33): documentos operativos en
 * texto plano para copiar o descargar, sin registro ni correo.
 *
 * Alcance deliberado: solo plantillas de trabajo interno (preguntas a un
 * fabricante, valoración de una demo y registro de una migración). NO se
 * publican plantillas de consentimiento informado ni de historia clínica:
 * son textos legales/clínicos que exigen revisión profesional por
 * especialidad y comunidad autónoma antes de ofrecerlos como reutilizables.
 * Ninguna plantilla pide datos de pacientes.
 */

export type SeccionPlantilla = {
  titulo: string;
  lineas: string[];
};

export type Plantilla = {
  id: string;
  titulo: string;
  paraQue: string;
  fichero: string;
  aviso: string;
  secciones: SeccionPlantilla[];
};

export const PLANTILLAS: Plantilla[] = [
  {
    id: "preguntas-fabricante",
    titulo: "Preguntas para pedir presupuesto a un fabricante",
    paraQue:
      "Para enviar el mismo cuestionario a cada candidato y comparar respuestas por escrito, no promesas de llamada comercial.",
    fichero: "preguntas-fabricante-software-clinica.txt",
    aviso:
      "Rellena los corchetes con tu caso y pide las respuestas por escrito. Si una respuesta queda en «ya lo veremos», trátala como un no.",
    secciones: [
      {
        titulo: "Nuestro caso",
        lineas: [
          "Centro: [nombre] · Especialidad: [fisioterapia / psicología / …]",
          "Equipo: [n.º] profesionales · Centros/salas: [n.º]",
          "Programa actual (si lo hay): [nombre] · Fecha en la que queremos cambiar: [fecha]",
          "Lo que más nos duele hoy: [agenda / ausencias / facturación / …]",
        ],
      },
      {
        titulo: "Coste total, sin sorpresas",
        lineas: [
          "1. ¿Cuánto pagaríamos al mes con nuestro equipo, con IVA y sin IVA? ¿El pago es mensual o anual?",
          "2. ¿Qué incluye ese precio y qué se paga aparte (WhatsApp/SMS, cita online, centros, salas, formación)?",
          "3. ¿Hay coste de alta, migración o implantación? ¿Cuánto, exactamente?",
          "4. Si el equipo crece a [n.º] profesionales, ¿qué plan tocaría y cuánto costaría?",
          "5. ¿Cómo y cuándo pueden cambiar los precios? ¿Nos avisan antes?",
        ],
      },
      {
        titulo: "Funciones que usaremos cada día",
        lineas: [
          "6. Agenda: ¿varias agendas/salas, sesiones recurrentes, bloqueos y lista de espera?",
          "7. Cita online: ¿enlace propio para nuestra web y Google? ¿Pago anticipado o señal?",
          "8. Recordatorios: ¿por WhatsApp, SMS o correo? ¿Cuánto cuesta cada mensaje o el módulo?",
          "9. Historia y notas: ¿plantillas propias, documentos adjuntos y permisos por rol?",
          "10. Bonos y sesiones: ¿control de sesiones consumidas y saldos pendientes por paciente?",
        ],
      },
      {
        titulo: "Facturación, VeriFactu y TicketBAI",
        lineas: [
          "11. ¿El programa declara compatibilidad con VeriFactu? ¿Dónde está publicada su declaración responsable?",
          "12. Si facturamos en País Vasco o Navarra: ¿qué acreditación TicketBAI tiene el programa?",
          "13. ¿Series de facturación, rectificativas y exportación para nuestra gestoría?",
        ],
      },
      {
        titulo: "Datos, RGPD y salida",
        lineas: [
          "14. ¿Firmáis contrato de encargado del tratamiento? ¿Dónde se alojan los datos y qué subencargados intervienen?",
          "15. Si un día nos vamos, ¿qué podemos exportar (pacientes, agenda, historias, documentos, facturas), en qué formato, en qué plazo y con qué coste?",
          "16. ¿Qué importáis desde nuestro programa actual y qué no entra nunca en la importación?",
          "17. Tras la baja, ¿cuánto tiempo conservamos acceso de lectura y cuándo se borran nuestros datos?",
        ],
      },
      {
        titulo: "Contrato y soporte",
        lineas: [
          "18. ¿Permanencia y plazo de preaviso para cancelar?",
          "19. Soporte: ¿canales, horario y tiempo de respuesta comprometido?",
          "20. ¿Qué formación incluye el alta y para cuántas personas?",
        ],
      },
    ],
  },
  {
    id: "valoracion-demo",
    titulo: "Hoja de valoración de una demo",
    paraQue:
      "Para puntuar cada programa con los mismos criterios el mismo día de la demo, antes de que la impresión comercial lo tape todo.",
    fichero: "valoracion-demo-software-clinica.txt",
    aviso:
      "Puntúa solo lo que hayas visto funcionar en la demo (1 = no lo hace o no lo vimos, 5 = lo hace como lo necesitamos). No metas datos reales de pacientes en una demo.",
    secciones: [
      {
        titulo: "Datos de la demo",
        lineas: [
          "Programa: [nombre] · Plan mostrado: [plan] · Fecha: [fecha]",
          "Quién lo ha valorado (rol, sin datos de pacientes): [recepción / profesional / dirección]",
          "Precio dicho en la demo para nuestro equipo: [€/mes, con/sin IVA, pago mensual/anual]",
        ],
      },
      {
        titulo: "Criterios (1–5, con una nota de lo visto)",
        lineas: [
          "Agenda diaria (crear, mover, recurrentes, salas): [ ] Nota: ",
          "Cita online para el paciente: [ ] Nota: ",
          "Recordatorios y confirmación (canal y coste): [ ] Nota: ",
          "Historia, notas y plantillas propias: [ ] Nota: ",
          "Bonos, sesiones y cobros pendientes: [ ] Nota: ",
          "Facturación y VeriFactu (declaración responsable localizada: sí/no): [ ] Nota: ",
          "Permisos por rol y quién ve qué: [ ] Nota: ",
          "Exportación de datos probada o enseñada: [ ] Nota: ",
          "Facilidad para el equipo (sin formación larga): [ ] Nota: ",
          "Soporte y formación incluidos: [ ] Nota: ",
        ],
      },
      {
        titulo: "Cierre",
        lineas: [
          "Lo que más nos ha gustado: ",
          "Lo que nos preocupa o no hemos visto: ",
          "Preguntas que quedan por responder por escrito: ",
          "Coste total estimado para nuestro equipo (con extras): [€/mes]",
          "Veredicto: [ ] seguir  [ ] descartar  [ ] segunda demo con [persona/rol]",
        ],
      },
    ],
  },
  {
    id: "registro-migracion",
    titulo: "Registro de migración e incidencias",
    paraQue:
      "Para dejar por escrito los conteos antes/después y cada incidencia del cambio de programa, junto a la checklist de migración.",
    fichero: "registro-migracion-software-clinica.txt",
    aviso:
      "Solo totales y descripciones generales: no escribas nombres ni datos de pacientes en este registro. Guárdalo con el resto de documentos del cambio.",
    secciones: [
      {
        titulo: "Datos del cambio",
        lineas: [
          "Programa anterior: [nombre] · Programa nuevo: [nombre]",
          "Fecha de corte: [fecha] · Persona responsable: [nombre/rol]",
          "Acceso de lectura al programa anterior hasta: [fecha]",
        ],
      },
      {
        titulo: "Conteos antes / después (tienen que cuadrar o explicarse)",
        lineas: [
          "Pacientes: antes [ ] · después [ ] · diferencia explicada: ",
          "Citas futuras: antes [ ] · después [ ] · diferencia explicada: ",
          "Bonos/sesiones pendientes: antes [ ] · después [ ] · diferencia explicada: ",
          "Facturas pendientes de cobro: antes [ ] · después [ ] · diferencia explicada: ",
          "Último número de factura por serie antes del cambio: ",
          "Primera factura en el programa nuevo revisada (fecha y serie): ",
        ],
      },
      {
        titulo: "Comprobaciones hechas",
        lineas: [
          "[ ] Muestreo de pacientes conocidos (contacto, próxima cita, historial, bono, saldo)",
          "[ ] Agenda de los próximos 14 días revisada cita a cita",
          "[ ] Recordatorio de prueba recibido y remitente comprobado",
          "[ ] Enlace de cita online actualizado (web, Google, redes)",
          "[ ] Copia final del programa anterior guardada en sitio seguro",
          "[ ] Baja del programa anterior pedida y confirmada por escrito",
        ],
      },
      {
        titulo: "Incidencias (una línea por incidencia)",
        lineas: [
          "[fecha] · Qué pasó: · Cómo se resolvió: · Pendiente: ",
          "[fecha] · Qué pasó: · Cómo se resolvió: · Pendiente: ",
          "[fecha] · Qué pasó: · Cómo se resolvió: · Pendiente: ",
        ],
      },
    ],
  },
];

export function plantillaPorId(id: string): Plantilla | undefined {
  return PLANTILLAS.find((p) => p.id === id);
}

/** Texto plano listo para copiar, descargar y rellenar en cualquier editor. */
export function textoPlantilla(plantilla: Plantilla): string {
  const lineas: string[] = [
    plantilla.titulo.toUpperCase(),
    "ClinicaSoftware.es/plantillas — plantilla gratuita, sin registro.",
    "",
    plantilla.aviso,
  ];
  for (const seccion of plantilla.secciones) {
    lineas.push("", seccion.titulo, "-".repeat(seccion.titulo.length));
    for (const linea of seccion.lineas) lineas.push(linea);
  }
  lineas.push(
    "",
    "Antes de firmar, compara coste y VeriFactu con datos verificados:",
    "ClinicaSoftware.es/comparador · ClinicaSoftware.es/checklist-migracion",
  );
  return lineas.join("\n");
}
