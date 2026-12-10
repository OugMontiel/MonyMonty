export const PERIOD_FILTERS = {
  DIA: "dia",
  SEMANA: "semana",
  MES: "mes",
  TRIMESTRE: "trimestre",
  SEMESTRE: "semestre",
  ANO: "ano",
};

export const CARD_PERIOD_DESCRIPTIONS = {
  [PERIOD_FILTERS.DIA]: {
    label: "Hoy",
    description: "Acumulado del día",
  },
  [PERIOD_FILTERS.SEMANA]: {
    label: "Esta Semana",
    description: "Acumulado de la semana",
  },
  [PERIOD_FILTERS.MES]: {
    label: "Este Mes",
    description: "Acumulado del mes",
  },
  [PERIOD_FILTERS.TRIMESTRE]: {
    label: "Este Trimestre",
    description: "Acumulado del trimestre",
  },
  [PERIOD_FILTERS.SEMESTRE]: {
    label: "Este Semestre",
    description: "Acumulado del semestre",
  },
  [PERIOD_FILTERS.ANO]: {
    label: "Este Año",
    description: "Acumulado del año",
  },
};

export const getCardDescription = (period) => {
  return CARD_PERIOD_DESCRIPTIONS[period];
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

// ─── Barra de filtros del tablero (S17) ─────────────────────────────────────
export const PERIODOS_TABLERO = [
  {id: PERIOD_FILTERS.SEMANA, etiqueta: "Semana", unidad: "week"},
  {id: PERIOD_FILTERS.MES, etiqueta: "Mes", unidad: "month"},
  {id: PERIOD_FILTERS.ANO, etiqueta: "Año", unidad: "year"},
];

export const PERIODO_TABLERO_DEFECTO = PERIOD_FILTERS.MES;

// Texto de un rango libre en el aviso de filtros: "3 nov – 15 dic"
export const LOCALE_FILTROS = "es-CO";
export const FORMATO_FECHA_FILTRO = "d LLL";

// GET entidad solo entrega la etiqueta "TIPO - nombre - número"; el tipo decide icono y color
export const CUENTA_VISUAL_POR_TIPO = {
  BANCO: {icono: "ion:business-outline", color: "var(--cat-sky)"},
  EFECTIVO: {icono: "ion:cash-outline", color: "var(--cat-green)"},
  COOPERATIVA: {icono: "ion:people-outline", color: "var(--cat-indigo)"},
};

export const ICONO_CUENTA_DEFECTO = "ion:wallet-outline";
export const ICONO_CATEGORIA_DEFECTO = "ion:pricetag-outline";

// La API aún no guarda color: se reparte la paleta de categorías según el orden de la lista
export const PALETA_FILTROS = [
  "var(--cat-teal)",
  "var(--cat-indigo)",
  "var(--cat-orange)",
  "var(--cat-amber)",
  "var(--cat-plum)",
  "var(--cat-pink)",
  "var(--cat-sky)",
  "var(--cat-green)",
];

export const FILTROS_TABLERO_COPY = {
  ARIA_BARRA: "Filtros del tablero",
  ARIA_PERIODO: "Periodo del tablero",
  ARIA_FECHAS: "Rango de fechas del tablero",
  RANGO_PLACEHOLDER: "Elige un rango",
  CUENTAS: {
    ICONO: "ion:wallet-outline",
    TODAS: "Todas las cuentas",
    PLURAL: "cuentas",
    TITULO: "Filtrar por cuenta",
    VACIO: "Aún no tienes cuentas. Crea una para filtrar por ella.",
  },
  CATEGORIAS: {
    ICONO: "ion:pricetags-outline",
    TODAS: "Todas las categorías",
    PLURAL: "categorías",
    TITULO: "Filtrar por categoría",
    VACIO: "Aún no tienes categorías. Crea una para filtrar por ella.",
  },
  LIMPIAR_FILTROS: "Limpiar filtros",
  LIMPIAR_LISTA: "Limpiar",
  LISTO: "Listo",
  AVISO_PREFIJO: "Viendo",
  AVISO_DETALLE: "Todo el tablero muestra solo lo que coincide con estos filtros.",
  quitarFiltro: (nombre) => `Quitar filtro ${nombre}`,
};
