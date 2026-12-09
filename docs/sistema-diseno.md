# Sistema de Diseño MonyMonty

Reglas de decisión visual, semántica, accesibilidad y tono de marca. **Única fuente de verdad de valores exactos (colores hex, tamaños,
radios, sombras, duraciones y curvas):** `project/ds/monymonty/tokens.json` (lienzo) y `src/assets/tema/tema.css` (implementación). Aquí
solo se documentan criterios de uso; no se duplican valores crudos.

## Arquitectura (ARQ)

- **ARQ-1. Tres capas estrictas.** Ningún componente salta una capa:
  1. **Tokens (`project/ds/monymonty/tokens.json`):** decisión de diseño y propósito de cada valor.
  2. **Variables (`src/assets/tema/MonyMontyStyle.css`):** archivo autogenerado en `:root`. **Prohibido editar a mano.**
  3. **Tema y clases (`src/assets/tema/tema.css`):** alias cortos (`--brand`, `--ink`, `--surface`, `--space-*`, `--radius-*`, `--shadow-*`,
     `--dur-*`, `--ease-*`), temas claro/oscuro y clases de componentes.
- **ARQ-2. Prohibidos los valores sueltos.** Nunca escribir hexadecimales, píxeles, radios, sombras ni duraciones crudas en componentes:
  usar clases del sistema o variables cortas (`--brand`, `--space-*`, `--radius-*`, `--shadow-*`, `--dur-*`, `--ease-*`).
- **ARQ-3. Todo vive dentro de `.tema`.** Fuera de `<div class="tema" :data-theme="temaActual">` no existen las variables ni las clases del
  sistema.
- **ARQ-4. El tema se controla con `data-theme`.** `light` o `dark` actualiza colores y sombras en bloque.
- **ARQ-5. Lo teletransportado lleva `.tema` reactivo.** Todo `<Teleport to="body">` (modales, drawers, popovers globales) envuelve su
  contenido en `<div class="tema" :data-theme="temaActual">` sincronizado con el tema activo, **nunca** quemado en `"light"`.
- **ARQ-6. Envoltorios sin caja con `display: contents`.** Si un contenedor `.tema` no debe interferir con `position: sticky` o `fixed`,
  usar una clase propia con `display: contents` (ej. `.topbar-scope`).
- **ARQ-7. Carga del sistema.** `src/main.js` importa `tema.css` (que importa `MonyMontyStyle.css`) y `index.html` carga Plus Jakarta Sans
  (pesos 400–800).
- **ARQ-8. Frontera de migración.** No mezclar `.tema` dentro de un componente heredado (Tailwind/PrimeVue). Migrar por vista o contenedor
  raíz completo; las islas parciales rompen la cascada (`ERR-2` en `docs/errores-conocidos.md`).

## Principios (PRI)

- **PRI-1. El color comunica significado.** Verde = ingreso (`--income`), rojo = gasto/error (`--expense`), índigo = saldo (`--balance`),
  azul = transferencia/info (`--info`), ámbar = alerta (`--warning`), naranja = marca y acción (`--brand*`). Un color de dinero nunca se usa
  para decorar.
- **PRI-2. Nunca depender solo del color.** Todo monto con signo usa `+` o menos tipográfico `−` (nunca guion `-`) o icono direccional;
  badges y estados siempre incluyen texto.
- **PRI-3. Un solo botón primario por vista.** El resto usa variantes secundarias, suaves o fantasma (`COM-3` en
  `docs/layout-componentes.md`).
- **PRI-4. Los montos siempre se alinean.** Todo número monetario usa cifras tabulares (`TIP-7`).
- **PRI-5. Movimiento con propósito.** Las animaciones explican cambios de estado, no decoran, y respetan `prefers-reduced-motion`
  (`MOV-4`).
- **PRI-6. Cálido y cercano.** Superficies claras cálidas, radios generosos y comunicación en segunda persona (_tú_).
- **PRI-7. Diseñado también para móvil (390 px).** Toda pantalla debe contemplar apilado, barra inferior y modales como hoja inferior
  (`LAY-3` en `docs/layout-componentes.md`).

## Colores (COL)

Consultar los valores exactos de superficies (`--bg`, `--surface*`, `--line*`, `--ink*`, `--overlay`), marca (`--brand*`, `--on-brand`),
estados (`--income`, `--expense`, `--balance`, `--info`, `--warning` y sus `-tint`) y categorías (`--cat-*`) en `src/assets/tema/tema.css`.

