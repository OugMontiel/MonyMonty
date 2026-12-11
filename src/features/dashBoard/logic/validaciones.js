import {z} from "zod";

import {LIMITE_MAXIMO_PRESUPUESTO} from "./presupuestoConstants.js";

// Límite mensual del presupuesto (general o de una categoría)
export const limitePresupuestoSchema = z
  .number({error: "Escribe cuánto quieres gastar al mes"})
  .positive({message: "El límite debe ser mayor a $ 0"})
  .max(LIMITE_MAXIMO_PRESUPUESTO, {message: "Ese monto es demasiado alto"});
