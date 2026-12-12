// Cálculos de presentación y ayudas de UI del registro por pasos (PasoPlan.vue, PasosRegistro.vue, CrearCuentaView.vue)
import {DateTime} from "luxon";
import {MESES_POR_ANIO} from "./registroConstants.js";

const FORMATO_ENTERO_CO = new Intl.NumberFormat("es-CO", {maximumFractionDigits: 0});

/** Formatea un monto siguiendo el estándar colombiano ($ 6.900). */
export function formatearPrecio(valor, simbolo = "$") {
  const monto = Math.round(Number(valor) || 0);
  return `${simbolo} ${FORMATO_ENTERO_CO.format(monto)}`;
}

/** Normaliza una tarifa entregada por la API. */
function normalizarTarifa(tarifa) {
  const precios = Array.isArray(tarifa.precios) ? tarifa.precios : [];
  return {
    tarifaId: tarifa._id || "",
    codigo: tarifa.codigo || "",
    periodo: tarifa.periodo || null,
    dias: Number(tarifa.dias) || 0,
    etiqueta: tarifa.ui?.etiqueta || tarifa.periodo || null,
    cadencia: tarifa.ui?.cadencia || "",
    precios: precios.map((p) => ({
      precio: Number(p.precio) || 0,
      divisaId: p.divisaId || "",
      codigoIso: p.codigoIso || "",
      simbolo: p.simbolo || "$",
      nombreDivisa: p.nombreDivisa || p.codigoIso || "",
    })),
  };
}

/** Normaliza un documento de plan entregado por GET /plan al formato de tarjetas del registro. */
export function normalizarPlanApi(planApi) {
  const tarifas = Array.isArray(planApi.tarifas) ? planApi.tarifas.map(normalizarTarifa) : [];
  const ui = planApi.ui || {};

  return {
    id: planApi._id,
    codigo: planApi.codigo || "",
    gratis: Boolean(planApi.esGratis),
    diasPrueba: Number(planApi.diasPrueba) || 0,
    nombre: ui.nombre || planApi.codigo || "",
    descripcion: ui.descripcion || "",
    icono: ui.icono || "ion:wallet-outline",
    tono: ui.tono || "neutro",
    insignia: ui.insignia || null,
    insigniaTono: ui.insigniaTono || null,
    caracteristicas: Array.isArray(ui.caracteristicas) ? ui.caracteristicas : [],
    tarifas,
  };
}

/** Busca el precio de una tarifa en la divisa solicitada (o la primera disponible). */
function obtenerPrecioEnDivisa(tarifa, codigoIso) {
  if (!tarifa || tarifa.precios.length === 0) return null;
  if (!codigoIso) return tarifa.precios[0];
  return tarifa.precios.find((p) => p.codigoIso === codigoIso) || tarifa.precios[0];
}

/** Extrae las divisas únicas disponibles para comprar planes (priorizando planes de pago). */
export function extraerDivisasDisponibles(planes) {
  const planesPago = planes.filter((p) => !p.gratis);
  const fuente = planesPago.length > 0 ? planesPago : planes;
  const mapa = new Map();

  for (const plan of fuente) {
    for (const tarifa of plan.tarifas) {
      for (const item of tarifa.precios) {
        if (!item.codigoIso || mapa.has(item.codigoIso)) continue;
        mapa.set(item.codigoIso, {
          codigoIso: item.codigoIso,
          simbolo: item.simbolo,
          nombreDivisa: item.nombreDivisa,
        });
      }
    }
  }

  return Array.from(mapa.values());
}

/** Extrae los periodos únicos disponibles desde las tarifas de los planes (ej. MENSUAL, ANUAL, UNICO). */
export function extraerPeriodosDisponibles(planes) {
  const mapa = new Map();

  for (const plan of planes) {
    for (const tarifa of plan.tarifas) {
      if (!tarifa.periodo || mapa.has(tarifa.periodo)) continue;
      mapa.set(tarifa.periodo, {
        id: tarifa.periodo,
        etiqueta: tarifa.etiqueta || tarifa.periodo,
      });
    }
  }

  return Array.from(mapa.values());
}

