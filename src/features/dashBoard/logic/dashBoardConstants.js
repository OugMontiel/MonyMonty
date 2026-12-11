export const PERIOD_FILTERS = {
  DIA: "dia",
  SEMANA: "semana",
  MES: "mes",
  TRIMESTRE: "trimestre",
  SEMESTRE: "semestre",
  ANO: "ano",
};

const CARD_PERIOD_DESCRIPTIONS = {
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

export const USER_MENU_ITEMS = [
  {
    id: "perfil",
    icon: "ion:person-outline",
    title: "Mi perfil",
    subtitle: "Nombre, foto y correo",
  },
  {
    id: "configuracion",
    icon: "ion:settings-outline",
    title: "Configuración",
    subtitle: "Idioma, moneda y avisos",
  },
  {
    id: "plan",
    icon: "ion:card-outline",
    title: "Plan y facturación",
    subtitle: "Pagos y facturas",
  },
];

export const MOVEMENTS_HELP_TEXT = {
  STANDARD: "Operaciones de Ingresos y Egresos.",
  TRANSFERENCIA: "Movimientos entre tus cuentas sin efecto en el balance neto.",
};

export const HEADER_TOAST_LIFE = {
  INFO: 3000,
  ERROR: 4000,
};

export const HEADER_COPY = {
  ARIA_MENU_LATERAL: "Abrir menú lateral",
  BUSCAR: "Buscar",
  BUSCAR_PLACEHOLDER: "Buscar…",
  NOTIFICACIONES: "Notificaciones",
  NUEVO_MOVIMIENTO: "Nuevo movimiento",
  ariaMenuUsuario: (nombre) => `Menú de usuario, ${nombre}`,
  ARIA_MENU_CUENTA: "Cuenta",
  PLAN_ACTUAL: "Tu plan actual",
  CERRAR_SESION: "Cerrar sesión",
  PLAN_FALLBACK: "Plan sin asignar",
  PROXIMAMENTE_SUMMARY: "Próximamente",
  proximamenteDetail: (accion) => `"${accion}" llegará muy pronto. Estamos preparándolo para ti.`,
  ERROR_USUARIO_SUMMARY: "No pudimos cargar tu perfil",
  ERROR_USUARIO_DETAIL: "Algo no salió como esperábamos. Inténtalo de nuevo en unos segundos.",
  ERROR_CONEXION_SUMMARY: "Sin conexión",
  ERROR_CONEXION_DETAIL: "No pudimos cargar tu perfil. Revisa tu conexión e inténtalo de nuevo.",
};

// ─── Gráfica Flujo de dinero (S17) ──────────────────────────────────────────
export const LOCALE_TABLERO = "es-CO";
export const DIVISA_TABLERO = "COP";

/**
 * Agrupación de la gráfica según el largo del rango filtrado: se usa la primera cuyo `maxDias` lo cubra.
 * Los topes limitan los tramos (una petición por tramo) a 14 como máximo.
 */
export const GRANULARIDADES_FLUJO = [
  {unidad: "day", maxDias: 14, nombre: "día", formatoEtiqueta: "d LLL", formatoDetalle: "d 'de' LLLL"},
  {unidad: "week", maxDias: 92, nombre: "semana", formatoEtiqueta: "d LLL", formatoDetalle: "'Semana del' d 'de' LLLL"},
  {unidad: "month", maxDias: 366, nombre: "mes", formatoEtiqueta: "LLL yy", formatoDetalle: "LLLL 'de' yyyy"},
  {unidad: "year", maxDias: Infinity, nombre: "año", formatoEtiqueta: "yyyy", formatoDetalle: "yyyy"},
];

// Tokens de tema.css que pinta la gráfica (el lienzo de Chart.js no lee variables CSS)
export const TOKENS_FLUJO = {
  ingresos: "--income",
  ingresosFondo: "--income-tint",
  gastos: "--expense",
  gastosFondo: "--expense-tint",
  guias: "--line",
  texto: "--ink-muted",
  fuente: "--font-sans",
};

// Trazo de la gráfica, en px de lienzo (Chart.js no admite tokens CSS)
export const TRAZO_FLUJO = {GROSOR: 2.5, PUNTO: 3, PUNTO_ACTIVO: 5, CURVA: 0.35, TEXTO_EJE: 11};

export const FLUJO_COPY = {
  TITULO: "Flujo de dinero",
  INGRESOS: "Ingresos",
  GASTOS: "Gastos",
  subtitulo: (nombreUnidad, conFiltros) => `Por ${nombreUnidad} · ${conFiltros ? "con tus filtros" : "todas tus cuentas"}`,
  VACIO: "Aún no hay movimientos en este periodo. Cambia las fechas o registra un movimiento para ver tu flujo.",
  aria: (tramo, ingresos, gastos) => `Flujo de dinero del periodo filtrado. En ${tramo}: ingresos ${ingresos}, gastos ${gastos}.`,
};
