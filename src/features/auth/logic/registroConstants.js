// Constantes del registro por pasos (CrearCuentaView.vue, PasoPlan.vue, PasosRegistro.vue)

export const EDAD_MINIMA = 18;
export const EDAD_MAXIMA = 120;
export const MESES_POR_ANIO = 12;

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
  botonPrueba: (nombre, diasPrueba) => (diasPrueba > 0 ? `Probar ${nombre} ${diasPrueba} días gratis` : `Elegir ${nombre}`),
  infoGratis: "Puedes pasar a otro plan cuando quieras desde Configuración.",
  infoPrueba: (fechaFin) =>
    `No te cobramos hoy. El ${fechaFin} te recordamos que termina la prueba; si no pagas, tu cuenta sigue en Gratis con todos tus datos.`,
  infoPagoDirecto: "Puedes cambiar o cancelar tu plan cuando quieras desde Configuración.",
  cargandoPlanes: "Cargando los planes disponibles...",
  errorPlanes: "No pudimos cargar los planes disponibles. Revisa tu conexión e inténtalo de nuevo.",
  sinPlanes: "Por ahora no hay planes disponibles para registro.",
  reintentar: "Volver a intentar",
};