/** Nota auxiliar bajo el precio según el periodo seleccionado (equivalente mensual o alternativa anual). */
function construirNotaTarifa(plan, tarifa, precioItem, codigoIso) {
  if (tarifa.periodo === "ANUAL") {
    const equivalenteMensual = Math.round(precioItem.precio / MESES_POR_ANIO);
    return `Equivale a ${formatearPrecio(equivalenteMensual, precioItem.simbolo)} al mes`;
  }

  if (tarifa.periodo === "MENSUAL") {
    const tarifaAnual = plan.tarifas.find((t) => t.periodo === "ANUAL");
    const precioAnual = obtenerPrecioEnDivisa(tarifaAnual, codigoIso);
    if (precioAnual) {
      return `O ${formatearPrecio(precioAnual.precio, precioAnual.simbolo)} al año`;
    }
  }

  return "";
}

/** Precio, cadencia, nota y tarifaId de un plan según el periodo y la divisa elegidos. */
export function obtenerTarifa(plan, {periodo, divisa}) {
  if (plan.gratis) {
    const tarifaBase = plan.tarifas[0] || null;
    const precioBase = obtenerPrecioEnDivisa(tarifaBase, divisa);
    return {
      precio: precioBase ? formatearPrecio(precioBase.precio, precioBase.simbolo) : "",
      cadencia: tarifaBase?.cadencia || "",
      nota: "",
      tarifaId: tarifaBase?.tarifaId || "",
    };
  }

  const tarifa = plan.tarifas.find((t) => t.periodo === periodo) || plan.tarifas[0] || null;
  const precioItem = obtenerPrecioEnDivisa(tarifa, divisa);
  if (!tarifa || !precioItem) {
    return {precio: "", cadencia: "", nota: "", tarifaId: ""};
  }

  return {
    precio: formatearPrecio(precioItem.precio, precioItem.simbolo),
    cadencia: tarifa.cadencia,
    nota: construirNotaTarifa(plan, tarifa, precioItem, divisa),
    tarifaId: tarifa.tarifaId,
  };
}

/** Porcentaje entero máximo de ahorro anual respecto al cobro mensual en la divisa seleccionada. */
export function calcularPorcentajeAhorroAnual(planes, codigoIso) {
  let maxAhorro = 0;

  for (const plan of planes) {
    if (plan.gratis) continue;
    const precioMensual = obtenerPrecioEnDivisa(
      plan.tarifas.find((t) => t.periodo === "MENSUAL"),
      codigoIso
    );
    const precioAnual = obtenerPrecioEnDivisa(
      plan.tarifas.find((t) => t.periodo === "ANUAL"),
      codigoIso
    );
    if (!precioMensual || !precioAnual) continue;

    const costoAnualMensualizado = precioMensual.precio * MESES_POR_ANIO;
    if (costoAnualMensualizado <= 0) continue;

    const porcentaje = Math.round(((costoAnualMensualizado - precioAnual.precio) / costoAnualMensualizado) * 100);
    if (porcentaje > maxAhorro) maxAhorro = porcentaje;
  }

  return maxAhorro;
}

/** Fecha legible en español colombiano en la que termina una prueba gratuita. */
export function calcularFinDePrueba(diasPrueba) {
  return DateTime.now().plus({days: diasPrueba}).setLocale("es-CO").toLocaleString({day: "numeric", month: "long"});
}

/** Clase del tramo de la barra de progreso: "done" (ya pasó), "on" (actual) o "" (pendiente). */
export function estadoPaso(numeroPaso, pasoActual) {
  if (numeroPaso < pasoActual) return "done";
  if (numeroPaso === pasoActual) return "on";
  return "";
}

/** Lleva la vista al campo marcado con data-campo y pone el foco en su primer control. */
export function enfocarCampo(campo) {
  const contenedor = document.querySelector(`[data-campo="${campo}"]`);
  if (!contenedor) return;

  contenedor.scrollIntoView({behavior: "smooth", block: "center"});
  contenedor.querySelector("input, [role='checkbox']")?.focus({preventScroll: true});
}
