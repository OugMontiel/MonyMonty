import {LOCALE_DONA, DIVISA_DONA, PALETA_DONA, TOKENS_DONA, COLOR_CATEGORIA_VALIDO, TRAZO_DONA} from "./donaConstants.js";

const MILLON = 1e6;
const MIL = 1e3;

const formatoMoneda = new Intl.NumberFormat(LOCALE_DONA, {
  style: "currency",
  currency: DIVISA_DONA,
  maximumFractionDigits: 0,
});
const formatoMillones = new Intl.NumberFormat(LOCALE_DONA, {minimumFractionDigits: 2, maximumFractionDigits: 2});
const formatoMiles = new Intl.NumberFormat(LOCALE_DONA, {maximumFractionDigits: 0});

/**
 * Formatea un monto como moneda del tablero.
 * @param {number|null|undefined} valor Monto; vacío se muestra como cero.
 * @returns {string} Monto listo para mostrar, p. ej. "$ 1.460.000".
 */
export const monedaDona = (valor) => formatoMoneda.format(Number(valor) || 0).replaceAll(" ", " ");

/**
 * Monto corto para el centro de la dona.
 * @param {number} valor Monto total.
 * @returns {string} "$ 2,36 M", "$ 820 mil" o "$ 900".
 */
export function montoCorto(valor) {
  if (valor >= MILLON) return `$ ${formatoMillones.format(valor / MILLON)} M`;
  if (valor >= MIL) return `$ ${formatoMiles.format(valor / MIL)} mil`;
  return monedaDona(valor);
}

/**
 * Porcentaje redondeado para la lista.
 * @param {number} valor Porcentaje, p. ej. 37.6.
 * @returns {string} "38 %".
 */
export const porcentajeRedondo = (valor) => `${Math.round(valor)} %`;

/**
 * Lee de un elemento dentro de `.tema` los colores que necesita el lienzo de la dona.
 * @param {HTMLElement|null} elemento Nodo dentro de `.tema`.
 * @returns {{paleta: string[], borde: string}} Paleta de categorías y color del borde entre arcos.
 */
export function leerTokensDona(elemento) {
  if (!elemento) return {paleta: [], borde: ""};
  const estilos = getComputedStyle(elemento);
  const leer = (token) => estilos.getPropertyValue(token).trim();
  return {paleta: PALETA_DONA.map(leer), borde: leer(TOKENS_DONA.borde)};
}

/**
 * Color de una categoría: el suyo si es válido; si no, el de la paleta según su posición.
 * @param {string|null|undefined} color Color guardado en la categoría.
 * @param {number} indice Posición de la categoría en el ranking.
 * @param {string[]} paleta Colores resueltos de la paleta.
 * @returns {string}
 */
function colorDeCategoria(color, indice, paleta) {
  if (COLOR_CATEGORIA_VALIDO.test(color ?? "")) return color;
  return paleta?.length ? paleta[indice % paleta.length] : "";
}

/**
 * Ranking de la API -> grupos de la dona, de mayor a menor gasto.
 * El porcentaje se recalcula con los montos para que la dona siempre sume 100.
 * @param {Array<object>|null|undefined} ranking Respuesta de `movimiento/ranking`.
 * @param {string[]} paleta Colores resueltos de la paleta.
 * @returns {{total: number, grupos: Array<{id: string, nombre: string, monto: number, color: string, porcentaje: number}>}}
 */
export function gruposDelRanking(ranking, paleta) {
  const grupos = (ranking ?? [])
    .filter((c) => (c?.montoCategoria ?? 0) > 0)
    .sort((a, b) => b.montoCategoria - a.montoCategoria)
    .map((c, i) => ({
      id: c.categoriaId ?? c._id,
      nombre: c.labelCategoria ?? "",
      monto: c.montoCategoria,
      color: colorDeCategoria(c.colorCategoria, i, paleta),
    }));
  const total = grupos.reduce((suma, g) => suma + g.monto, 0);
  return {total, grupos: grupos.map((g) => ({...g, porcentaje: total ? (g.monto / total) * 100 : 0}))};
}

/**
 * Datos para Chart.js: un arco por categoría.
 * @param {Array<{nombre: string, monto: number, color: string}>} grupos Grupos de la dona.
 * @param {{borde: string}} tokens Colores leídos con `leerTokensDona`.
 * @returns {{labels: string[], datasets: object[]}}
 */
export function datosDona(grupos, tokens) {
  return {
    labels: grupos.map((g) => g.nombre),
    datasets: [
      {
        data: grupos.map((g) => g.monto),
        backgroundColor: grupos.map((g) => g.color),
        borderColor: tokens?.borde ?? "",
        borderWidth: grupos.length > 1 ? TRAZO_DONA.BORDE : 0,
        borderRadius: TRAZO_DONA.RADIO,
        hoverOffset: TRAZO_DONA.RESALTE,
      },
    ],
  };
}

/**
 * Opciones de Chart.js: anillo sin leyenda (la lista de la tarjeta hace de leyenda) y tooltip con monto y porcentaje.
 * @param {Array<{monto: number, porcentaje: number}>} grupos Grupos de la dona.
 * @param {{reducirMovimiento: boolean, alTocar: (indice: number) => void}} config Animación (MOV-4) y acción al tocar un arco.
 * @returns {object}
 */
export function opcionesDona(grupos, {reducirMovimiento, alTocar}) {
  return {
    cutout: TRAZO_DONA.CORTE,
    maintainAspectRatio: false,
    ...(reducirMovimiento && {animation: false}),
    onClick: (_evento, elementos) => {
      const indice = elementos?.[0]?.index;
      if (indice !== undefined) alTocar(indice);
    },
    plugins: {
      legend: {display: false},
      tooltip: {
        callbacks: {
          label: (item) => {
            const grupo = grupos[item?.dataIndex];
            return grupo ? ` ${monedaDona(grupo.monto)} · ${porcentajeRedondo(grupo.porcentaje)}` : "";
          },
        },
      },
    },
  };
}
