import {DateTime} from "luxon";

import {dataMovimientos} from "./movimientos.js";
import {useDashboardFilters} from "@/stores/contexto/filterStore";
import {LOCALE_TABLERO, DIVISA_TABLERO, GRANULARIDADES_FLUJO, TOKENS_FLUJO, TRAZO_FLUJO, FLUJO_COPY} from "./dashBoardConstants.js";

const MILLON = 1e6;
const MIL = 1e3;

const formatoMoneda = new Intl.NumberFormat(LOCALE_TABLERO, {
  style: "currency",
  currency: DIVISA_TABLERO,
  maximumFractionDigits: 0,
});
const formatoEje = new Intl.NumberFormat(LOCALE_TABLERO, {maximumFractionDigits: 1});

/**
 * Formatea un monto como moneda del tablero.
 * @param {number|null|undefined} valor Monto; vacío se muestra como cero.
 * @returns {string} Monto listo para mostrar, p. ej. "$ 1.460.000".
 */
export const monedaFlujo = (valor) => formatoMoneda.format(Number(valor) || 0).replace(/ /g, " ");

/**
 * Etiqueta corta del eje Y.
 * @param {number} valor Monto de la línea guía.
 * @returns {string} "1,5 M", "820 k" o "0".
 */
export function etiquetaEje(valor) {
  if (valor >= MILLON) return `${formatoEje.format(valor / MILLON)} M`;
  if (valor >= MIL) return `${Math.round(valor / MIL)} k`;
  return String(Math.round(valor));
}

/**
 * Formatea una fecha con el locale del tablero, sin el punto de las abreviaturas y con mayúscula inicial.
 * @param {DateTime} fecha Fecha a formatear.
 * @param {string} formato Formato de Luxon.
 * @returns {string} Texto, p. ej. "Dic 26".
 */
