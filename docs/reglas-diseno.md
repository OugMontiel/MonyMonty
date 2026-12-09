# Reglas de Diseño (ARQ / PRI / COL / TIP / MOV / ICO / ACC / TXT)

Decisiones y restricciones de diseño, accesibilidad y tono de marca. **Única fuente de verdad de valores exactos (hex, px, radios, sombras,
duraciones, curvas):** `project/ds/monymonty/tokens.json` y `src/assets/tema/tema.css`.

## Arquitectura (ARQ)

- **ARQ-1. Tres capas estrictas.** Tokens (`project/ds/monymonty/tokens.json`) → variables autogeneradas
  (`src/assets/tema/MonyMontyStyle.css`, **prohibido editar a mano**) → alias cortos y clases (`src/assets/tema/tema.css`). Ningún
  componente salta una capa.
- **ARQ-2. Prohibidos los valores sueltos.** Nunca escribir hexadecimales, píxeles, radios, sombras ni duraciones crudas en componentes:
  usar clases del sistema o tokens cortos (`--brand`, `--dur-*`, `--ease-*`), y emplear exclusivamente `--space-*` para espaciado,
  `--radius-*` para radios y `--shadow-*` para sombras.
- **ARQ-3. Todo UI nuevo vive dentro de `.tema`.** Fuera de `<div class="tema" :data-theme="temaActual">` no existen las variables ni las
  clases del sistema.
- **ARQ-4. El tema se controla con `data-theme`.** `light` o `dark` actualiza colores y sombras en bloque.
- **ARQ-5. Lo teletransportado lleva `.tema` reactivo.** Todo `<Teleport to="body">` envuelve su contenido en
  `<div class="tema" :data-theme="temaActual">`, nunca quemado en `"light"`.
- **ARQ-6. Envoltorios sin caja con `display: contents`.** Cuando un contenedor `.tema` no deba interferir con `position: sticky` o `fixed`,
  usar una clase propia con `display: contents`.
- **ARQ-7. Frontera de migración.** No mezclar `.tema` dentro de un componente heredado (Tailwind/PrimeVue). Migrar por vista o contenedor
  raíz completo para evitar conflictos de cascada.

## Principios (PRI)

- **PRI-1. El color comunica significado.** Verde (`--income`) = ingreso, rojo (`--expense`) = gasto/error, índigo (`--balance`) = saldo,
  azul (`--info`) = transferencia/info, ámbar (`--warning`) = alerta, naranja (`--brand*`) = marca/acción. Un color de dinero nunca se usa
  para decorar.
- **PRI-2. Nunca depender solo del color.** Todo monto con signo usa `+` o menos tipográfico `−` (nunca guion `-`) o icono direccional;
  badges y estados siempre incluyen texto.
- **PRI-3. Cálido y cercano.** Superficies claras cálidas, radios generosos y comunicación en segunda persona (_tú_).
- **PRI-4. Diseñado también para móvil (`390px`).** Toda vista contempla apilado, barra inferior y modales como hoja inferior (`LAY-3` en
  `docs/reglas-layout-componentes.md`).

## Colores (COL)

- **COL-1. Usar siempre el alias corto.** Consumir `var(--brand)`, nunca hexadecimales ni variables largas de `MonyMontyStyle.css`.
- **COL-2. Respetar el rol semántico de cada token.** No reutilizar un token fuera de su propósito (`--ink-subtle` nunca en párrafos;
  `--line` solo decorativo; `--line-strong` para bordes de controles).
- **COL-3. Texto naranja pequeño con `--brand-ink`, nunca `--brand`.** Reservar `--brand` para iconos activos, gráficos y texto ≥ 24 px.
- **COL-4. Texto sobre `--brand-strong` siempre en `--on-brand`.**
- **COL-5. Diferenciación por luminosidad.** Dos colores que deban distinguirse en un mismo contexto deben diferir también en claridad, no
  solo en matiz.
- **COL-6. Prohibido inventar colores en componentes.** Todo color nuevo se crea primero como token (`CAM-2` en `docs/reglas-cambios.md`).

## Tipografía y dinero (TIP)

- **TIP-1. Familia única.** Plus Jakarta Sans (`--font-sans`) con respaldo de sistema.
- **TIP-2. Jerarquía mediante clases `.t-*`.** Usar las clases tipográficas de `tema.css` sin redefinir tamaños ni pesos sueltos.
- **TIP-3. Un solo `<h1>` por vista.** Los títulos de modales y secciones usan `<h2>` con `.t-h2`.
- **TIP-4. Títulos largos en barras con truncado.** Aplicar `.ellipsis` y `min-width: 0` para que ningún título empuje botones fuera de la
  pantalla.
