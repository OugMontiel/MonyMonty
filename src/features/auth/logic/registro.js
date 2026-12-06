// Cálculos de presentación y ayudas de UI del registro por pasos (PasoPlan.vue, PasosRegistro.vue, CrearCuentaView.vue)
import {TARIFA_GRATIS} from "./registroConstants.js";

/** Precio, cadencia y nota de un plan según el periodo de cobro elegido. */
export function obtenerTarifa(plan, esAnual) {
  if (plan.gratis) return TARIFA_GRATIS;

  if (esAnual) {
    return {
      precio: plan.anual,
      cadencia: "/ año",
      nota: `Equivale a ${plan.equivalenteMensual} al mes`,
    };
  }

  return {
    precio: plan.mensual,
    cadencia: "/ mes",
    nota: `O ${plan.anual} al año`,
  };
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
