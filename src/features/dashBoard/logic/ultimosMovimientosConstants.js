// Constantes de la tarjeta
// Viven en su propio archivo para no chocar con las demás tarjetas del tablero en dashBoardConstants.js.

export const LOCALE_MOVIMIENTOS = "es-CO";
export const DIVISA_MOVIMIENTOS = "COP";

// Cuántos movimientos muestra la tarjeta
export const LIMITE_ULTIMOS = 5;

// Ruta del enlace "Ver todos"
export const RUTA_TODOS_MOVIMIENTOS = "movimientos";

// Pestañas: `tipo` es el valor que entiende la API (sin tipo = todos)
export const PESTANAS_MOVIMIENTOS = [
  {id: "todos", etiqueta: "Todos", tipo: null},
  {id: "ingresos", etiqueta: "Ingresos", tipo: "INGRESO"},
  {id: "gastos", etiqueta: "Gastos", tipo: "EGRESO"},
  {id: "transferencias", etiqueta: "Transferencias", tipo: "TRANSFERENCIA"},
];

// Cómo se pinta cada tipo: signo y tono del monto, icono y color si la categoría no los trae
export const VISUAL_POR_TIPO = {
  INGRESO: {
    signo: "+ ",
    tono: "income",
    icono: "ion:trending-up-outline",
    color: "var(--cat-green)",
  },
  EGRESO: {
    signo: "− ",
    tono: "expense",
    icono: "ion:pricetag-outline",
    color: "var(--cat-slate)",
  },
  TRANSFERENCIA: {
    signo: "",
    tono: "info",
    icono: "ion:swap-horizontal-outline",
    color: "var(--cat-sky)",
  },
};

export const ULTIMOS_MOVIMIENTOS_COPY = {
  TITULO: "Últimos movimientos",
  VER_TODOS: "Ver todos",
  PESTANAS_ARIA: "Tipo de movimiento",
  TRANSFERENCIA: "Transferencia",
  SIN_TITULO: "Movimiento sin concepto",
  SIN_CATEGORIA: "Sin categoría",
  SIN_CUENTA: "Cuenta sin nombre",
  HOY: "Hoy",
  AYER: "Ayer",
  VACIO_FILTROS_TITULO: "No hay movimientos con estos filtros",
  VACIO_FILTROS_TEXTO: "Prueba con otra pestaña o quita un filtro.",
  VACIO_TITULO: "Nada por aquí en este periodo",
  VACIO_TEXTO: "Prueba con otra pestaña o elige otro periodo.",
  LIMPIAR_FILTROS: "Limpiar filtros",
  ERROR_TITULO: "No pudimos traer tus movimientos",
  ERROR_TEXTO: "Revisa tu conexión e inténtalo de nuevo.",
  REINTENTAR: "Reintentar",
};
