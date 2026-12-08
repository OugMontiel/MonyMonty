// Constantes de la tarjeta "Presupuesto" del tablero (S17).
// Viven en su propio archivo para no chocar con las demás tarjetas del tablero en dashBoardConstants.js.

export const LOCALE_PRESUPUESTO = "es-CO";
export const DIVISA_PRESUPUESTO = "COP";

// Tope del monto que se puede escribir (el mismo que valida la API)
export const LIMITE_MAXIMO_PRESUPUESTO = 1e12;

// Desde qué proporción gastada la barra pasa a color de alerta
export const UMBRAL_ALERTA_PRESUPUESTO = 0.85;

export const COLOR_BARRA = {
  NORMAL: "var(--brand)",
  ALERTA: "var(--warning)",
  EXCEDIDO: "var(--expense)",
};

export const PRESUPUESTO_COPY = {
  tituloGeneral: (mes) => `Presupuesto de ${mes}`,
  tituloCategorias: (nombre, cantidad) => (cantidad === 1 ? `Límite de ${nombre}` : `Límite de ${cantidad} categorías`),
  GASTADO: "Gastado",
  de: (limite) => `de ${limite}`,
  diasRestantes: (dias) => (dias === 1 ? "Último día" : `${dias} días`),
  TE_PASASTE: "Te pasaste",
  porDia: (monto) => `Puedes gastar ${monto} al día sin pasarte.`,
  pasadoGeneral: (monto) => `Te pasaste ${monto} este mes. Revisa en la dona en qué se fue.`,
  pasadoCategorias: (monto) => `Te pasaste ${monto}. Puedes mover plata desde otra categoría.`,
  TODAS_LAS_CUENTAS: "El presupuesto cuenta todas tus cuentas.",
  EDITAR: "Cambiar el límite",
  VACIO_GENERAL_TITULO: "Aún no tienes presupuesto",
  VACIO_GENERAL_TEXTO: "Define cuánto quieres gastar al mes y te diremos cuánto puedes gastar cada día.",
  VACIO_CATEGORIA_TITULO: (nombre) => `${nombre} aún no tiene límite`,
  VACIO_CATEGORIA_TEXTO: "Ponle un tope mensual y te avisaremos antes de pasarte.",
  VACIO_VARIAS_TITULO: "Estas categorías aún no tienen límite",
  VACIO_VARIAS_TEXTO: "Deja una sola categoría en el filtro para definir su límite.",
  DEFINIR: "Definir límite",
  etiquetaCampo: (objetivo) => `Límite mensual de ${objetivo}`,
  OBJETIVO_GENERAL: "tus gastos",
  AYUDA_CAMPO: "Se repite cada mes. Puedes cambiarlo cuando quieras.",
  CANCELAR: "Cancelar",
  GUARDAR: "Guardar",
  ERROR_GUARDAR: "No pudimos guardar el límite. Inténtalo de nuevo.",
  ERROR_TITULO: "No pudimos traer tu presupuesto",
  ERROR_TEXTO: "Revisa tu conexión e inténtalo de nuevo.",
  REINTENTAR: "Reintentar",
};
