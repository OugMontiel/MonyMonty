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

// ─── Gráfica Flujo de dinero (S17) ──────────────────────────────────────────
export const LOCALE_TABLERO = "es-CO";
export const DIVISA_TABLERO = "COP";

export const MESES_FLUJO = 6;

// Espacio libre sobre el punto más alto, para que la línea no toque el borde
export const HOLGURA_FLUJO = 1.12;

export const FLUJO_COPY = {
  TITULO: "Flujo de dinero",
  INGRESOS: "Ingresos",
  GASTOS: "Gastos",
  subtitulo: (conFiltros) => `Últimos ${MESES_FLUJO} meses · ${conFiltros ? "con tus filtros" : "todas tus cuentas"}`,
  VACIO: `Aún no hay movimientos en estos ${MESES_FLUJO} meses.`,
  aria: (mes, ingresos, gastos) => `Flujo de los últimos ${MESES_FLUJO} meses. En ${mes}: ingresos ${ingresos}, gastos ${gastos}.`,
};