- **TIP-5. Cifras tabulares obligatorias en dinero.** Todo monto usa `.t-amt*`, `.num` o `.monto`.
- **TIP-6. Formato colombiano y casos borde de dinero.**
  - **Estándar:** espacio tras `$` y punto de miles (`$ 5.817.300`); porcentajes con coma decimal (`8,4 %`).
  - **Ingreso / gasto:** `+ $ 1.200.000` (verde) y `− $ 48.900` (rojo, menos tipográfico `−`).
  - **Monto en `$ 0`:** neutro (`$ 0`), sin signo `+` ni `−`, en color neutro (`--ink-muted` o `--ink`), nunca verde ni rojo.
  - **Números largos en móvil:** evitar desbordamiento horizontal mediante reducción fluida o abreviación controlada (`$ 5,0 M`),
    manteniendo el valor exacto accesible en el detalle.

## Movimiento (MOV)

- **MOV-1. Duraciones solo con `--dur-*`.**
- **MOV-2. Curvas solo con `--ease-*`.**
- **MOV-3. Reutilizar los patrones de `tema.css`.** No inventar animaciones ni keyframes paralelos fuera del sistema.
- **MOV-4. `prefers-reduced-motion` es intocable.** No eliminar la regla de `tema.css` ni crear animaciones JS que ignoren la preferencia
  del sistema.

## Iconografía (ICO)

- **ICO-1. Set único.** Usar exclusivamente `<Icon>` de `@iconify/vue` con Ionicons outline (`ion:<nombre>-outline`).
- **ICO-2. Dimensiones explícitas.** Declarar siempre `:width` y `:height` en cada `<Icon>`.
- **ICO-3. Prohibiciones.** Prohibido PrimeIcons (`pi pi-*`), copiar trazos SVG de iconos a mano, crear diccionarios SVG o renderizar iconos
  con `v-html`.
- **ICO-4. Iconos con significado en caja `.ico`.** Usar `.ico` con su variante semántica o de categoría (`tema.css`).

## Accesibilidad (ACC)

- **ACC-1. Contraste mínimo.** ≥ 4.5:1 para texto normal (incluidas etiquetas pequeñas) y ≥ 3:1 para texto ≥ 24 px o controles gráficos, en
  tema claro y oscuro.
- **ACC-2. HTML semántico real.** `<button>` para acciones, `<a href>` / `router-link` para navegación e `<input>` asociado a `<label>`.
  Prohibido `@click` en `<div>` o `<span>`.
- **ACC-3. Foco visible obligatorio.** Mantener `:focus-visible` en `--brand-strong`. Prohibido `outline: 0` sin reemplazo visible.
- **ACC-4. Atributos ARIA.** `aria-label` en botones de solo icono, `aria-current="page"` en navegación activa,
  `aria-expanded`/`aria-haspopup` en menús y `role="progressbar"` con `aria-valuenow` en barras de progreso.
- **ACC-5. Área táctil mínima en móvil.** Todo elemento interactivo en móvil mide al menos `44 × 44 px`.
- **ACC-6. Navegación por teclado.** `Escape` cierra modales y menús; `Ctrl/Cmd + K` abre búsqueda; los modales aplican _focus trap_ y
  retorno de foco (`COM-7` en `docs/reglas-layout-componentes.md`).

## Textos y Tono de Marca (TXT)

- **TXT-1. Español cercano, de _tú_ y acorde a MonyMonty.** Todo texto, placeholder, `alt` y validación debe ser directo, coherente con el
  dominio de la marca y sin culpabilizar; nunca mezclar _tú_ y _usted_ en una misma pantalla o flujo.
- **TXT-2. Concreto y accionable.** Priorizar información útil sobre etiquetas abstractas o jerga técnica.
- **TXT-3. Botones con verbos claros.** Indicar la acción exacta; prohibido "Haz clic aquí" o etiquetas ambiguas.
- **TXT-4. Errores orientados a la solución.** Indicar cómo corregir el problema en lugar de mostrar códigos técnicos.
- **TXT-5. Estados vacíos con siguiente paso.** Explicar la ausencia de datos y ofrecer una acción directa.
- **TXT-6. Funcionalidades pendientes.** Mostrar siempre `"Próximamente"` con tono amable (nunca `"En desarrollo"` ni placeholders
  literales).
