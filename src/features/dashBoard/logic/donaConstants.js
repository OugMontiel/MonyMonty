// Constantes de la dona "Gasto por categoría" del tablero (S17).
// Viven en su propio archivo para no chocar con las demás tarjetas del tablero en dashBoardConstants.js.

export const LOCALE_DONA = "es-CO";
export const DIVISA_DONA = "COP";

// Si la categoría no trae color, se reparte la paleta según su posición.
// Son nombres de tokens: el lienzo de Chart.js no lee variables CSS, así que se resuelven al montar.
export const PALETA_DONA = [
  "--cat-teal",
  "--cat-indigo",
  "--cat-orange",
  "--cat-amber",
  "--cat-plum",
  "--cat-pink",
  "--cat-sky",
  "--cat-green",
];

// Borde entre arcos: el color de la tarjeta, para que se vean separados
export const TOKENS_DONA = {borde: "--surface"};

// Color guardado por la categoría: "#rgb" o "#rrggbb" (el formulario puede guardar "#null")
export const COLOR_CATEGORIA_VALIDO = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;

// Ruta del botón para ver todas las categorías
export const DONA_RUTA_CATEGORIAS = "categorias";

// Trazo de la dona, en px de lienzo (Chart.js no admite tokens CSS)
export const TRAZO_DONA = {CORTE: "74%", BORDE: 2, RADIO: 4, RESALTE: 6};

export const DONA_COPY = {
  TITULO: "Gasto por categoría",
  subtitulo: (cuentas) => {
    if (cuentas === 0) return "Lo que gastaste en el periodo · todas tus cuentas";
    return `Lo que gastaste en el periodo · ${cuentas === 1 ? "1 cuenta" : `${cuentas} cuentas`}`;
  },
  VER_CATEGORIAS: "Ver categorías",
  TOTAL: "Total",
  AYUDA: "Toca una categoría para filtrar el tablero.",
  AYUDA_FILTRADA: "Toca una categoría para quitarla del filtro.",
  VACIO_TITULO: "Sin gastos en este periodo",
  VACIO_TEXTO: "Cuando registres un gasto, aquí verás en qué se va tu dinero.",
  filtrar: (nombre) => `Filtrar el tablero por ${nombre}`,
  aria: (total, detalle) => `Gasto por categoría, total ${total}. ${detalle}.`,
};