function textoDeFecha(fecha, formato) {
  const texto = fecha.setLocale(LOCALE_TABLERO).toFormat(formato).replaceAll(".", "");
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

/**
 * Elige cómo agrupar la gráfica según el largo del rango.
 * @param {DateTime} inicio Inicio del rango.
 * @param {DateTime} fin Fin del rango.
 * @returns {{unidad: string, nombre: string, formatoEtiqueta: string, formatoDetalle: string}} Granularidad a usar.
 */
export function granularidadDe(inicio, fin) {
  const dias = fin.diff(inicio, "days").days;
  return GRANULARIDADES_FLUJO.find((g) => dias <= g.maxDias) ?? GRANULARIDADES_FLUJO.at(-1);
}

/**
 * Parte el rango filtrado en tramos (días, semanas, meses o años), recortando el primero y el último al rango.
 * @param {Date|null} inicioJS Inicio del rango del filtro.
 * @param {Date|null} finJS Fin del rango del filtro.
 * @returns {{granularidad: object|null, tramos: Array<{inicio: DateTime, fin: DateTime, etiqueta: string, detalle: string}>}}
 */
export function tramosDelRango(inicioJS, finJS) {
  const inicio = DateTime.fromJSDate(inicioJS);
  const fin = DateTime.fromJSDate(finJS);
  if (!inicio.isValid || !fin.isValid || fin < inicio) return {granularidad: null, tramos: []};

  const granularidad = granularidadDe(inicio, fin);
  const {unidad, formatoEtiqueta, formatoDetalle} = granularidad;
  const tramos = [];
  for (let cursor = inicio.startOf(unidad); cursor <= fin; cursor = cursor.plus({[unidad]: 1})) {
    const desde = DateTime.max(cursor, inicio);
    tramos.push({
      inicio: desde,
      fin: DateTime.min(cursor.endOf(unidad), fin),
      etiqueta: textoDeFecha(desde, formatoEtiqueta),
      detalle: textoDeFecha(desde, formatoDetalle),
    });
  }
  return {granularidad, tramos};
}

/**
 * Pide los totales de cada tramo del rango filtrado, con los filtros de cuentas y categorías vigentes.
 * La API recibe fechas JS: la conversión desde Luxon ocurre aquí.
 * @returns {Promise<{nombreUnidad: string, serie: Array<{etiqueta: string, detalle: string, ingresos: number, gastos: number}>}>}
 */
export async function pedirFlujo() {
  const filterStore = useDashboardFilters();
  const {totalesDelRango} = dataMovimientos();
  const {granularidad, tramos} = tramosDelRango(filterStore.fechaInicio, filterStore.fechaFin);
  const respuestas = await Promise.all(tramos.map((t) => totalesDelRango(t.inicio.toJSDate(), t.fin.toJSDate())));
  const serie = tramos.map(({etiqueta, detalle}, i) => {
    const totales = respuestas[i]?.data?.data ?? {};
    return {etiqueta, detalle, ingresos: totales.totalIngresado ?? 0, gastos: totales.totalEgresado ?? 0};
  });
  return {nombreUnidad: granularidad?.nombre ?? "", serie};
}

/**
 * Lee de un elemento dentro de `.tema` los colores y la fuente que necesita el lienzo de la gráfica.
 * @param {HTMLElement|null} elemento Nodo dentro de `.tema`.
 * @returns {Record<string, string>} Valor de cada token de `TOKENS_FLUJO`, con la misma clave.
 */
export function leerTokensFlujo(elemento) {
  if (!elemento) return {};
  const estilos = getComputedStyle(elemento);
  return Object.fromEntries(Object.entries(TOKENS_FLUJO).map(([clave, token]) => [clave, estilos.getPropertyValue(token).trim()]));
}

/**
 * Datos para Chart.js: una línea con área para ingresos y otra para gastos.
 * @param {Array<{etiqueta: string, ingresos: number, gastos: number}>} serie Totales por tramo.
 * @param {Record<string, string>} tokens Colores leídos con `leerTokensFlujo`.
 * @returns {{labels: string[], datasets: object[]}}
 */
export function datosFlujo(serie, tokens) {
  const linea = (clave, nombre, color, fondo) => ({
    label: nombre,
    data: serie.map((t) => t?.[clave] ?? 0),
    borderColor: color,
    backgroundColor: fondo,
    pointBackgroundColor: color,
    fill: true,
    tension: TRAZO_FLUJO.CURVA,
    borderWidth: TRAZO_FLUJO.GROSOR,
    pointRadius: TRAZO_FLUJO.PUNTO,
    pointHoverRadius: TRAZO_FLUJO.PUNTO_ACTIVO,
  });
  return {
    labels: serie.map((t) => t?.etiqueta ?? ""),
    datasets: [
      linea("ingresos", FLUJO_COPY.INGRESOS, tokens.ingresos, tokens.ingresosFondo),
      linea("gastos", FLUJO_COPY.GASTOS, tokens.gastos, tokens.gastosFondo),
    ],
  };
}

/**
 * Opciones de Chart.js: ejes con montos abreviados, tooltip con el monto exacto y la leyenda propia de la tarjeta.
 * @param {Array<{detalle: string}>} serie Totales por tramo (para el título del tooltip).
 * @param {Record<string, string>} tokens Colores y fuente leídos con `leerTokensFlujo`.
 * @param {boolean} reducirMovimiento Si el sistema pide reducir animaciones (MOV-4).
 * @returns {object}
 */
export function opcionesFlujo(serie, tokens, reducirMovimiento) {
  const fuente = {family: tokens.fuente, size: TRAZO_FLUJO.TEXTO_EJE, weight: "600"};
  return {
    maintainAspectRatio: false,
    ...(reducirMovimiento && {animation: false}),
    interaction: {mode: "index", intersect: false},
    plugins: {
      legend: {display: false},
      tooltip: {
        callbacks: {
          title: (items) => serie[items?.[0]?.dataIndex]?.detalle ?? "",
          label: (item) => `${item?.dataset?.label ?? ""}: ${monedaFlujo(item?.parsed?.y)}`,
        },
      },
    },
    scales: {
      x: {grid: {display: false}, border: {display: false}, ticks: {color: tokens.texto, font: fuente}},
      y: {
        beginAtZero: true,
        border: {display: false},
        grid: {color: tokens.guias},
        ticks: {color: tokens.texto, font: fuente, maxTicksLimit: 5, callback: (valor) => etiquetaEje(valor)},
      },
    },
  };
}

/**
 * Descripción accesible de la gráfica, con los totales del último tramo.
 * @param {Array<{detalle: string, ingresos: number, gastos: number}>} serie Totales por tramo.
 * @returns {string}
 */
export function descripcionFlujo(serie) {
  const ultimo = serie?.at(-1);
  if (!ultimo) return FLUJO_COPY.TITULO;
  return FLUJO_COPY.aria(ultimo.detalle, monedaFlujo(ultimo.ingresos), monedaFlujo(ultimo.gastos));
}
