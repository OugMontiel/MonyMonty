import {DateTime} from "luxon";

import {dataMovimientos} from "./movimientos.js";
import {
  LOCALE_MOVIMIENTOS,
  DIVISA_MOVIMIENTOS,
  LIMITE_ULTIMOS,
  VISUAL_POR_TIPO,
  ULTIMOS_MOVIMIENTOS_COPY as COPY,
} from "./ultimosMovimientosConstants.js";

const CODIGO_DIVISA = /^[A-Z]{3}$/;
const ICONO_VALIDO = /^ion:[a-z0-9-]+-outline$/;
const DIAS_DE_LA_SEMANA = 7;

const conMayuscula = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1);

export const formatoMonto = (monto, divisa) =>
  new Intl.NumberFormat(LOCALE_MOVIMIENTOS, {
    style: "currency",
    currency: CODIGO_DIVISA.test(divisa ?? "") ? divisa : DIVISA_MOVIMIENTOS,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Math.abs(monto ?? 0));

// "Hoy" / "Ayer" / día de la semana si fue esta semana / fecha corta si fue antes
const diaDe = (fecha, ahora) => {
  const dias = ahora.startOf("day").diff(fecha.startOf("day"), "days").days;
  if (dias === 0) return COPY.HOY;
  if (dias === 1) return COPY.AYER;
  if (dias > 1 && dias < DIAS_DE_LA_SEMANA) return conMayuscula(fecha.toFormat("ccc d"));
  if (fecha.year === ahora.year) return fecha.toFormat("d LLL");
  return fecha.toFormat("d LLL yyyy");
};

export const cuandoFue = (fechaISO, ahora = DateTime.now()) => {
  const fecha = DateTime.fromISO(fechaISO ?? "").setLocale(LOCALE_MOVIMIENTOS);
  if (!fecha.isValid) return "";
  return `${diaDe(fecha, ahora.setLocale(LOCALE_MOVIMIENTOS))}, ${fecha.toFormat("h:mm a")}`;
};

const subtituloDe = (movimiento) => {
  if (movimiento.tipo === "TRANSFERENCIA") {
    const {origen, destino} = movimiento.transferenciaDetalle ?? {};
    return `${COPY.TRANSFERENCIA} · ${origen?.nombre ?? COPY.SIN_CUENTA} → ${destino?.nombre ?? COPY.SIN_CUENTA}`;
  }
  return `${movimiento.categoria?.categoria ?? COPY.SIN_CATEGORIA} · ${movimiento.entidad?.nombre ?? COPY.SIN_CUENTA}`;
};

export const filaDeMovimiento = (movimiento) => {
  const visual = VISUAL_POR_TIPO[movimiento.tipo] ?? VISUAL_POR_TIPO.EGRESO;
  const icono = movimiento.categoria?.icono;
  return {
    id: movimiento._id,
    titulo: movimiento.concepto?.titulo || COPY.SIN_TITULO,
    subtitulo: subtituloDe(movimiento),
    icono: ICONO_VALIDO.test(icono ?? "") ? icono : visual.icono,
    color: movimiento.categoria?.color || visual.color,
    monto: `${visual.signo}${formatoMonto(movimiento.monto, movimiento.divisaId)}`,
    tono: visual.tono,
    cuando: cuandoFue(movimiento.fecha),
  };
};

// Trae los últimos movimientos del tipo pedido (null = todos), ya con los filtros del tablero
export const pedirUltimos = async (tipo) => {
  const {getAllMovimientos} = dataMovimientos();
  const respuesta = await getAllMovimientos(1, LIMITE_ULTIMOS, {tipo});
  return (respuesta?.data?.data?.data ?? []).map(filaDeMovimiento);
};
