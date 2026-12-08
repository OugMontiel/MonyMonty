import {LOCALE_DONA, DIVISA_DONA, PALETA_DONA, SEPARACION_DONA} from "./donaConstants.js";

const MILLON = 1e6;
const MIL = 1e3;

const formatoMoneda = new Intl.NumberFormat(LOCALE_DONA, {
  style: "currency",
  currency: DIVISA_DONA,
  maximumFractionDigits: 0,
});
const formatoMillones = new Intl.NumberFormat(LOCALE_DONA, {minimumFractionDigits: 2, maximumFractionDigits: 2});
const formatoMiles = new Intl.NumberFormat(LOCALE_DONA, {maximumFractionDigits: 0});

/** 1460000 -> "$ 1.460.000" */
export const monedaDona = (valor) => formatoMoneda.format(Number(valor) || 0).replaceAll(" ", " ");

/** Monto corto para el centro de la dona: "$ 2,36 M", "$ 820 mil", "$ 900" */
export function montoCorto(valor) {
  if (valor >= MILLON) return `$ ${formatoMillones.format(valor / MILLON)} M`;
  if (valor >= MIL) return `$ ${formatoMiles.format(valor / MIL)} mil`;
  return monedaDona(valor);
}

/**
 * Ranking de la API -> filas de la dona, de mayor a menor gasto.
 * El porcentaje se recalcula con los montos para que la dona siempre sume 100.
 */
export function gruposDelRanking(ranking = []) {
  const grupos = ranking
    .filter((c) => c.montoCategoria > 0)
    .sort((a, b) => b.montoCategoria - a.montoCategoria)
    .map((c, i) => ({
      id: c.categoriaId ?? c._id,
      nombre: c.labelCategoria,
      monto: c.montoCategoria,
      color: c.colorCategoria || PALETA_DONA[i % PALETA_DONA.length],
    }));
  const total = grupos.reduce((suma, g) => suma + g.monto, 0);
  return {total, grupos: grupos.map((g) => ({...g, porcentaje: total ? (g.monto / total) * 100 : 0}))};
}

/** Arcos de la dona sobre una vuelta de 100: largo y desfase de cada grupo, con una pequeña separación */
export function arcosDe(grupos) {
  const separacion = grupos.length > 1 ? SEPARACION_DONA : 0;
  let acumulado = 0;
  return grupos.map((g) => {
    const arco = {id: g.id, color: g.color, largo: Math.max(0, g.porcentaje - separacion), desfase: -acumulado};
    acumulado += g.porcentaje;
    return arco;
  });
}

/** 37.6 -> "38 %" */
export const porcentajeRedondo = (valor) => `${Math.round(valor)} %`;
