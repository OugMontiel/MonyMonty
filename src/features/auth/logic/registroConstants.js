// Constantes del registro por pasos (CrearCuentaView.vue, PasoPlan.vue, PasosRegistro.vue)

export const EDAD_MINIMA = 18;
export const EDAD_MAXIMA = 120;
export const TRIAL_DIAS = 7;

export const PASOS_REGISTRO = ["Tus datos", "Acceso", "Plan"];

// Campos que se validan antes de avanzar desde cada paso
export const CAMPOS_PASO = {
  1: ["nombre", "apellido", "fechaNacimiento", "genero"],
  2: ["email", "clave", "confirmar", "aceptaLegal"],
};

export const GENEROS = ["Femenino", "Masculino"];

// Se indexa por la cantidad de requisitos de la clave que ya se cumplen (0 a 4)
export const NIVELES_CLAVE = [
  {texto: "Muy débil", tono: "expense"},
  {texto: "Débil", tono: "expense"},
  {texto: "Regular", tono: "balance"},
  {texto: "Buena", tono: "income"},
  {texto: "Fuerte", tono: "income"},
];

export const PERIODOS = [
  {id: "mensual", etiqueta: "Mensual"},
  {id: "anual", etiqueta: "Anual · ahorra 28 %"},
];

// Planes que se ofrecen al crear la cuenta (los id son los del backend). Premium sigue la landing de MonteFlor
export const PLANES_REGISTRO = [
  {
    id: "free",
    nombre: "Gratis",
    icono: "ion:wallet-outline",
    tono: "neutro",
    gratis: true,
    descripcion: "Para ordenar lo básico y crear el hábito.",
    caracteristicas: ["Movimientos, gastos e ingresos", "Hasta 3 cuentas", "Tablero y categorías", "Aprende · nivel 1"],
  },
  {
    id: "basic",
    nombre: "Básico",
    icono: "ion:rocket-outline",
    tono: "info",
    gratis: false,
    insignia: "Para empezar",
    insigniaTono: "info",
    mensual: "$ 6.900",
    anual: "$ 59.900",
    equivalenteMensual: "$ 4.992",
    descripcion: "Para planear el mes, salir de deudas y ahorrar.",
    caracteristicas: [
      "Todo lo de Gratis, con cuentas ilimitadas",
      "Presupuesto, deudas y préstamos",
      "Metas y 1 natillera",
      "Reportes e importar extractos",
      "Aprende · niveles 1 al 8",
    ],
  },
  {
    id: "premium",
    nombre: "Premium",
    icono: "ion:diamond-outline",
    tono: "brand",
    gratis: false,
    insignia: "Más elegido",
    insigniaTono: "warn",
    mensual: "$ 14.900",
    anual: "$ 128.900",
    equivalenteMensual: "$ 10.742",
    descripcion: "Todo el contenido, talleres y modo independiente.",
    caracteristicas: ["Todo lo de Básico, sin límites", "Aprende completo y talleres"],
  },
];

export const REGISTRO_TOAST_LIFE = {
  RESULTADO: 4500,
  CONEXION: 4000,
};

export const REGISTRO_COPY = {
  EXITO_SUMMARY: "¡Tu cuenta está lista!",
  EXITO_DETAIL: "Ya puedes entrar con tu correo y contraseña.",
  ERROR_SUMMARY: "No pudimos crear tu cuenta",
  ERROR_DETAIL: "Algo no salió como esperábamos. Inténtalo de nuevo.",
  CONEXION_SUMMARY: "Sin conexión",
  CONEXION_DETAIL: "No pudimos comunicarnos con MonyMonty. Revisa tu conexión e inténtalo de nuevo.",
};

export const PASO_PLAN_COPY = {
  botonGratis: "Crear mi cuenta gratis",
  botonPrueba: (nombre) => `Probar ${nombre} ${TRIAL_DIAS} días gratis`,
  infoGratis: "Puedes pasar a Básico o Premium cuando quieras desde Configuración.",
  infoPrueba: (fechaFin) =>
    `No te cobramos hoy. El ${fechaFin} te recordamos que termina la prueba; si no pagas, tu cuenta sigue en Gratis con todos tus datos.`,
};

export const TARIFA_GRATIS = {
  precio: "$ 0",
  cadencia: "para siempre",
  nota: "",
};
