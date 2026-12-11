// Constantes de la tarjeta.
// Viven en su propio archivo para no chocar con las demás tarjetas del tablero en dashBoardConstants.js.

export const LOCALE_CUENTAS = "es-CO";
export const DIVISA_CUENTAS = "COP";

// Ruta del botón para ver todas las cuentas
export const RUTA_CUENTAS = "cuentas";

// Las transferencias no entran en los totales de la API: se suman aparte, pidiéndolas por páginas (100 es el máximo)
export const TIPO_TRANSFERENCIA = "TRANSFERENCIA";
export const TRANSFERENCIAS_POR_PAGINA = 100;

// GET entidad entrega "TIPO - nombre - número"; sin número, solo el nombre
export const SEPARADOR_ETIQUETA = " - ";
export const PARTES_CON_NUMERO = 3;
export const DIGITOS_VISIBLES = 4;

export const ETIQUETA_TIPO = {
  BANCO: "Banco",
  EFECTIVO: "Efectivo",
  COOPERATIVA: "Cooperativa",
};

export const CUENTA_VISUAL_POR_TIPO = {
  BANCO: {icono: "ion:business-outline", color: "var(--cat-sky)"},
  EFECTIVO: {icono: "ion:cash-outline", color: "var(--cat-green)"},
  COOPERATIVA: {icono: "ion:people-outline", color: "var(--cat-indigo)"},
};

export const ICONO_CUENTA_DEFECTO = "ion:wallet-outline";

// La API aún no guarda color: se reparte la paleta según el orden de la lista
export const PALETA_CUENTAS = [
  "var(--cat-teal)",
  "var(--cat-indigo)",
  "var(--cat-orange)",
  "var(--cat-amber)",
  "var(--cat-plum)",
  "var(--cat-pink)",
  "var(--cat-sky)",
  "var(--cat-green)",
];

export const CUENTAS_COPY = {
  TITULO: "Mis cuentas",
  SUBTITULO: "Toca una para filtrar el tablero",
  VER_TODAS: "Ver todas las cuentas",
  NUEVA: "Nueva cuenta",
  VACIO_TITULO: "Aún no tienes cuentas",
  VACIO_TEXTO: "Crea tu primera cuenta y empieza a ver cuánto tienes en cada una.",
  VACIO_ACCION: "Crear mi primera cuenta",
  SALDO_NO_DISPONIBLE: "—",
  filtrar: (nombre) => `Filtrar el tablero por ${nombre}`,
};
