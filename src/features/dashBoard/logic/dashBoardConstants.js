export const PERIOD_FILTERS = {
  DIA: "dia",
  SEMANA: "semana",
  MES: "mes",
  TRIMESTRE: "trimestre",
  SEMESTRE: "semestre",
  ANO: "ano",
};

export const SIDEBAR_BREAKPOINT = "(min-width: 1024px)";

export const SECCION_EN_CONSTRUCCION_COPY = {
  etiqueta: "Muy pronto",
  mensaje: "Estamos preparando esta sección para que tengas tu dinero aún más claro. Mientras tanto, revisa tu estado actual.",
  accion: "Ir a mi estado actual",
};

export const SIDEBAR_SECTIONS = [
  {
    id: "resumen",
    title: "Resumen",
    items: [
      {
        id: "tablero",
        icon: "ion:grid-outline",
        title: "Mi estado actual",
        path: "/tablero",
      },
      {
        id: "movimientos",
        icon: "ion:swap-horizontal-outline",
        title: "Movimientos",
        path: "/movimientos",
      },
      {
        id: "reportes",
        icon: "ion:stats-chart-outline",
        title: "Reportes",
        path: "/reportes",
      },
    ],
  },
  {
    id: "mi-dinero",
    title: "Mi dinero",
    items: [
      {
        id: "gastos",
        icon: "ion:trending-down-outline",
        title: "Mis gastos",
        path: "/gastos",
      },
      {
        id: "ingresos",
        icon: "ion:trending-up-outline",
        title: "Mis ingresos",
        path: "/ingresos",
      },
      {
        id: "cuentas",
        icon: "ion:wallet-outline",
        title: "Mis cuentas",
        path: "/cuentas",
      },
      {
        id: "categorias",
        icon: "ion:pricetags-outline",
        title: "Categorías",
        path: "/categorias",
      },
    ],
  },
];

export const MOVEMENTS_HELP_TEXT = {
  STANDARD: "Operaciones de Ingresos y Egresos.",
  TRANSFERENCIA: "Movimientos entre tus cuentas sin efecto en el balance neto.",
};

// ─── Tarjetas KPI del tablero (S17) ─────────────────────────────────────────
export const LOCALE_TABLERO = "es-CO";
export const DIVISA_TABLERO = "COP";

// Unidades de Luxon que se reconocen en el rango de fechas, en orden de prioridad
export const UNIDADES_PERIODO = ["week", "month", "year"];

export const META_AHORRO_PCT = 30;

export const KPI_TARJETAS = {
  DISPONIBLE: {etiqueta: "Disponible", icono: "ion:wallet-outline", tono: "balance", ruta: "cuentas"},
  INGRESOS: {etiqueta: "Ingresos", icono: "ion:trending-up-outline", tono: "income", ruta: "ingresos"},
  GASTOS: {etiqueta: "Gastos", icono: "ion:trending-down-outline", tono: "expense", ruta: "gastos"},
};

export const KPI_COPY = {
  ARIA_GRUPO: "Resumen de tu dinero",
  disponibleDe: (periodoCorto) => `Lo que te queda · ${periodoCorto}`,
  conCuentas: (total) => (total === 1 ? "1 cuenta" : `${total} cuentas`),
  conCategorias: (total) => (total === 1 ? "1 categoría" : `${total} categorías`),
  vs: (texto) => `vs. ${texto}`,
  gastoMenos: (texto) => `menos que ${texto}`,
  gastoMas: (texto) => `más que ${texto}`,
  SIN_COMPARACION: "Sin datos del periodo anterior para comparar",
  TASA_TITULO: "Tasa de ahorro",
  TASA_SUB: "Lo que no gastaste",
  TASA_SIN_INGRESOS: "Registra tus ingresos de este periodo para saber cuánto ahorras.",
  TASA_MUY_BIEN: `Meta: ${META_AHORRO_PCT} %. ¡Vas muy bien!`,
  TASA_CERCA: `Meta: ${META_AHORRO_PCT} %. Te falta un poco.`,
  TASA_NEGATIVA: "Gastaste más de lo que entró en este periodo.",
  pesoTitulo: (nombre) => `Tu gasto en ${nombre}`,
  PESO_SUB: "Del total que gastaste",
  pesoNota: (bajo, porcentaje, texto) => `${bajo ? "Bajó" : "Subió"} ${porcentaje} frente a ${texto}.`,
  PESO_SIN_COMPARACION: "Aún no hay gastos del periodo anterior para comparar.",
  SIN_DATO: "—",
};

// ─── Aviso de error de carga del tablero ────────────────────────────────────
export const TABLERO_ERROR_COPY = {
  CARGA: "No pudimos cargar todo tu tablero. Revisa tu conexión e inténtalo de nuevo.",
  REINTENTAR: "Reintentar",
};
