import axios from "axios";
import {DateTime} from "luxon";

import {
  LOCALE_PRESUPUESTO,
  DIVISA_PRESUPUESTO,
  UMBRAL_ALERTA_PRESUPUESTO,
  COLOR_BARRA,
  PRESUPUESTO_COPY as COPY,
} from "./presupuestoConstants.js";

const API_URL = import.meta.env.VITE_API_URL;

const formatoMoneda = new Intl.NumberFormat(LOCALE_PRESUPUESTO, {
  style: "currency",
  currency: DIVISA_PRESUPUESTO,
  maximumFractionDigits: 0,
});

const moneda = (valor) => formatoMoneda.format(Math.round(valor));

const OBJETIVO_GENERAL = {categoriaId: undefined, nombre: COPY.OBJETIVO_GENERAL};

/** Nombre del mes en curso ("diciembre") */
export const mesActual = (ahora = DateTime.now()) => ahora.setLocale(LOCALE_PRESUPUESTO).toFormat("LLLL");

/** Límites y gasto del mes en curso (el mes se calcula aquí, en la zona horaria del usuario) */
export async function pedirEstadoPresupuesto(ahora = DateTime.now()) {
  const cuerpo = {fechaInicio: ahora.startOf("month").toISO(), fechaFin: ahora.endOf("month").toISO()};
  const respuesta = await axios.post(`${API_URL}presupuesto/estado`, cuerpo, {withCredentials: true});
  return respuesta.data.data;
}

/** Crea o cambia un límite mensual; sin categoriaId es el presupuesto general */
export async function guardarLimitePresupuesto({limite, categoriaId}) {
  await axios.put(`${API_URL}presupuesto`, {limite, categoriaId}, {withCredentials: true});
}

// Días que quedan del mes, contando hoy
const diasRestantes = (ahora) => ahora.daysInMonth - ahora.day + 1;

// Límites que aplican: el general sin filtro de categorías; con filtro, los de las categorías elegidas que tengan límite
function limitesQueAplican(estado, elegidas) {
  if (elegidas.length > 0) return estado.categorias.filter((c) => elegidas.includes(c.categoriaId));
  if (estado.general.limite === null) return [];
  return [estado.general];
}

function vacioDe(elegidas, nombreDe) {
  if (elegidas.length === 0) return {titulo: COPY.VACIO_GENERAL_TITULO, texto: COPY.VACIO_GENERAL_TEXTO, objetivo: OBJETIVO_GENERAL};
  if (elegidas.length > 1) return {titulo: COPY.VACIO_VARIAS_TITULO, texto: COPY.VACIO_VARIAS_TEXTO, objetivo: null};
  const nombre = nombreDe(elegidas[0]);
  return {titulo: COPY.VACIO_CATEGORIA_TITULO(nombre), texto: COPY.VACIO_CATEGORIA_TEXTO, objetivo: {categoriaId: elegidas[0], nombre}};
}

// Solo se edita un límite a la vez: el general, o el de la única categoría con límite
function objetivoDe(limites, porCategorias, nombreDe) {
  if (!porCategorias) return OBJETIVO_GENERAL;
  if (limites.length !== 1) return null;
  return {categoriaId: limites[0].categoriaId, nombre: nombreDe(limites[0].categoriaId)};
}

function colorDe(proporcion, excedido) {
  if (excedido) return COLOR_BARRA.EXCEDIDO;
  if (proporcion > UMBRAL_ALERTA_PRESUPUESTO) return COLOR_BARRA.ALERTA;
  return COLOR_BARRA.NORMAL;
}

function avisoDe({restante, dias, porCategorias, hayFiltroCuentas}) {
  if (restante < 0) {
    const monto = moneda(-restante);
    return {
      texto: porCategorias ? COPY.pasadoCategorias(monto) : COPY.pasadoGeneral(monto),
      tono: "expense",
      icono: "ion:alert-circle-outline",
    };
  }
  const porDia = COPY.porDia(moneda(restante / dias));
  return {
    texto: hayFiltroCuentas ? `${COPY.TODAS_LAS_CUENTAS} ${porDia}` : porDia,
    tono: "info",
    icono: "ion:information-circle-outline",
  };
}

/**
 * Arma lo que muestra la tarjeta a partir del estado de la API y los filtros del tablero.
 * @param {object} datos - {estado, elegidas (ids de categorías del filtro), nombreDe (id -> nombre), hayFiltroCuentas, ahora}
 */
export function resumenPresupuesto({estado, elegidas, nombreDe, hayFiltroCuentas, ahora = DateTime.now()}) {
  const porCategorias = elegidas.length > 0;
  const limites = limitesQueAplican(estado, elegidas);

  if (limites.length === 0) {
    const titulo = porCategorias ? COPY.tituloCategorias(nombreDe(elegidas[0]), elegidas.length) : COPY.tituloGeneral(mesActual(ahora));
    return {lleno: false, titulo, vacio: vacioDe(elegidas, nombreDe)};
  }

  const limite = limites.reduce((total, l) => total + l.limite, 0);
  const gastado = limites.reduce((total, l) => total + l.gastado, 0);
  const restante = limite - gastado;
  const excedido = restante < 0;
  const dias = diasRestantes(ahora);

  return {
    lleno: true,
    titulo: porCategorias ? COPY.tituloCategorias(nombreDe(limites[0].categoriaId), limites.length) : COPY.tituloGeneral(mesActual(ahora)),
    gastado: moneda(gastado),
    limite: COPY.de(moneda(limite)),
    limiteActual: limite,
    ancho: `${Math.min(100, Math.round((gastado / limite) * 100))}%`,
    color: colorDe(gastado / limite, excedido),
    insignia: excedido
      ? {texto: COPY.TE_PASASTE, tono: "expense", icono: "ion:alert-circle-outline"}
      : {texto: COPY.diasRestantes(dias), tono: "warn", icono: "ion:time-outline"},
    aviso: avisoDe({restante, dias, porCategorias, hayFiltroCuentas}),
    objetivo: objetivoDe(limites, porCategorias, nombreDe),
  };
}
