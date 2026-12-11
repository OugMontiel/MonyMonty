import {DateTime} from "luxon";

import {LOCALE_TABLERO, DIVISA_TABLERO, UNIDADES_PERIODO, META_AHORRO_PCT, KPI_COPY} from "./dashBoardConstants.js";

const NBSP = / /g;
// "7 dic": día y mes abreviado, sin el "de" que agrega el formato corto de es-CO
const FORMATO_DIA_CORTO = "d LLL";

const formatoMoneda = new Intl.NumberFormat(LOCALE_TABLERO, {
  style: "currency",
  currency: DIVISA_TABLERO,
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});
const formatoPorcentaje = new Intl.NumberFormat(LOCALE_TABLERO, {maximumFractionDigits: 1});

// ─── Formato ────────────────────────────────────────────────────────────────
/** 1460000 -> "$ 1.460.000" */
export const moneda = (valor) => formatoMoneda.format(Number(valor) || 0).replace(NBSP, " ");

/**
 * Cifra con signo y color: lo negativo va en rojo con "−"; lo positivo lleva "+" en verde solo si
 * `marcarPositivo` (los ingresos); el cero no lleva signo ni color.
 * @returns {{texto: string, clase: string}}
 */
export function cifraConSigno(valor, marcarPositivo = false) {
  if (valor < 0) return {texto: `− ${moneda(-valor)}`, clase: "expense"};
  if (valor > 0 && marcarPositivo) return {texto: `+ ${moneda(valor)}`, clase: "income"};
  return {texto: moneda(valor), clase: ""};
}

/** -8.24 -> "8,2 %" (sin signo: la flecha indica la dirección) */
export const porcentaje = (valor) => `${formatoPorcentaje.format(Math.abs(valor))} %`;

const diaCorto = (fecha) => fecha.setLocale(LOCALE_TABLERO).toFormat(FORMATO_DIA_CORTO).replace(".", "");
const mesLargo = (fecha) => fecha.setLocale(LOCALE_TABLERO).monthLong;
const capitalizar = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1);

// ─── Periodo ────────────────────────────────────────────────────────────────
/**
 * Lee el rango del filtro (fechas JS) y reconoce si es una semana, un mes o un año completos.
 * @returns {{inicio: DateTime, fin: DateTime, unidad: string | null}}
 */
export function periodoDelRango(inicioJS, finJS) {
  const inicio = DateTime.fromJSDate(inicioJS);
  const fin = DateTime.fromJSDate(finJS);
  const unidad = UNIDADES_PERIODO.find((u) => +inicio === +inicio.startOf(u) && fin.hasSame(inicio.endOf(u), "day")) ?? null;
  return {inicio, fin, unidad};
}

/** El rango está completo y en orden: con el DatePicker a medio elegir, `fin` llega null (fecha inválida) */
export const esRangoValido = ({inicio, fin}) => inicio.isValid && fin.isValid && inicio <= fin;

/** El periodo inmediatamente anterior y de igual tamaño: la semana, el mes o el año previos */
export function rangoAnterior({inicio, fin, unidad}) {
  if (unidad) {
    const previo = inicio.minus({[unidad]: 1});
    return [previo.startOf(unidad), previo.endOf(unidad)];
  }
  const finPrevio = inicio.minus({milliseconds: 1});
  return [finPrevio.minus(fin.diff(inicio)), finPrevio];
}

/**
 * Filtro de fechas del periodo anterior, en fechas JS para la API (la conversión desde Luxon ocurre aquí).
 * null si el rango actual no es válido: con fechas nulas el backend no filtraría por fecha y la
 * "comparación" sería contra todo el historial.
 */
export function filtroPeriodoAnterior(inicioJS, finJS) {
  const periodo = periodoDelRango(inicioJS, finJS);
  if (!esRangoValido(periodo)) return null;
  const [inicioPrevio, finPrevio] = rangoAnterior(periodo);
  return {fechaInicio: inicioPrevio.toJSDate(), fechaFin: finPrevio.toJSDate()};
}

const esActual = ({inicio, unidad}, ahora) => Boolean(unidad) && inicio.hasSame(ahora, unidad);

const SUBTITULOS = {
  week: (p, actual) => `${actual ? "Esta semana" : "Semana"} · ${diaCorto(p.inicio)} al ${diaCorto(p.fin)}`,
  month: (p, actual, ahora) => (actual ? `Acumulado de ${mesLargo(ahora)}` : `${capitalizar(mesLargo(p.inicio))} de ${p.inicio.year}`),
  year: (p, actual, ahora) => (actual ? `En ${ahora.year}, hasta ${mesLargo(ahora)}` : `Año ${p.inicio.year}`),
};

/** "Acumulado de diciembre", "Esta semana · 1 al 7 dic", "Del 3 nov al 15 dic" */
export function subtituloPeriodo(periodo, ahora = DateTime.now()) {
  const subtitulo = SUBTITULOS[periodo.unidad];
  if (!subtitulo) return `Del ${diaCorto(periodo.inicio)} al ${diaCorto(periodo.fin)}`;
  return subtitulo(periodo, esActual(periodo, ahora), ahora);
}

/** Nombre corto del periodo para frases: "esta semana", "diciembre", "2026", "este periodo" */
export function periodoCorto(periodo) {
  if (periodo.unidad === "week") return "esta semana";
  if (periodo.unidad === "month") return mesLargo(periodo.inicio);
  if (periodo.unidad === "year") return String(periodo.inicio.year);
  return "este periodo";
}

/** Con qué se compara: {vs: "noviembre", que: "en noviembre"} */
export function textoComparacion(periodo) {
  const [inicioPrevio] = rangoAnterior(periodo);
  if (periodo.unidad === "week") return {vs: "la semana pasada", que: "la semana pasada"};
  if (periodo.unidad === "month") return {vs: mesLargo(inicioPrevio), que: `en ${mesLargo(inicioPrevio)}`};
  if (periodo.unidad === "year") return {vs: String(inicioPrevio.year), que: `en ${inicioPrevio.year}`};
  return {vs: "el periodo anterior", que: "el periodo anterior"};
}

// ─── Cálculos ───────────────────────────────────────────────────────────────
/** Cambio porcentual frente al periodo anterior; null si antes no había nada con qué comparar */
export function variacion(actual, anterior) {
  if (!anterior) return null;
  return (actual / anterior - 1) * 100;
}

/** Porcentaje de los ingresos que no se gastó; null sin ingresos */
export function tasaDeAhorro(ingresos, gastos) {
  if (!ingresos) return null;
  return ((ingresos - gastos) / ingresos) * 100;
}

/** Color y mensaje de la tasa de ahorro frente a la meta */
export function tonoDeTasa(tasa) {
  if (tasa >= META_AHORRO_PCT) return {color: "var(--brand)", nota: KPI_COPY.TASA_MUY_BIEN};
  if (tasa >= 0) return {color: "var(--warning)", nota: KPI_COPY.TASA_CERCA};
  return {color: "var(--expense)", nota: KPI_COPY.TASA_NEGATIVA};
}

/** Recorte a 0–100 para el arco del anillo */
export const arcoDe = (valor) => Math.max(0, Math.min(100, valor));
