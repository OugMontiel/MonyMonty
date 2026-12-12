import {EDAD_MINIMA} from "../logic/registroConstants.js";

// Constantes del panel informativo (infoLogin.vue)
export const TITULOS = [
  "¿Qué es nuestra aplicación?",
  "Nuestra promesa",
  "Asesorías personalizadas",
  "Asesorías grupales",
  "Gestión moderna",
];

export const INTERVALO_MS = 8000;

// Pausa sin eventos de scroll que marca el fin del desplazamiento suave del índice legal
export const FIN_SCROLL_MS = 150;

// Constantes compartidas de documentos legales
// Datos del titular; los que siguen entre corchetes están pendientes de definir por el responsable legal
export const ACTUALIZADO = "24 de enero de 2026";
const TITULAR_LEGAL = "Monteflor";
const DOCUMENTO_LEGAL = "[NIT o documento]";
const DOMICILIO_LEGAL = "Bucaramanga, Santander, Colombia";
const CORREO_SOPORTE = "[soporte@tuapp.com]";

// Valores de ?legal= con los que un enlace externo (landing) abre cada documento al cargar
export const PARAM_LEGAL = {
  terminos: "terminos",
  privacidad: "privacidad",
};

// Constantes de Política de Privacidad (politicaPrivacidad.vue)
// Pendiente de definir por el responsable del tratamiento (igual que en la política anterior)
export const CORREO_PRIVACIDAD = "[privacidad@tuapp.com]";

export const RESUMEN_PRIVACIDAD = [
  {
    icono: "ion:layers-outline",
    tono: "balance",
    titulo: "Qué guardamos",
    texto: "Tus datos de perfil y lo que registras: movimientos, categorías y presupuesto, además de datos de uso como IP y navegador.",
  },
  {
    icono: "ion:bulb-outline",
    tono: "brand",
    titulo: "Para qué",
    texto: "Para tu registro e inicio de sesión, mostrarte tu tablero y rankings, mejorar la experiencia y cumplir obligaciones legales.",
  },
  {
    icono: "ion:people-outline",
    tono: "info",
    titulo: "Con quién",
    texto: "No vendemos tus datos. Solo se comparten si el servicio lo necesita (hosting, analítica) o si lo exige una autoridad.",
  },
  {
    icono: "ion:download-outline",
    tono: "income",
    titulo: "Tus derechos",
    texto: "Conocer, actualizar, rectificar, revocar y suprimir tus datos, de forma gratuita.",
  },
];

export const SECCIONES_PRIVACIDAD = [
  {
    titulo: "1. Responsable del tratamiento",
    lineas: [
      `Responsable: ${TITULAR_LEGAL}`,
      `NIT / CC: ${DOCUMENTO_LEGAL}`,
      `Domicilio: ${DOMICILIO_LEGAL}`,
      `Contacto: ${CORREO_PRIVACIDAD}`,
    ],
  },
  {
    titulo: "2. Datos que recolectamos",
    lineas: [
      "Datos de identificación: nombre, documento de identidad, correo electrónico, número de teléfono.",
      "Datos financieros: información relacionada con movimientos, categorías y presupuesto (estrictamente necesario).",
      "Datos de uso: dirección IP, tipo de dispositivo, navegador, fecha y hora de acceso.",
      "Geolocalización: aproximada, solo si lo autorizas expresamente.",
    ],
  },
  {
    titulo: "3. Finalidades del tratamiento",
    lineas: [
      "Registro y autenticación.",
      "Gestión de dashboard y rankings.",
      "Mejora de la experiencia técnica.",
      "Cumplimiento de obligaciones legales.",
    ],
  },
  {
    titulo: "4. Derechos (Habeas Data)",
    lineas: [
      "Como titular tienes derecho gratuito a conocer, actualizar, rectificar, revocar y suprimir tus datos.",
      `Para ejercerlos escribe a ${CORREO_PRIVACIDAD}.`,
    ],
  },
  {
    titulo: "5. Compartición de datos",
    lineas: [
      "No vendemos tus datos. Solo los compartimos si:",
      "Es necesario para el servicio (proveedores de hosting, analítica).",
      "Lo exige una autoridad competente.",
    ],
  },
  {
    titulo: "6. Seguridad",
    lineas: [
      "Implementamos medidas técnicas y organizativas (cifrado, firewalls) para proteger tus datos contra acceso no autorizado, pérdida o alteración.",
    ],
  },
  {
    titulo: "7. Cambios a la política",
    lineas: ["Podemos actualizar esta política. Te notificaremos los cambios importantes en la plataforma o por correo."],
  },
  {titulo: "8. Contacto", lineas: [`Email: ${CORREO_PRIVACIDAD}`, `Dirección: ${DOMICILIO_LEGAL}`]},
];

