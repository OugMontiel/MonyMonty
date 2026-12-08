// Constantes de la dona "Gasto por categoría" del tablero (S17).
// Viven en su propio archivo para no chocar con las demás tarjetas del tablero en dashBoardConstants.js.

export const LOCALE_DONA = "es-CO";
export const DIVISA_DONA = "COP";

// Si la categoría no trae color, se reparte la paleta según su posición
export const PALETA_DONA = [
  "var(--cat-teal)",
  "var(--cat-indigo)",
  "var(--cat-orange)",
  "var(--cat-amber)",
  "var(--cat-plum)",
  "var(--cat-pink)",
  "var(--cat-sky)",
  "var(--cat-green)",
];

// Ruta del botón para ver todas las categorías
export const DONA_RUTA_CATEGORIAS = "categorias";

// Separación (en % de la vuelta) entre los arcos de la dona
export const SEPARACION_DONA = 1;

export const DONA_COPY = {
  TITULO: "Gasto por categoría",
  subtitulo: (cuentas) => {
    if (cuentas === 0) return "Lo que gastaste en el periodo · todas tus cuentas";
    return `Lo que gastaste en el periodo · ${cuentas === 1 ? "1 cuenta" : `${cuentas} cuentas`}`;
  },
  VER_CATEGORIAS: "Ver categorías",
  TOTAL: "Total",
  AYUDA: "Toca una categoría para filtrar el tablero.",
  AYUDA_FILTRADA: "Toca otra para sumarla, o la misma para quitarla.",
  VACIO_TITULO: "Sin gastos en este periodo",
  VACIO_TEXTO: "Cuando registres un gasto, aquí verás en qué se va tu dinero.",
  filtrar: (nombre) => `Filtrar el tablero por ${nombre}`,
  aria: (total, detalle) => `Gasto por categoría, total ${total}. ${detalle}.`,
};
