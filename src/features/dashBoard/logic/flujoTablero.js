import {DateTime} from "luxon";

import {dataMovimientos} from "./movimientos.js";
import {useDashboardFilters} from "@/stores/contexto/filterStore";
import {LOCALE_TABLERO, DIVISA_TABLERO, MESES_FLUJO, HOLGURA_FLUJO} from "./dashBoardConstants.js";

// Lienzo del SVG: se estira al ancho de la tarjeta (preserveAspectRatio="none")
export const ANCHO_FLUJO = 600;
export const ALTO_FLUJO = 200;
const MARGEN_SUPERIOR = 10;
const ALTO_UTIL = ALTO_FLUJO - MARGEN_SUPERIOR;

// Fracciones del máximo donde van las líneas guía, de arriba hacia abajo
export const GUIAS_FLUJO = [1, 0.75, 0.5, 0.25, 0];

const MILLON = 1e6;
const MIL = 1e3;

const formatoMoneda = new Intl.NumberFormat(LOCALE_TABLERO, {
  style: "currency",
  currency: DIVISA_TABLERO,
  maximumFractionDigits: 0,
});
const formatoEje = new Intl.NumberFormat(LOCALE_TABLERO, {maximumFractionDigits: 1});

/** 1460000 -> "$ 1.460.000" */
export const monedaFlujo = (valor) => formatoMoneda.format(Number(valor) || 0).replace(/ /g, " ");

/** Etiqueta del eje Y: "1,5 M", "820 k", "0" */
export function etiquetaEje(valor) {
  if (valor >= MILLON) return `${formatoEje.format(valor / MILLON)} M`;
  if (valor >= MIL) return `${Math.round(valor / MIL)} k`;
  return String(Math.round(valor));
}

// Tres letras siempre: es-CO abrevia septiembre como "sept."
const LETRAS_MES = 3;

const mesCorto = (fecha) => {
  const texto = fecha.setLocale(LOCALE_TABLERO).toFormat("LLL").slice(0, LETRAS_MES);
  return texto.charAt(0).toUpperCase() + texto.slice(1);
};

/** Los últimos meses hasta el del fin del rango, del más antiguo al más reciente */
export function mesesDelFlujo(finJS) {
  const ultimo = DateTime.fromJSDate(finJS).startOf("month");
  return Array.from({length: MESES_FLUJO}, (_, i) => {
    const mes = ultimo.minus({months: MESES_FLUJO - 1 - i});
    return {inicio: mes, fin: mes.endOf("month"), etiqueta: mesCorto(mes), nombre: mes.setLocale(LOCALE_TABLERO).monthLong};
  });
}

/**
 * Pide los totales de cada mes (con los filtros de cuentas y categorías vigentes).
 * La API recibe fechas JS: la conversión desde Luxon ocurre aquí.
 */
export async function pedirFlujoMensual() {
  const filterStore = useDashboardFilters();
  const {totalesDelRango} = dataMovimientos();
  const meses = mesesDelFlujo(filterStore.fechaFin);
  const respuestas = await Promise.all(meses.map((m) => totalesDelRango(m.inicio.toJSDate(), m.fin.toJSDate())));
  return meses.map(({etiqueta, nombre}, i) => {
    const {totalIngresado = 0, totalEgresado = 0} = respuestas[i]?.data.data ?? {};
    return {etiqueta, nombre, ingresos: totalIngresado, gastos: totalEgresado};
  });
}

// Múltiplos (por potencia de 10) que se dejan dividir en cuartos redondos: 12 k -> 3 k, 6 k, 9 k
const TECHOS_REDONDOS = [1, 1.2, 1.6, 2, 2.4, 3, 4, 5, 6, 8, 10];

/** Valor de la línea guía superior: el máximo con holgura, redondeado hacia arriba a una cifra limpia */
export function techoDe(serie) {
  const bruto = Math.max(0, ...serie.flatMap((m) => [m.ingresos, m.gastos])) * HOLGURA_FLUJO;
  if (!bruto) return MILLON;
  const potencia = 10 ** Math.floor(Math.log10(bruto));
  return TECHOS_REDONDOS.find((m) => m * potencia >= bruto) * potencia;
}

const xDe = (i, total) => (total > 1 ? (i / (total - 1)) * ANCHO_FLUJO : 0);
export const yDe = (valor, techo) => ALTO_FLUJO - (valor / techo) * ALTO_UTIL;

/** Trazo suave (curvas de Bézier) que une los valores */
export function trazoSuave(valores, techo) {
  return valores
    .map((v, i) => {
      const x = xDe(i, valores.length);
      const y = yDe(v, techo).toFixed(1);
      if (i === 0) return `M${x},${y}`;
      const medio = ((xDe(i - 1, valores.length) + x) / 2).toFixed(1);
      const yPrevio = yDe(valores[i - 1], techo).toFixed(1);
      return `C${medio},${yPrevio} ${medio},${y} ${x.toFixed(1)},${y}`;
    })
    .join(" ");
}

/** Área bajo un trazo, cerrada contra el eje inferior */
export const areaDe = (trazo) => `${trazo} L${ANCHO_FLUJO},${ALTO_FLUJO} L0,${ALTO_FLUJO} Z`;

/** Posición en porcentaje (para elementos HTML sobre el SVG) de una fracción del alto */
export const porcentajeAlto = (y) => `${(y / ALTO_FLUJO) * 100}%`;
