import axios from "axios";

import {
  LOCALE_CUENTAS,
  DIVISA_CUENTAS,
  TIPO_TRANSFERENCIA,
  TRANSFERENCIAS_POR_PAGINA,
  SEPARADOR_ETIQUETA,
  PARTES_CON_NUMERO,
  DIGITOS_VISIBLES,
  ETIQUETA_TIPO,
  CUENTA_VISUAL_POR_TIPO,
  ICONO_CUENTA_DEFECTO,
  PALETA_CUENTAS,
  CUENTAS_COPY as COPY,
} from "./cuentasConstants.js";

const API_URL = import.meta.env.VITE_API_URL;

const formatoMoneda = new Intl.NumberFormat(LOCALE_CUENTAS, {
  style: "currency",
  currency: DIVISA_CUENTAS,
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const post = (endpoint, cuerpo) => axios.post(`${API_URL}${endpoint}`, cuerpo, {withCredentials: true});

/** "BANCO - Bancolombia Ahorros - 6789" -> {tipo, nombre, numero}; sin número, la etiqueta es solo el nombre */
function leerEtiquetaEntidad(etiqueta = "") {
  const partes = etiqueta.split(SEPARADOR_ETIQUETA);
  if (partes.length < PARTES_CON_NUMERO) return {tipo: null, nombre: etiqueta, numero: ""};
  return {tipo: partes[0], nombre: partes.slice(1, -1).join(SEPARADOR_ETIQUETA), numero: partes.at(-1)};
}

// "Banco · •••• 6789": lo que se sepa de la cuenta, sin mostrar el número completo
function subtituloDe({tipo, numero}) {
  const partes = [];
  if (tipo) partes.push(ETIQUETA_TIPO[tipo] ?? tipo);
  if (numero) partes.push(`•••• ${numero.slice(-DIGITOS_VISIBLES)}`);
  return partes.join(" · ");
}

/** Entidad de GET entidad -> cuenta de la tarjeta (se usa con Array.map: recibe su posición) */
export function cuentaDeEntidad(entidad, indice) {
  const datos = leerEtiquetaEntidad(entidad.label);
  const visual = CUENTA_VISUAL_POR_TIPO[datos.tipo] ?? {
    icono: ICONO_CUENTA_DEFECTO,
    color: PALETA_CUENTAS[indice % PALETA_CUENTAS.length],
  };
  return {id: entidad.value, nombre: datos.nombre, subtitulo: subtituloDe(datos), ...visual};
}

/** Saldo -> texto y tono: lo negativo va en rojo con "−"; sin saldo (aún no llega o falló) se muestra un guion */
export function saldoVisible(saldo) {
  if (saldo === undefined || saldo === null) return {texto: COPY.SALDO_NO_DISPONIBLE, tono: ""};
  const monto = formatoMoneda.format(Math.abs(saldo));
  if (saldo < 0) return {texto: `− ${monto}`, tono: "expense"};
  return {texto: monto, tono: ""};
}

// Ingresos − gastos de la cuenta desde siempre (el saldo inicial se guarda como un ingreso)
async function pedirIngresosMenosGastos(id) {
  const respuesta = await post("movimiento/dashboard", {cuentas: [id]});
  return respuesta.data?.data?.totalDisponible ?? 0;
}

async function pedirTransferencias() {
  const transferencias = [];
  let pagina = 1;
  let totalPaginas = 1;
  while (pagina <= totalPaginas) {
    const respuesta = await post("movimiento/list", {page: pagina, limit: TRANSFERENCIAS_POR_PAGINA, tipo: TIPO_TRANSFERENCIA});
    const bloque = respuesta.data?.data ?? {};
    transferencias.push(...(bloque.data ?? []));
    totalPaginas = bloque.totalPages ?? 1;
    pagina += 1;
  }
  return transferencias;
}

// Lo que cada cuenta gana (destino) o pierde (origen) por transferencias
function netoDeTransferencias(transferencias) {
  const neto = new Map();
  const mover = (id, monto) => {
    if (id) neto.set(id, (neto.get(id) ?? 0) + monto);
  };
  transferencias.forEach((transferencia) => {
    mover(transferencia.transferenciaDetalle?.origen?._id, -transferencia.monto);
    mover(transferencia.transferenciaDetalle?.destino?._id, transferencia.monto);
  });
  return neto;
}

/** Saldo de cada cuenta: {idCuenta: saldo}. No depende de los filtros del tablero */
export async function pedirSaldos(ids) {
  if (ids.length === 0) return {};
  const [base, transferencias] = await Promise.all([Promise.all(ids.map(pedirIngresosMenosGastos)), pedirTransferencias()]);
  const neto = netoDeTransferencias(transferencias);
  return Object.fromEntries(ids.map((id, indice) => [id, base[indice] + (neto.get(id) ?? 0)]));
}