- **COL-1. Usar siempre el alias corto.** Consumir `var(--brand)`, nunca hexadecimales ni variables largas de `MonyMontyStyle.css`.
- **COL-2. Respetar el rol semántico de cada token.** No reutilizar un token fuera de su propósito (ej. `--ink-subtle` es solo para iconos
  decorativos, placeholders grandes y marcas de eje, nunca para párrafos; `--line` es decorativo y `--line-strong` es para bordes de
  controles interactivos).
- **COL-3. Texto naranja pequeño siempre con `--brand-ink`, nunca `--brand`.** En tema claro, `--brand` sobre blanco no alcanza 4.5:1;
  reservar `--brand` para iconos activos, gráficos y texto ≥ 24 px.
- **COL-4. Texto sobre `--brand-strong` siempre en `--on-brand`.** Garantiza contraste en ambos temas.
- **COL-5. Diferenciación por luminosidad.** Dos colores que deban distinguirse en un mismo contexto deben diferir también en claridad, no
  solo en matiz (daltonismo).
- **COL-6. Prohibido inventar colores en componentes.** Si se requiere un color nuevo, crear primero el token siguiendo `CAM-2` en
  `docs/flujo-cambios.md`.

## Tipografía y dinero (TIP)

Consultar escala, interlineados y pesos exactos de `.t-display`, `.t-h1`–`.t-h3`, `.t-amt*`, `.t-sm`, `.t-label`, `.t-xs` y `.t-over` en
`src/assets/tema/tema.css`.

- **TIP-1. Familia única.** Plus Jakarta Sans (`--font-sans`) con respaldo de sistema.
- **TIP-2. Jerarquía mediante clases.** Usar las clases tipográficas del sistema (`.t-*`) en lugar de redefinir tamaños y pesos sueltos.
- **TIP-3. Semántica de pesos.** 400 regular, 500 texto base, 600 navegación/menús, 700 subtítulos/montos/botones/etiquetas, 800
  display/h1/montos grandes/overline.
- **TIP-4. Escala responsiva en móvil (`≤ 720px`).** Los títulos de barra superior, saludos y montos KPI reducen tamaño según las reglas de
  `tema.css` para evitar saltos de línea agresivos.
- **TIP-5. Un solo `<h1>` por vista.** Los títulos de modales y secciones usan `<h2>` con `.t-h2`.
- **TIP-6. Títulos largos en barras con truncado.** Aplicar `.ellipsis` y `min-width: 0` para que ningún título empuje botones fuera de la
  pantalla.
- **TIP-7. Cifras tabulares obligatorias en dinero.** Todo monto usa `.t-amt*`, `.num` o `.monto`.
- **TIP-8. Formato colombiano y casos borde de dinero.**
  - **Estándar:** espacio después de `$` y punto de miles (`$ 5.817.300`); porcentajes con coma decimal (`8,4 %`).
  - **Ingreso / gasto:** `+ $ 1.200.000` (verde) y `− $ 48.900` (rojo, menos tipográfico `−`).
  - **Monto en `$ 0`:** presentación neutra (`$ 0`), **sin signo** `+` ni `−`, en color neutro (`--ink-muted` o `--ink` según jerarquía),
    nunca verde ni rojo.
  - **Números largos en móvil:** en tarjetas o filas estrechas (`≤ 720px`), evitar desbordamiento horizontal mediante reducción fluida o
    abreviación controlada (`$ 5,0 M`), manteniendo el valor exacto accesible en el detalle.

## Movimiento (MOV)

Consultar duraciones (`--dur-fast`, `--dur-base`, `--dur-slow`, `--dur-chart`) y curvas (`--ease-out`, `--ease-in-out`, `--ease-spring`) en
`src/assets/tema/tema.css`.

- **MOV-1. Duraciones solo con `--dur-*`.** Fast para hover/press, base para controles/menús, slow para capas/tarjetas, chart para gráficos
  y conteos.
- **MOV-2. Curvas solo con `--ease-*`.** `--ease-out` para entradas, `--ease-in-out` para desplazamientos de estado y `--ease-spring` para
  micro-rebotes.