// Constantes de Términos y Condiciones (terminosCondiciones.vue)
// BORRADOR: redactado con base en la normativa colombiana (Ley 1480 de 2011, Ley 527 de 1999,
// Ley 1581 de 2012, Ley 23 de 1982 y Decreto 587 de 2016). Debe revisarlo un abogado antes de publicarse.
export const SECCIONES_TERMINOS = [
  {
    id: "t1",
    titulo: "1. Qué es MonyMonty",
    resumen: "Una plataforma para registrar, entender y planear tu dinero personal. No es un banco ni mueve tu dinero real.",
    lineas: [
      `MonyMonty es un servicio digital ofrecido por ${TITULAR_LEGAL}, con domicilio en ${DOMICILIO_LEGAL}.`,
      "Te permite registrar tus movimientos, organizarlos por cuentas y categorías, ver reportes y aprender sobre finanzas personales.",
      "MonyMonty no es una entidad vigilada por la Superintendencia Financiera de Colombia: no recibe depósitos, no guarda ni transfiere tu dinero, no se conecta a tus cuentas bancarias sin tu autorización expresa y no ejecuta pagos ni inversiones por ti.",
      "Los saldos que ves en MonyMonty son los que tú registras. No reemplazan los extractos oficiales de tu banco o entidad financiera.",
    ],
  },
  {
    id: "t2",
    titulo: "2. Aceptación de estos términos",
    resumen: "Al crear tu cuenta y marcar la casilla de aceptación, estos términos se vuelven un acuerdo entre tú y MonyMonty.",
    lineas: [
      "Estos términos regulan el uso de la aplicación web, las aplicaciones móviles y cualquier otro canal de MonyMonty.",
      "Al marcar la casilla de aceptación y crear tu cuenta, aceptas estos términos. Conforme a la Ley 527 de 1999, esa aceptación electrónica tiene la misma validez que una firma en papel.",
      "El tratamiento de tus datos personales se rige por nuestra Política de privacidad, que también debes leer y aceptar.",
      "Si no estás de acuerdo con estos términos, no crees la cuenta ni uses el servicio.",
    ],
  },
  {
    id: "t3",
    titulo: "3. Tu cuenta",
    resumen: "Eres responsable de mantener tu contraseña en privado y de la información que registras.",
    lineas: [
      `Para usar MonyMonty debes ser mayor de ${EDAD_MINIMA} años y tener capacidad legal para obligarte.`,
      "La información que entregas al registrarte (nombre, fecha de nacimiento, correo) debe ser verdadera y estar actualizada.",
      "Tu cuenta es personal e intransferible. Mantén tu contraseña en secreto y avísanos de inmediato si sospechas que alguien más la está usando.",
      "Eres responsable de lo que ocurra en tu cuenta mientras no nos hayas avisado de un acceso no autorizado.",
    ],
  },
  {
    id: "t4",
    titulo: "4. Uso aceptable",
    resumen: "Usa MonyMonty solo para tus finanzas o las de tu hogar, sin intentar afectar el servicio.",
    lineas: [
      "Puedes usar MonyMonty para organizar tus finanzas personales o las de tu hogar.",
      "No está permitido: usar el servicio para actividades ilegales o para lavar activos; intentar acceder a cuentas o datos de otras personas; copiar, revender o explotar comercialmente el servicio sin autorización; enviar software malicioso; ni sobrecargar o intentar vulnerar la plataforma.",
      "Si detectamos un uso contrario a estos términos o a la ley, podremos limitar o suspender tu cuenta según lo descrito en la sección 11.",
    ],
  },
  {
    id: "t5",
    titulo: "5. La información que registras",
    resumen: "Lo que registras sigue siendo tuyo. Solo lo usamos para prestarte el servicio, según la Política de privacidad.",
    lineas: [
      "Los movimientos, cuentas, categorías, metas y demás datos que registras te pertenecen.",
      "Nos autorizas a almacenarlos y procesarlos únicamente para prestarte el servicio, generar tus reportes y mejorar MonyMonty, conforme a la Ley 1581 de 2012 y a nuestra Política de privacidad.",
      "No vendemos tu información. Podemos usar datos agregados y anonimizados, que no permiten identificarte, para estadísticas y mejoras del producto.",
      "Puedes descargar tu información o pedir que la eliminemos en cualquier momento.",
    ],
  },
  {
    id: "t6",
    titulo: "6. Planes, pagos y prueba gratis",
    resumen: "El plan Gratis no tiene costo. Básico y Premium se cobran por periodo y puedes cancelarlos cuando quieras.",
    lineas: [
      "El plan Gratis no tiene costo ni fecha de vencimiento. Los planes Básico y Premium tienen las funciones y el precio que se muestran al elegirlos, en pesos colombianos e incluyendo los impuestos que apliquen.",
      "Los planes de pago pueden incluir una prueba gratis por los días indicados al elegir el plan. No te cobramos durante la prueba; antes de que termine te recordamos la fecha del primer cobro. Si no confirmas el pago, tu cuenta sigue en el plan Gratis con todos tus datos.",
      "Las suscripciones se renuevan al final de cada periodo (mensual o anual) por el mismo valor, salvo que las canceles antes de la fecha de renovación.",
      "Si cambiamos el precio de un plan, te avisaremos con al menos 30 días de anticipación. El nuevo precio aplicará desde tu siguiente renovación y podrás cancelar antes si no estás de acuerdo.",
      "Los pagos los procesa una pasarela de pagos externa. MonyMonty no almacena los datos completos de tu tarjeta.",
    ],
  },
  {
    id: "t7",
    titulo: "7. Retracto, cancelación y reembolsos",
    resumen: "Puedes retractarte de una compra en los 5 días hábiles siguientes y cancelar tu plan cuando quieras.",
    lineas: [
      "Derecho de retracto: como compras a distancia, tienes 5 días hábiles desde el pago para retractarte, según el artículo 47 de la Ley 1480 de 2011. Si lo ejerces, te devolvemos el dinero en un plazo máximo de 30 días calendario.",
      "Cancelación: puedes cancelar tu suscripción en cualquier momento desde Configuración. Conservas las funciones del plan hasta el final del periodo ya pagado y luego tu cuenta pasa al plan Gratis.",
      "Reversión del pago: si se presenta un fraude, una operación que no solicitaste o el servicio no se presta, puedes pedir la reversión del pago en los términos del artículo 51 de la Ley 1480 de 2011 y del Decreto 587 de 2016.",
      "Fuera de los casos anteriores o de los que la ley establezca, los periodos ya pagados no son reembolsables.",
    ],
  },
  {
    id: "t8",
    titulo: "8. Contenido educativo y asesorías",
    resumen: "Los consejos y mentorías son educativos; las decisiones finales sobre tu dinero son tuyas.",
    lineas: [
      "Las lecciones, consejos, alertas y asesorías de MonyMonty tienen fines educativos y de organización personal.",
      "No constituyen asesoría financiera, tributaria, legal ni recomendaciones profesionales de inversión en el mercado de valores.",
      "Las decisiones que tomes sobre tu dinero son tuyas. Antes de decisiones importantes, como créditos o inversiones, consulta con un profesional autorizado.",
    ],
  },
  {
    id: "t9",
    titulo: "9. Propiedad intelectual",
    resumen: "La marca, el diseño y el software de MonyMonty nos pertenecen; te damos permiso para usarlos mientras tengas tu cuenta.",
    lineas: [
      "La marca MonyMonty, los logotipos, el diseño, los textos, las lecciones y el software están protegidos por las normas de propiedad intelectual, incluida la Ley 23 de 1982.",
      "Te otorgamos una licencia personal, no exclusiva e intransferible para usar MonyMonty mientras tu cuenta esté activa y cumplas estos términos.",
      "No puedes copiar, modificar, distribuir ni hacer ingeniería inversa del servicio sin nuestra autorización por escrito.",
    ],
  },
  {
    id: "t10",
    titulo: "10. Disponibilidad y responsabilidad",
    resumen: "Trabajamos para que el servicio esté disponible y seguro, sin garantizar que no tenga interrupciones.",
    lineas: [
      "Trabajamos para que MonyMonty esté disponible y seguro, pero pueden presentarse interrupciones por mantenimiento, fallas técnicas o causas ajenas a nosotros. Cuando podamos, te avisaremos con anticipación.",
      "No respondemos por decisiones tomadas a partir de información incompleta o incorrecta que tú hayas registrado, ni por fallas de tu dispositivo, de tu conexión o de servicios de terceros.",
      "Nada de lo dispuesto en estos términos limita los derechos que te reconoce la Ley 1480 de 2011 como consumidor; las limitaciones de responsabilidad aplican solo en la medida en que la ley lo permita.",
    ],
  },
  {
    id: "t11",
    titulo: "11. Suspensión y cierre de la cuenta",
    resumen: "Puedes cerrar tu cuenta cuando quieras; nosotros solo la suspendemos si se incumplen estos términos o la ley.",
    lineas: [
      "Puedes cerrar tu cuenta en cualquier momento desde Configuración. Antes de hacerlo puedes descargar tu información.",
      "Podemos suspender o cerrar una cuenta si se usa en contra de estos términos o de la ley. Salvo casos graves o una orden de autoridad, te avisaremos antes y te explicaremos el motivo.",
      "Al cerrar la cuenta eliminamos o anonimizamos tus datos dentro de los 30 días siguientes, salvo los que debamos conservar por obligación legal.",
    ],
  },
  {
    id: "t12",
    titulo: "12. Cambios, ley aplicable y contacto",
    resumen: "Te avisaremos de los cambios importantes. Estos términos se rigen por las leyes de Colombia.",
    lineas: [
      "Podemos actualizar estos términos. Te avisaremos de los cambios importantes dentro de la plataforma o por correo con al menos 15 días de anticipación. Si sigues usando MonyMonty después de esa fecha, entenderemos que los aceptas; si no estás de acuerdo, puedes cerrar tu cuenta.",
      "Estos términos se rigen por las leyes de la República de Colombia.",
      `Para preguntas, quejas o reclamos escríbenos a ${CORREO_SOPORTE}. Te responderemos en un plazo máximo de 15 días hábiles. Si no quedas satisfecho, puedes acudir a la Superintendencia de Industria y Comercio (SIC).`,
    ],
  },
];

// Resumen legal del registro (ResumenLegal.vue): reutiliza los resúmenes de las secciones clave de los Términos
const IDS_RESUMEN_TERMINOS = ["t1", "t3", "t6", "t7", "t8"];
export const RESUMEN_TERMINOS = SECCIONES_TERMINOS.filter((s) => IDS_RESUMEN_TERMINOS.includes(s.id)).map((s) => s.resumen);
