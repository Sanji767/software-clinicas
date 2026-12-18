// Calculadora de ausencias (J32): coste de los huecos por no-shows.
// Todo parte de los números que introduce la propia clínica: no usamos
// ninguna media del sector ni prometemos que los recordatorios recuperen
// un porcentaje concreto. El «% recuperable» es un supuesto del usuario,
// etiquetado como tal en la página, y el resultado es aritmética sobre
// ese supuesto, no una previsión.

export interface EntradasAusencias {
  /** Citas agendadas por semana en todo el centro. */
  citasSemana: number;
  /** % de citas que acaban en ausencia sin aviso suficiente (0-100). */
  pctAusencias: number;
  /** Ingreso medio por sesión/cita, en euros. */
  precioSesion: number;
  /** Supuesto del usuario: % de esos huecos que cree que recuperaría
   *  con recordatorios (0-100). No es un dato nuestro. */
  pctRecuperable: number;
  /** Coste mensual extra de recordatorios/software, en euros. */
  costeMensual: number;
}

export interface ResultadoAusencias {
  citasMes: number;
  huecosMes: number;
  perdidaMes: number;
  perdidaAno: number;
  recuperableMes: number;
  /** Recuperable menos coste mensual, bajo el supuesto del usuario. */
  netoMes: number;
  netoAno: number;
  /** Sesiones recuperadas al mes que cubren el coste (null si precio 0). */
  sesionesParaCubrirCoste: number | null;
  /** % de los huecos que hay que recuperar para cubrir el coste
   *  (null si no hay huecos o el precio es 0). Puede superar 100: en ese
   *  caso ni recuperando todos los huecos se cubre el coste. */
  pctHuecosParaCubrirCoste: number | null;
}

/** Semanas medias por mes: 52/12. Visible en la página como supuesto. */
export const SEMANAS_POR_MES = 52 / 12;

function limitar(valor: number, min: number, max: number): number {
  if (!Number.isFinite(valor)) return min;
  return Math.min(max, Math.max(min, valor));
}

export function calcularAusencias(e: EntradasAusencias): ResultadoAusencias {
  const citasSemana = limitar(e.citasSemana, 0, 100000);
  const pctAusencias = limitar(e.pctAusencias, 0, 100);
  const precioSesion = limitar(e.precioSesion, 0, 100000);
  const pctRecuperable = limitar(e.pctRecuperable, 0, 100);
  const costeMensual = limitar(e.costeMensual, 0, 100000);

  const citasMes = citasSemana * SEMANAS_POR_MES;
  const huecosMes = citasMes * (pctAusencias / 100);
  const perdidaMes = huecosMes * precioSesion;
  const recuperableMes = perdidaMes * (pctRecuperable / 100);
  const netoMes = recuperableMes - costeMensual;

  const sesionesParaCubrirCoste =
    precioSesion > 0 ? Math.ceil(costeMensual / precioSesion) : null;
  const pctHuecosParaCubrirCoste =
    huecosMes > 0 && precioSesion > 0
      ? (costeMensual / precioSesion / huecosMes) * 100
      : null;

  return {
    citasMes,
    huecosMes,
    perdidaMes,
    perdidaAno: perdidaMes * 12,
    recuperableMes,
    netoMes,
    netoAno: netoMes * 12,
    sesionesParaCubrirCoste,
    pctHuecosParaCubrirCoste,
  };
}
