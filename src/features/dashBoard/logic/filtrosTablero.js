import {DateTime} from "luxon";

import {
  PERIODOS_TABLERO,
  PERIODO_TABLERO_DEFECTO,
  CUENTA_VISUAL_POR_TIPO,
  ICONO_CUENTA_DEFECTO,
  ICONO_CATEGORIA_DEFECTO,
  PALETA_FILTROS,
} from "./dashBoardConstants.js";

const SEPARADOR_ETIQUETA = " - ";
const MINIMO_PARTES_ETIQUETA = 3;

const unidadDe = (periodo) =>
  (PERIODOS_TABLERO.find((p) => p.id === periodo) ?? PERIODOS_TABLERO.find((p) => p.id === PERIODO_TABLERO_DEFECTO)).unidad;

const colorDePosicion = (indice) => PALETA_FILTROS[indice % PALETA_FILTROS.length];

/** Inicio y fin (DateTime) de la semana, el mes o el año que contiene `base` */
export function rangoDelPeriodo(periodo, base = DateTime.now()) {
  const unidad = unidadDe(periodo);
  return [base.startOf(unidad), base.endOf(unidad)];
}

/** "BANCO - Bancolombia Ahorros - 6789" -> {tipo: "BANCO", nombre: "Bancolombia Ahorros"}; sin número, la etiqueta es el nombre */
function leerEtiquetaEntidad(etiqueta = "") {
  const partes = etiqueta.split(SEPARADOR_ETIQUETA);
  if (partes.length < MINIMO_PARTES_ETIQUETA) return {tipo: null, nombre: etiqueta};
  return {tipo: partes[0], nombre: partes.slice(1, -1).join(SEPARADOR_ETIQUETA)};
}

/** Entidad de GET entidad -> opción del filtro de cuentas (se usa con Array.map: recibe su posición) */
export function opcionDeCuenta(entidad, indice) {
  const {tipo, nombre} = leerEtiquetaEntidad(entidad.label);
  const visual = CUENTA_VISUAL_POR_TIPO[tipo] ?? {icono: ICONO_CUENTA_DEFECTO, color: colorDePosicion(indice)};
  return {id: entidad.value, nombre, ...visual};
}

/** Categoría de GET categoria -> opción del filtro de categorías (se usa con Array.map: recibe su posición) */
export function opcionDeCategoria(categoria, indice) {
  return {
    id: categoria.value ?? categoria._id,
    nombre: categoria.label,
    icono: categoria.icono || ICONO_CATEGORIA_DEFECTO,
    color: categoria.color || colorDePosicion(indice),
  };
}