- **MOV-3. Reutilizar los patrones del sistema.** Usar exclusivamente las clases y keyframes definidos en `tema.css` (`.rise`, `.fadein`,
  `.popin` con `--i`, `.progress > i` con `--w`, `.chart`, `modal-in`, `drawer-in`, `sheet-in`, `.err`, `.skel`). No inventar animaciones
  paralelas.
- **MOV-4. `prefers-reduced-motion` es intocable.** No eliminar la regla de `tema.css` ni crear animaciones en JS que ignoren la preferencia
  del sistema.

## Iconografía (ICO)

- **ICO-1. Set único.** Usar exclusivamente `<Icon>` de `@iconify/vue` con Ionicons outline (`ion:<nombre>-outline`).
- **ICO-2. Dimensiones explícitas.** Declarar siempre `:width` y `:height` en cada `<Icon>`.
- **ICO-3. Prohibiciones.** Prohibido usar PrimeIcons (`pi pi-*`), copiar trazos SVG de iconos a mano, crear diccionarios SVG o renderizar
  iconos con `v-html`.
- **ICO-4. Criterio de tamaños.** 14–16 px en chips/badges/botones `.sm`; 18 px en menús/búsqueda/`.ico.sm`; 20 px en botones/inputs/filas;
  22 px en navegación/`.ico`; 28 px en botón central `+` móvil; 48 px en estados vacíos.
- **ICO-5. Iconos con significado en caja de color.** Usar `.ico` con su variante semántica o de categoría (`COM-9` en
  `docs/layout-componentes.md`).
- **ICO-6. Accesibilidad en botones de solo icono.** Todo botón que solo contiene icono debe declarar `aria-label` (`ACC-4`).

## Accesibilidad (ACC)

- **ACC-1. Contraste mínimo.** Al menos 4.5:1 para texto normal (incluidas etiquetas pequeñas) y 3:1 para texto ≥ 24 px o controles
  gráficos; se cumple respetando `COL-2`–`COL-4`.
- **ACC-2. HTML semántico real.** `<button>` para acciones, `<a href>` / `router-link` para navegación e `<input>` asociado a `<label>`.
  Prohibido `@click` en `<div>` o `<span>`.
- **ACC-3. Foco visible obligatorio.** Mantener `:focus-visible` en `--brand-strong`. Prohibido `outline: 0` sin reemplazo visible.
- **ACC-4. Atributos ARIA.** `aria-label` en botones de solo icono, `aria-current="page"` en navegación activa, `aria-expanded` y
  `aria-haspopup` en menús desplegables, `role="progressbar"` con `aria-valuenow` en barras de progreso.
- **ACC-5. Área táctil mínima en móvil.** Todo elemento interactivo en móvil debe tener al menos 44 × 44 px de área clicable.
- **ACC-6. Navegación por teclado.** `Escape` cierra modales y menús; `Ctrl/Cmd + K` abre la búsqueda; los modales aplican _focus trap_ y
  retorno de foco (`COM-12` en `docs/layout-componentes.md`).
- **ACC-7. Respeto a movimiento reducido.** Cumplir `MOV-4`.

## Textos y Tono de Marca (TXT)

- **TXT-1. Español cercano y de _tú_.** Claro, directo y sin culpabilizar; nunca mezclar _tú_ y _usted_ en una misma pantalla o flujo.
- **TXT-2. Concreto y accionable.** Preferir información útil ("Puedes gastar **$ 79.800** al día · quedan 23 días") sobre etiquetas
  abstractas ("Presupuesto disponible diario").
- **TXT-3. Botones orientados a la acción.** Usar verbos claros ("Nuevo movimiento", "Guardar", "Ver todos"). Prohibido "Haz clic aquí" o
  etiquetas ambiguas.
- **TXT-4. Errores que indican cómo corregir.** Explicar qué hacer ("Selecciona tu género", "Lee y acepta los Términos para continuar") en
  lugar de códigos técnicos o mensajes genéricos.
- **TXT-5. Estados vacíos con siguiente paso.** Explicar por qué no hay datos y ofrecer una acción directa.
- **TXT-6. Funcionalidades pendientes.** Mostrar siempre `"Próximamente"` con tono amable (nunca `"En desarrollo"` ni placeholders
  literales).
- **TXT-7. Copy externalizado y coherente con la marca.** Revisar textos, placeholders, `alt` de imágenes y validaciones contra el dominio
  MonyMonty y declararlos en archivos de constantes (`COD-7` en `docs/reglas-codigo.md`).
