# Reglas del sistema de diseño MonyMonty

Estas reglas son obligatorias para toda pantalla, componente o estilo de MonyMonty. Cada regla tiene un código (por ejemplo **COL-3**) para poder citarla en revisiones y pull requests.

## 1. Arquitectura (ARQ)

- **ARQ-1. Tres capas, en este orden.** Ningún componente salta una capa:
  - **Tokens:** `project/ds/monymonty/tokens.json` en el lienzo. Es la decisión de diseño: cada valor con su uso.
  - **Variables:** `src/assets/tema/MonyMontyStyle.css`. Los tokens como variables largas en `:root` (`--color-theme-light-brand`,
    `--typography-title-h1-font-size`). **No se edita a mano:** está marcado como autogenerado.
  - **Tema y clases:** `src/assets/tema/tema.css`. Da nombres cortos (`--brand`, `--ink`, `--surface`…), elige el tema claro u oscuro y
    define todas las clases de componentes.
- **ARQ-2. Prohibidos los valores sueltos.** Un componente nunca escribe `#f25c2f`, `14px` o `0.3s`: usa una clase del sistema o una
  variable corta (`var(--brand)`, `var(--space-4)`, `var(--dur-base)`).
- **ARQ-3. Todo vive dentro de `.tema`.** Fuera de `<div class="tema" data-theme="light">` no existen las variables ni las clases. Así el sistema convive con Tailwind y PrimeVue, que siguen en partes antiguas de la app.
- **ARQ-4. El tema se elige con `data-theme`.** `light` o `dark` cambia todos los colores y sombras a la vez.
- **ARQ-5. Lo teletransportado lleva su propio `.tema`.** Todo `<Teleport to="body">` (modales, drawers) envuelve su contenido en
  `<div class="tema" data-theme="light">`.
- **ARQ-6. Envoltorios sin caja con `display: contents`.** Si el `.tema` no debe romper un `position: sticky` o `fixed`, se le da una clase propia con `display: contents` (ejemplos: `.topbar-scope` en `header.vue` y `.barra-inferior-scope` en `barraInferior.vue`).
- **ARQ-7. Carga.**
  - `src/main.js` importa `tema.css`, que importa `MonyMontyStyle.css`.
  - La fuente Plus Jakarta Sans (pesos 400, 500, 600, 700 y 800) se carga desde Google Fonts en `index.html`.

---

## 2. Principios (PRI)

Salen de la pantalla F0 del lienzo.

- **PRI-1. El color tiene significado.**
  - Verde: ingreso.
  - Rojo: gasto.
  - Índigo: saldo.
  - Azul: transferencia.
  - Naranja: marca y acción.
  - Un color de dinero nunca se usa para decorar.
- **PRI-2. Nunca solo el color.**
  - Todo monto lleva signo o icono: `+ $ 1.200.000` para un ingreso, `− $ 48.900` para un gasto.
  - El signo del gasto es el menos tipográfico `−`, no el guion `-`.
  - Badges y estados siempre llevan texto.
- **PRI-3. Un solo botón primario por vista.** El resto son secundarios, suaves o fantasma.
- **PRI-4. Los montos se alinean.** Todo número de dinero usa cifras tabulares.
- **PRI-5. Se mueve para explicar, no para decorar,** y respeta "Reducir animaciones".
- **PRI-6. Cálido y cercano:** fondo blanco cálido, esquinas redondeadas, textos que hablan de tú.
- **PRI-7. Cada pantalla se piensa también en móvil (390 px).** Menús que se apilan, barra inferior, modales como hoja desde abajo (ver S24 y S24B).

---

## 3. Colores (COL)

- **COL-1. Usa siempre el nombre corto** (`var(--brand)`), nunca el valor ni la variable larga.
- **COL-2. Cada token tiene un uso. No se usa para otra cosa.** Los valores van como claro / oscuro.

### Superficies y texto

- `--bg` · `#f8f7f5` / `#121110`: fondo de toda la app, detrás de tarjetas y sidebar.
- `--surface` · `#ffffff` / `#1b1a18`: tarjetas, modales, sidebar, tablas y drawers.
- `--surface-2` · `#f2f0ec` / `#24221f`: relleno de inputs, hover de filas y menús, pista del segmentado y de las barras de progreso.
- `--surface-3` · `#e9e6e1` / `#2e2b28`: estado presionado, skeletons, divisores gruesos.
- `--line` · `#e5e1db` / `#33302c`: bordes de tarjetas y separadores. Solo decorativo.
- `--line-strong` · `#8f887f` / `#6e675f`: borde de inputs, checkboxes y selects (≥ 3:1 sobre `surface`).
- `--ink` · `#2f2f2f` / `#f4f1ec`: texto principal y montos.
- `--ink-muted` · `#67625b` / `#b3ada5`: texto secundario, etiquetas, descripciones y ejes de gráficos (≥ 5:1).
- `--ink-subtle` · `#8a847c` / `#8a847c`: **solo** iconos decorativos, placeholders grandes y marcas de eje. Nunca párrafos.
- `--overlay` · `rgba(28,24,20,.46)` / `rgba(0,0,0,.62)`: capa detrás de modales y drawers.

### Marca (naranja MonyMonty)

- `--brand` · `#f25c2f` / `#ff6b3d`: iconos activos, indicador del menú, gráficos, texto de 24 px o más.
- `--brand-strong` · `#c9441a` / `#ff7a4f`: relleno del botón primario y del FAB; anillo de foco.
- `--brand-ink` · `#b23c15` / `#ffab8a`: texto naranja pequeño (enlaces y badges de marca), ≥ 5:1.
- `--brand-soft` · `#ff9b73` / `#ffab8a`: halos, gradientes del landing, hover suave de gráficos.
- `--brand-tint` · `#fff1eb` / `#3a2016`: fondo de la píldora activa del menú, chips seleccionados, banners de marca y halo de foco.
- `--on-brand` · `#ffffff` / `#1b0d06`: texto e iconos sobre `--brand-strong`.

### Dinero y estados

Cada color tiene su `-tint` (fondo suave) para badges, iconos y banners. El texto encima va en el color fuerte.

- `--income` · `#077650` / `#3ccf91`, tint `#e6f5ee` / `#12291f`: ingresos. Siempre con `+` o icono ↗.
- `--expense` · `#c4223f` / `#ff6b86`, tint `#fdebef` / `#351820`: gastos y errores de formulario. Siempre con `−` o icono ↘.
- `--balance` · `#4a4fd1` / `#8d93ff`, tint `#eeeffd` / `#1f2040`: saldo disponible y patrimonio.
- `--info` · `#1a63bd` / `#5ea8ff`, tint `#e8f1fc` / `#14243a`: transferencias entre cuentas y mensajes informativos.
- `--warning` · `#955900` / `#f2b544`, tint `#fdf3e1` / `#33270f`: presupuesto al 80–99 %, deudas por vencer.

### Categorías

Son el fondo del icono de categoría, con el icono en blanco (`.ico.cat`). Valen igual en ambos temas.

- `--cat-orange` · `#e4572e`: comida y restaurantes.
- `--cat-teal` · `#0f8f8a`: mercado y supermercado.
- `--cat-indigo` · `#5458d6`: hogar y arriendo.
- `--cat-plum` · `#8b4fb3`: educación.
- `--cat-amber` · `#c27c00`: transporte.
- `--cat-pink` · `#c93f72`: salud y cuidado.
- `--cat-sky` · `#2878c7`: suscripciones y tecnología; icono de transferencias.
- `--cat-green` · `#3d8a3a`: salario y negocio.
- `--cat-slate` · `#5f6b7a`: otros / sin categoría.

### Reglas de uso

- **COL-3. Texto naranja pequeño con `--brand-ink`, nunca con `--brand`.** En tema claro, `--brand` sobre blanco da solo 3.3:1.
- **COL-4. Sobre un fondo `--brand-strong`, el texto va en `--on-brand`.**
- **COL-5. Dos colores que se deben distinguir también cambian de claridad,** no solo de tono (pensando en daltonismo).
- **COL-6. Prohibido inventar colores en un componente.** Si hace falta uno nuevo, primero se crea como token (ver CAM-2).

---

## 4. Tipografía (TIP)

- **TIP-1. Una sola familia: Plus Jakarta Sans** (`--font-sans`), con respaldo `system-ui, -apple-system, "Segoe UI", sans-serif`.
- **TIP-2. Texto base.** Dentro de `.tema`: 15 px / 22 px, peso 500, `font-feature-settings: "ss01"` y suavizado de fuente.
- **TIP-3. Cada texto usa su clase.** Formato: tamaño / interlineado · peso · espaciado entre letras:
  - `.t-display`: 44 / 48 px · 800 · −0.02em. Landing y bienvenidas ("Tu dinero, en orden.").
  - `.t-h1`: 28 / 34 px · 800 · −0.015em. Título de página en la barra superior ("Mi estado actual").
  - `.t-h2`: 20 / 28 px · 700 · −0.01em. Título de modal y de sección ("Últimos movimientos").
  - `.t-h3`: 16 / 24 px · 700. Título de tarjeta ("Gasto por categoría").
  - `.t-amt-xl`: 36 / 40 px · 800 · −0.02em · tabular. Saldo principal.
  - `.t-amt-lg`: 26 / 32 px · 800 · −0.015em · tabular. Valores de tarjetas KPI.
  - `.t-amt`: 15 / 22 px · 700 · tabular. Montos en filas y tablas.
  - Texto base (sin clase): 15 / 22 px · 500. Texto general, inputs y filas.
  - `.t-sm`: 13 / 20 px. Descripciones, ayudas y metadatos ("Acumulado del mes").
  - `.t-label`: 13 / 18 px · 700. Etiquetas de campo y botones pequeños.
  - `.t-xs`: 12 / 16 px. Notas pequeñas ("vs. septiembre"). No tiene token propio.
  - `.t-over`: 11 / 16 px · 800 · 0.08em · MAYÚSCULAS · `--ink-muted`. Rótulos sobre KPI y grupos del menú ("INGRESOS").
- **TIP-4. Pesos y para qué se usan:**
  - 400: regular.
  - 500: texto.
  - 600: ítems de menú y navegación.
  - 700: títulos h2/h3, montos, etiquetas y botones.
  - 800: display, h1, montos grandes y overline.
- **TIP-5. Tamaños en móvil (720 px o menos):**
  - Título de la barra superior: de 28 px a 22 px. En el tablero, `header.vue` lo deja en 20 px.
  - Miga de pan o saludo del topbar: de 13 px a 12 px.
  - `.t-amt-lg`: de 26 px a 20 px.
- **TIP-6. Un solo `h1` por página.** Los modales usan `h2` con `.t-h2`.
- **TIP-7. Todo monto de dinero usa cifras tabulares:** `.t-amt*`, `.num` o `.monto`.
- **TIP-8. Formato colombiano:**
  - Dinero: `$ 5.817.300` (espacio después de `$` y punto de miles).
  - Abreviado: `$ 5,0 M`.
  - Porcentajes: `8,4 %`.
- **TIP-9. Los títulos largos en barras se cortan con `…`** (`.ellipsis`). Nunca empujan los botones fuera de la pantalla.

---

## 5. Espaciado, radios y sombras (ESP)

- **ESP-1. Espaciado solo con `--space-*`** (escala de 4 px) en `padding`, `gap` y `margin`:
  - `--space-1` · 4 px: separación entre icono y texto en chips.
  - `--space-2` · 8 px: gap entre botones y dentro de filas (`.row`, `.col`).
  - `--space-3` · 12 px: padding de inputs y de ítems del menú.
  - `--space-4` · 16 px: gap de grids en móvil; padding de filas.
  - `--space-5` · 20 px: padding de tarjetas.
  - `--space-6` · 24 px: gap de grids en escritorio; padding de modales.
  - `--space-8` · 32 px: padding del contenido principal.
  - `--space-12` · 48 px: separación entre secciones en landing y onboarding.
- **ESP-2. Radios solo con `--radius-*`:**
  - `--radius-sm` · 8 px: chips, badges, kbd y checkbox.
  - `--radius-md` · 12 px: inputs, botones e ítems del menú.
  - `--radius-lg` · 18 px: tarjetas y tablas.
  - `--radius-xl` · 26 px: modales, drawers y hero.
  - `--radius-pill` · 999 px: segmentado, avatares, barras de progreso, FAB y badges.
- **ESP-3. Sombras solo con `--shadow-*`,** que cambian con el tema:
  - `--shadow-sm`: tarjetas en reposo.
  - `--shadow-md`: tarjetas en hover, popovers, menús y botones en hover.
  - `--shadow-lg`: modales y drawers.
  - `--shadow-brand`: botón primario en hover y FAB (sombra naranja).

---

## 6. Movimiento (MOV)

- **MOV-1. Duraciones solo con `--dur-*`:**
  - `--dur-fast` · 140 ms: hover, press y cambio de color.
  - `--dur-base` · 240 ms: segmentado, tabs, toggles, tooltips y menús.
  - `--dur-slow` · 420 ms: entrada de modales, drawers y tarjetas.
  - `--dur-chart` · 1100 ms: trazado de gráficos y conteo de montos.
- **MOV-2. Curvas solo con `--ease-*`:**
  - `--ease-out` · `cubic-bezier(0.22, 1, 0.36, 1)`: entradas de tarjetas, modales y gráficos.
  - `--ease-in-out` · `cubic-bezier(0.65, 0, 0.35, 1)`: movimiento de un punto a otro (indicador del menú, thumb del segmentado).
  - `--ease-spring` · `cubic-bezier(0.34, 1.56, 0.64, 1)`: micro-rebotes (FAB, check de éxito, toggle).
- **MOV-3. Usa los patrones de F0, no inventes otros:**
  - **Entrada escalonada:** `.rise`, `.fadein` o `.popin` con `style="--i: 1"`, `--i: 2`… Cada tarjeta sube 14 px, 70 ms después de la
    anterior.
  - **Micro-rebote:** keyframe `pop` con `--ease-spring`, para FAB, checks y éxito.
  - **Líneas que se dibujan:** `.chart .line`, en `--dur-chart`. Los montos cuentan desde 0.
  - **Barras que crecen:** `.progress > i` con `style="--w: 56%"` y `.chart .bar`, para progreso, presupuesto y metas.
  - **Modal:** el overlay con blur; el modal sube 18 px y escala de .96 a 1 (`modal-in`).
  - **Drawer:** entra desde la derecha (`drawer-in`); en móvil, como hoja desde abajo (`sheet-in`).
  - **Toast:** entra desde la derecha con rebote y tiene una barra de vida de 5 s.
  - **Error de campo:** sacudida corta (`.err`).
  - **Carga:** brillo que recorre el bloque (`.skel`).
- **MOV-4. "Reducir animaciones" es intocable.** El `@media (prefers-reduced-motion: reduce)` de `tema.css` deja toda animación en 1 ms. No se quita, y no se anima con JavaScript nada que esa regla no pueda apagar.

---

## 7. Iconos (ICO)

- **ICO-1. Solo `<Icon>` de `@iconify/vue`, del set Ionicons outline:** `ion:<nombre>-outline`.
- **ICO-2. Siempre con `:width` y `:height` explícitos.**

  ```vue
  <Icon icon="ion:wallet-outline" :width="20" :height="20" />
  ```

- **ICO-3. Prohibido** copiar SVG a mano, hacer diccionarios de iconos o usar `v-html`.
- **ICO-4. Tamaños:**
  - 14–16 px: dentro de chips, badges, chevrons y botones `.sm`.
  - 18 px: ítems de menú, botón de búsqueda, iconos dentro de `.ico.sm`.
  - 20 px: botones de icono, inputs y filas.
  - 22 px: navegación (barra inferior, menú) e iconos dentro de `.ico`.
  - 28 px: el "+" central de la barra inferior.
  - 48 px: estados vacíos e ilustraciones.
- **ICO-5. Los iconos con significado van en una caja de color** (`.ico` con su variante, ver COM-8).
- **ICO-6. Un botón que solo tiene icono lleva `aria-label`.**

---

## 8. Layout y responsive (LAY)

- **LAY-1. Puntos de quiebre.** Usa solo estos:
  - **Más de 1200 px:** escritorio completo.
  - **1200 px o menos:** los paneles de autenticación reducen su relleno.
  - **1100 px o menos:**
    - La sidebar se colapsa a 84 px (solo iconos).
    - `.g4` pasa a 2 columnas y `.g-main` a 1.
    - La búsqueda del topbar queda solo como icono y se oculta el nombre del usuario.
  - **1024 px o menos:** en el tablero, la sidebar pasa a drawer (`sidebar.vue`).
  - **960 px o menos:** la autenticación pasa a una columna y se oculta el panel informativo.
  - **720 px o menos (móvil):**
    - Sin sidebar y con barra inferior.
    - Topbar compacto.
    - Grids a 1 columna (`.g4` a 2) y tarjetas con 16 px de padding.
    - Modales como hoja desde abajo.
- **LAY-2. Escritorio:**
  - **Shell `.app`:** grid de 252 px de sidebar más el contenido (84 px si está colapsada, `.is-collapsed`).
  - **Sidebar `.side`:**
    - Sticky, de alto completo, fondo `--surface` y borde derecho `--line`.
    - Ítems `.nav-item` de 40 px.
    - El ítem activo lleva fondo `--brand-tint`, texto `--brand-ink` y una barra naranja de 4 px a la izquierda.
  - **Barra superior `.barra-superior`:**
    - Sticky, fondo `--bg` al 86 % con desenfoque de 10 px, padding de 20 px × 32 px.
    - Orden fijo: título (miga y `h1`) → búsqueda (220 px, `Ctrl K`) → notificaciones → botón primario de la vista → usuario (avatar, nombre y chevron).
  - **Contenido `.content`:** padding `4px 32px 32px` y gap de 24 px.
- **LAY-3. Móvil (720 px o menos), según S24:**
  - **Topbar:**
    - A la izquierda, el saludo `Hola, {nombre}` (12 px) y el título (20–22 px).
    - Búsqueda y notificaciones como botones de icono.
    - A la derecha, solo el avatar de 40 px.
    - Sin botón de menú ni botón primario.
  - **Barra inferior `.bottomnav`:**
    - Fija a 12 px de los bordes, 68 px de alto, radio de 22 px, `--shadow-md`.
    - Cinco espacios: Inicio, Movimientos, **+** (botón naranja de 54 px que sobresale), Planear y Perfil.
  - **Contenido:** deja 96 px libres abajo para que la barra no lo tape.
  - **Modales:** de ancho completo, pegados abajo, con las esquinas superiores en `--radius-xl`.
- **LAY-4. Área táctil mínima de 44 px en móvil.**
- **LAY-5. Para maquetar, primero las utilidades del sistema:**
  - `.row`: flex horizontal, centrado vertical, gap de 8 px.
  - `.col`: flex vertical, gap de 8 px.
  - `.between`: `justify-content: space-between`.
  - `.grow`: ocupa el espacio libre (`flex: 1; min-width: 0`).
  - `.gap-1`, `.gap-3`, `.gap-4`, `.gap-6`: gap de 4, 12, 16 y 24 px.
  - `.grid` con `.g2`, `.g3` o `.g4`: 2, 3 o 4 columnas iguales. Con `.g-main`: principal (1.65fr) y lateral (1fr).
  - `.span2`: ocupa dos columnas.
  - `.ellipsis`: corta en una línea con `…`.
  - `.divider`: línea de 1 px con 16 px de margen.

---

## 9. Componentes (COM)

Todas estas clases están en `src/assets/tema/tema.css` y solo funcionan dentro de `.tema`. Los ejemplos visuales están en F0.

- **COM-1. Si existe una clase del sistema, se usa.** No se reescribe en CSS propio.

### Botones

- **COM-2. Base `.btn`:**
  - 42 px de alto, padding de 0 × 18 px, radio de 12 px.
  - Texto de 14 px, peso 700, gap de 8 px entre icono y texto.
  - En hover sube 1 px con `--shadow-md`; al presionar baja a escala .98.
- **COM-3. Variantes y cuándo usarlas:**
  - `.btn.primary`: fondo `--brand-strong` y texto blanco, con sombra naranja en hover. Solo para la acción principal: **uno por vista**.
  - `.btn` (secundario): fondo `--surface` con borde `--line`. Acciones normales.
  - `.btn.soft`: fondo `--brand-tint` y texto `--brand-ink`. Acción destacada pero no principal.
  - `.btn.ghost`: transparente, con `--surface-2` en hover. Para cancelar, cerrar y acciones de baja jerarquía.
  - `.btn.danger`: fondo `--expense`. Solo para confirmar algo destructivo.
  - `.btn.danger-soft`: fondo `--expense-tint` y texto `--expense`. Acción destructiva secundaria.
- **COM-4. Tamaños y modificadores:**

  - `.sm`: 34 px de alto, padding de 0 × 12 px, 13 px de texto, radio de 10 px.
  - Mediano (sin clase): 42 px.
  - `.lg`: 50 px de alto, padding de 0 × 24 px, 15 px de texto.
  - `.block`: ancho completo.
  - `.icon`: cuadrado de 42 px (`.icon.sm`, 34 px). Lleva `aria-label`.
  - `.is-loading`: oculta el texto y muestra un spinner.
  - `[disabled]` o `.is-disabled`: opacidad de .45 y sin clics.

  ```vue
  <button type="button" class="btn primary">
    <Icon icon="ion:add-outline" :width="20" :height="20" />
    Nuevo movimiento
  </button>
  <button type="button" class="btn icon" aria-label="Notificaciones">
    <Icon icon="ion:notifications-outline" :width="20" :height="20" />
  </button>
  ```

- **COM-5. FAB `.fab`:**
  - Botón redondo de 60 px, naranja, con sombra de marca; gira 90° en hover.
  - En móvil se oculta: lo reemplaza el "+" de la barra inferior.

### Campos y controles

- **COM-6. Campos:**
  - `.field`: columna con etiqueta, control y ayuda, con gap de 6 px.
  - `.field > label` o `.flabel`: etiqueta de 13 / 18 px, peso 700.
  - `.help`: ayuda bajo el campo, 12 px, `--ink-muted`.
  - `.err`: mensaje de error, 12 px, `--expense`, peso 600, con sacudida.
  - `.input`: caja de 46 px de alto, fondo `--surface-2`, borde inferior `--line-strong`, radio de 12 px.
  - `.input` enfocado: fondo `--surface`, borde `--brand-strong` y **halo naranja** de 4 px (`--brand-tint`), que marca dónde escribes.
  - `.input.is-error`: borde `--expense` y halo `--expense-tint`.
  - `.input.area`: texto largo, mínimo 84 px de alto.
  - `.input.amount`: monto grande, 68 px de alto, 32 px de texto, peso 800. Se colorea con `.expense`, `.income` o `.info`.
  - `.select`: añade la flecha del select.
- **COM-7. Controles:**
  - `.check`, `.radio`: 20 px. Activos (`.is-on`) en `--brand-strong` con micro-rebote.
  - `.toggle`: 44 × 26 px. Activo en `--brand-strong`.
  - `.segmentado`:
    - Píldora `--surface-2` con botones de 34 px (`.lg`: 42 px) y un thumb blanco que se desliza.
    - Con `.typed` y `data-v="0"`, `"1"` o `"2"` se colorea de gasto, ingreso o transferencia.
  - `.tabs`: texto de 14 px y una barra naranja de 3 px que se desliza bajo la pestaña activa.
  - `.otp`: casillas de 52 × 60 px para códigos.
  - `.strength`: cuatro barras de 4 px que se llenan en verde según la fuerza de la contraseña.
  - **Casilla que abre algo en vez de marcar** (como la aceptación legal): se usa `<button role="checkbox" :aria-checked="…">` con un
    `.check` dentro. Prohibido `<input type="checkbox">` con `@click.prevent`, porque el navegador revierte el estado.

### Tarjetas y datos

- **COM-8. Tarjetas y datos:**
  - `.card`: fondo `--surface`, borde `--line`, radio de 18 px, padding de 20 px (16 px en móvil), `--shadow-sm`.
  - `.card.hover`: tarjeta clicable; sube 3 px con `--shadow-md`.
  - `.card.flat`: sin sombra.
  - `.card.pad0`: sin padding y recorta el contenido (para tablas).
  - `.card-h`: encabezado de tarjeta, con el título `.t-h3` a la izquierda, la acción a la derecha y 16 px por debajo.
  - `.kpi`: tarjeta de indicador, con `.blob` (círculo de color al 8 % que crece en hover) y `.go` (flecha que aparece en hover).
  - `.hero`: tarjeta protagonista, con fondo `--ink`, texto `--bg`, radio de 26 px y `.orb` para círculos de luz.
  - `.delta.up` y `.delta.down`: variación en píldora de 12 px, peso 800, en verde o rojo (`↑ 8,4 %`).
  - `.list` con `.fila`: lista de movimientos.
    - Cada fila lleva icono, título `.t` (14 px, 700), subtítulo `.s` (12 px) y monto.
    - Hover en `--surface-2`.
  - `.table`: tabla.
    - Encabezados en overline; celdas de 14 px con padding de 12 × 16 px.
    - Hover de fila; `.is-sel` para la fila seleccionada; `.r` alinea a la derecha; `.daygroup` agrupa por día.
  - `.progress` (`.sm`): barra de 10 px (6 px). El relleno es `<i style="--w: 56%; --c: var(--cat-teal)">` y crece al entrar.
  - `.chart`, `.donut`, `.legend`: gráficos SVG con líneas que se dibujan, barras que crecen, donut animado y leyenda de 12 px.
- **COM-9. Iconos con caja `.ico`:**
  - Tamaños:
    - Normal: 42 px con radio de 12 px.
    - `.sm`: 34 px con radio de 10 px.
    - `.lg`: 52 px con radio de 16 px.
  - En hover de su tarjeta o fila, rota −4° y crece.
  - Variantes:
    - `.ico.income`: fondo `--income-tint` e icono `--income`.
    - `.ico.expense`: fondo `--expense-tint` e icono `--expense`.
    - `.ico.balance`: fondo `--balance-tint` e icono `--balance`.
    - `.ico.info`: fondo `--info-tint` e icono `--info`.
    - `.ico.brand`: fondo `--brand-tint` e icono `--brand-ink`.
    - `.ico.warn`: fondo `--warning-tint` e icono `--warning`.
    - `.ico.cat`: icono blanco sobre el color de la categoría (`style="background: var(--cat-orange)"`).
- **COM-10. Etiquetas:**
  - `.badge`: píldora de 24 px, 12 px de texto, peso 700. Variantes `.income`, `.expense`, `.info`, `.warn`, `.brand` y `.balance`
    ("Ingreso", "Gasto", "Transferencia", "Vence pronto").
  - `.chip`: filtro seleccionable de 34 px. Activo (`.is-on`) en `--brand-tint` con borde naranja.
  - `.count`: contador naranja de 20 px (notificaciones e ítems del menú).
  - `.kbd`: tecla (`Ctrl`, `K`).
  - `.avatar` (`.lg`): círculo de 38 px (88 px) con las iniciales en `--brand-ink` sobre `--brand-tint`.
  - `.punto` (`.live`): puntito de 8 px. Con `.live` late en naranja ("En vivo").

### Capas

- **COM-11. Modales, drawers y menús:**
  - `.overlay`:
    - Fondo del modal, en `--overlay` con desenfoque de 3 px.
    - `.right` y `.left` para drawers; `.top` para la búsqueda.
  - `.modal`:
    - Ancho de 520 px (`.wide`: 720 px; `.sm`: 420 px), radio de 26 px, `--shadow-lg`.
    - En móvil, hoja desde abajo.
  - `.modal-h`, `.modal-b`, `.modal-f`:
    - Cabecera, cuerpo y pie, con padding de 24 px.
    - El pie lleva borde superior y los botones a la derecha.
    - Los hijos del cuerpo entran escalonados.
  - `.x`: botón cerrar de 36 px, que gira 90° en hover. Lleva `aria-label="Cerrar"`.
  - `.drawer`: panel de 440 px desde la derecha (300 px desde la izquierda).
  - `.popover` con `.menu-item`: menú flotante. Ítems de 14 px, peso 600, hover `--surface-2`.
  - `.tooltip`: ayuda emergente con fondo `--ink`, texto `--bg`, 12 px, peso 700. **Se usa en lugar del `title` nativo.**
  - `.toast` (dentro de `.toasts`): aviso temporal de 360 px, abajo a la derecha, con barra de vida de 5 s.
  - `.banner`: aviso dentro de la página, 14 px, peso 600, con el fondo tint de su estado.
- **COM-12. Todo modal en Vue cumple este contrato** (ver `ResumenLegal.vue` y `politicaPrivacidad.vue`):
  - `defineModel` para `visible`.
  - `<Teleport to="body">` con su `<div class="tema" data-theme="light">`.
  - `role="dialog"`, `aria-modal="true"` y `aria-labelledby` apuntando al `h2`.
  - Al abrir, el foco pasa al modal (`tabindex="-1"`).
  - Escape y clic en el overlay lo cierran.
  - El scroll del fondo se bloquea con `useBloqueoScroll(visible)` (`src/composables/useBloqueoScroll.js`), que lleva la cuenta de modales
    abiertos.
  - Si el cuerpo hace scroll: el modal es una columna flex y el cuerpo lleva `min-height: 0; overflow: auto`.

### Estados

- **COM-13. Estados y otras piezas:**
  - `.skel`: bloque de carga con brillo (S18).
  - `.empty` con `.art`: estado vacío, con una ilustración en un círculo que respira, un texto y una acción (S19).
  - `.steps` (`i.done`, `i.on`): pasos de un flujo, como el registro.
  - `.plan` (`.is-on`): tarjeta de plan seleccionable.
  - `.auth`, `.auth-form`, `.auth-art`: layout de acceso a dos columnas.
  - `.or`: separador "o" con líneas a los lados.
  - `.success-check`: check de éxito que se dibuja.

---

## 10. Accesibilidad (ACC)

- **ACC-1. Contraste:**
  - Texto normal: al menos 4.5:1, también en las etiquetas grises de 11 px.
  - Texto de 24 px o más: al menos 3:1.
  - Los tokens cumplen si se usan para lo que dice su uso.
- **ACC-2. Elementos reales:**
  - `<button>` para acciones; `<a href>` o `router-link` para navegar; `<input>` con su `<label>`.
  - Prohibido `@click` en un `div` o un `span`.
- **ACC-3. Foco visible siempre:** anillo de 2 px en `--brand-strong` con `:focus-visible`. Prohibido `outline: 0` sin reemplazo.
- **ACC-4. ARIA:**
  - `aria-label` en botones que solo tienen icono.
  - `aria-current="page"` en la navegación activa.
  - `aria-expanded` y `aria-haspopup` en menús.
  - `role="progressbar"` con `aria-valuenow` en barras de avance.
- **ACC-5. Área táctil mínima de 44 px en móvil.**
- **ACC-6. Teclado:** Escape cierra modales y menús; `Ctrl/Cmd + K` abre la búsqueda.
- **ACC-7. Respetar `prefers-reduced-motion`** (ver MOV-4).

---

## 11. Textos y tono (TXT)

- **TXT-1. Español y de tú,** cercano, claro y sin culpa (por ejemplo, "Préstamos con familia y amigos, sin juicios").
- **TXT-2. Concreto y útil:** "Puedes gastar **$ 79.800** al día · quedan 23 días", en lugar de "Presupuesto disponible diario".
- **TXT-3. Los botones dicen la acción:** "Nuevo movimiento", "Guardar", "Ver todos", "Aceptar todo". Prohibido "Haz clic aquí".
- **TXT-4. Los errores dicen qué hacer:** "Lee y acepta los Términos y la Política de privacidad para continuar"; "Selecciona tu género".
- **TXT-5. Los estados vacíos explican qué pasa** y ofrecen el siguiente paso.
- **TXT-6. Lo que aún no existe muestra "Próximamente"** con un texto amable (`HEADER_COPY` en `dashBoardConstants.js`).
- **TXT-7. Todo texto nuevo se revisa contra el tono de la plataforma** (títulos, vacíos, placeholders, validaciones) y va en un archivo de
  constantes, nunca escrito en el componente.

---

## 12. Código (COD)

- **COD-1. 100 % JavaScript.** Sin TypeScript.
- **COD-2. Fechas con Luxon.** Prohibido `new Date()` y `Date.now()`. Se convierte a `Date` solo en el punto de salida (por ejemplo, el
  `DatePicker` de PrimeVue).
- **COD-3. Iconos según las reglas ICO.**
- **COD-4. Validación:**
  - Los `.vue` no importan `zod`; las reglas viven en `logic/validaciones.js`.
  - Nada de código muerto ni de utilidades "preparatorias" sin uso.
- **COD-5. Constantes y textos** (catálogos, textos largos, tiempos, menús) en `Const.js` o `*Constants.js`.
- **COD-6. Orden de `<script setup>`:**
  1. imports;
  2. `defineProps`, `defineModel` y `defineEmits`;
  3. estado, refs y stores;
  4. `computed` y `watch`;
  5. funciones;
  6. ciclo de vida.
- **COD-7. Scroll spy** (ver `terminosCondiciones.vue`):
  - Seleccionar el ítem clicado de inmediato.
  - Bloquear el recálculo durante el scroll suave.
  - Liberar el bloqueo con `wheel` o `touchmove`.
  - Limpiar los temporizadores en `onBeforeUnmount`.
- **COD-8. Formato:** pasar Prettier (`.prettierrc`, ancho de 140) antes de subir. Lo que deja el formateador es lo correcto.
- **COD-9. Calidad (SonarQube):**
  - Complejidad cognitiva menor a 15.
  - Sin ternarios anidados.
  - Sin duplicación.
  - Sin promesas sin manejar.
- **COD-10. CSS propio en `<style scoped>`,** usando solo variables del sistema.
- **COD-11. Las clases propias llevan prefijo del componente** (`resumen-punto`, `barra-titulo`, `legal-nav`) para no chocar con las
  globales (ver ERR-1).
- **COD-12. Estilos en línea solo para valores dinámicos:** por ejemplo ``:style="{'--w': `${progreso}%`}"`` o el `--i` de la entrada
  escalonada.
- **COD-13. En código nuevo con `.tema` no se mezclan utilidades de Tailwind** que peleen con las clases del sistema.

---

## 13. Del lienzo al código (LIE)

- **LIE-1. Traducir las clases del lienzo.** El lienzo usa el prefijo `mm-`; en el código se quitó, y algunos nombres cambiaron para no
  chocar con Tailwind y PrimeVue:
  - `.mm-app` (raíz) → `.tema` con `data-theme`.
  - `.mm-btn` → `.btn`.
  - `.mm-card`, `.mm-kpi`, `.mm-hero` → `.card`, `.kpi`, `.hero`.
  - `.mm-row` → `.fila`.
  - `.mm-seg` → `.segmentado`.
  - `.mm-top` → `.barra-superior`.
  - `.mm-crumb` → `.crumb`.
  - `.mm-dot` → `.punto`.
  - `.mm-ico`, `.mm-avatar`, `.mm-delta` → `.ico`, `.avatar`, `.delta`.
  - `.mm-progress`, `.mm-list` → `.progress`, `.list`.
  - `.mm-bottomnav`, `.mm-bn-add` → `.bottomnav`, `.bn-add`.
  - `.mm-rise`, `.mm-float` → `.rise`, `.float`.
  - `<dc-import name="Icon" i="wallet">` → `<Icon icon="ion:wallet-outline" :width :height />`.
- **LIE-2. Pasos para llevar una pantalla del lienzo a Vue:**
  1. Abre la pantalla en el lienzo (por ejemplo, `S24_TableroMovilWeb`) y anota sus piezas.
  2. Traduce las clases según LIE-1. Los iconos `i="nombre"` pasan a `ion:nombre-outline`.
  3. Mueve los textos y las listas a un archivo de constantes.
  4. Convierte los enlaces entre pantallas (`href="S43_Gastos.dc.html"`) en rutas de `vue-router`. Si la vista aún no existe, muestra
     "Próximamente".
  5. Revisa la pantalla a 390 px y a 1280 px.
- **LIE-3. El código `Sxx` es el orden de construcción.** Fases:
  - F0: Fundamentos.
  - F1: Acceso y legal (S01–S12).
  - F2: Onboarding (S13–S16).
  - F3: Shell y tablero (S17–S24B).
  - F4: Movimientos (S25–S33).
  - F5: Reportes (S34–S42).
  - F6: Gastos (S43–S47).
  - F7: Ingresos (S48–S54).
  - F8: Cuentas (S55–S58).
  - F9: Categorías (S59–S62).
  - F10: Presupuesto (S63–S67).
  - F11: Deudas (S68–S75).
  - F12: Metas (S76–S80).
  - F13: Ahorro en grupo (S81–S83).
  - F14 a F17: Aprende (S84–S108).
  - F18: Mentores (S109–S115).
  - F19: Asistente IA (S116–S121).
  - F20: Cuenta y sistema (S122–S127).
  - F21: Planes y pagos (S128–S136).

---

## 14. Cómo hacer cambios (CAM)

- **CAM-1. Cambiar un color, tamaño, radio, sombra o duración que ya existe:**
  1. Cambia el token en el lienzo (`tokens.json`) y actualiza su uso si cambia el propósito.
  2. Regenera o actualiza `src/assets/tema/MonyMontyStyle.css` desde los tokens.
  3. No toques los componentes: leen la variable, así que el cambio llega solo a toda la app.
  4. Si es un color, revisa el contraste en tema claro y oscuro.
  5. Actualiza la regla correspondiente de este documento.
- **CAM-2. Agregar un token nuevo:**
  1. Agrégalo al lienzo con su uso, y con valor claro y oscuro si es un color.
  2. Agrégalo a `MonyMontyStyle.css` con su nombre largo.
  3. Dale un nombre corto en `tema.css`, tanto en `.tema` como en `.tema[data-theme="dark"]`.
  4. Documéntalo en este archivo.
- **CAM-3. Agregar o cambiar un componente:**
  1. Diséñalo primero en el lienzo.
  2. Si se repite en varias pantallas, créalo como clase en `tema.css`, junto a los componentes de su tipo, usando solo variables.
  3. Si es de una sola pantalla, va en el `<style scoped>` del componente, con clases prefijadas.
  4. Agrega su versión móvil en el `@media (max-width: 720px)` si la necesita.
  5. Documéntalo en la sección 9.
- **CAM-4. Cambiar la tipografía:**
  - Otra familia: cambia `--font-family-sans` en los tokens y el `<link>` de Google Fonts en `index.html` (pesos 400–800).
  - Otro tamaño: cambia el token `--typography-*` y revisa TIP-5.
- **CAM-5. Tema oscuro:**
  - Ya está definido completo; se activa con `data-theme="dark"` en el `.tema`.
  - Hoy todas las vistas usan `light`.
  - El selector Claro / Oscuro / Sistema está diseñado en el Topbar del lienzo, pero aún no está implementado.
- **CAM-6. Un cambio de diseño no está terminado hasta cumplir todo esto:**
  - Usa clases y variables del sistema, sin valores sueltos.
  - Se ve bien a 390 px, 768 px y 1280 px.
  - Funciona con teclado y tiene foco visible.
  - Tiene buen contraste en tema claro, y en oscuro si aplica.
  - Sus textos están en constantes y en el tono de la marca.
  - Prettier y `npx vite build` pasan sin errores.
  - Este documento está actualizado si cambió una regla, un token o un componente.

---

## 15. Errores que no se deben repetir (ERR)

Son problemas que ya ocurrieron. Cada regla dice qué pasó y qué hacer.

- **ERR-1. No uses nombres de clase globales para clases propias.**
  - Qué pasó: el texto salía de una palabra por línea porque una clase propia se llamaba `.punto`, que en `tema.css` mide 8 × 8 px.
  - Qué hacer: prefijar las clases del componente (COD-11).
- **ERR-2. Dentro de `.tema`, Tailwind pierde.**
  - Qué pasó: las reglas de `tema.css` no están en una capa (`@layer`), así que le ganan a las utilidades de Tailwind.
  - Qué hacer: usar clases del sistema o CSS scoped.
- **ERR-3. Un cuerpo con scroll dentro de una columna flex lleva `min-height: 0; overflow: auto`.**
  - Qué pasó: sin eso, hacía scroll el modal entero.
- **ERR-4. Las líneas separadoras dentro de un contenedor con scroll llevan `flex: none`.**
  - Qué pasó: se encogían hasta medir 0 px.
- **ERR-5. El bloqueo del scroll de fondo siempre con `useBloqueoScroll`.**
  - Qué pasó: al cambiar de un modal a otro, la página volvía a hacer scroll porque cada modal restauraba `body.style.overflow` por su
    cuenta.
- **ERR-6. Los títulos dentro de barras flex llevan `min-width: 0` y `…`.**
  - Qué pasó: en móvil, el título del topbar empujaba los botones fuera de la pantalla.
- **ERR-7. En móvil, `tema.css` oculta `.barra-superior > .btn:not(.icon)`.**
  - Qué hacer: si un botón de texto debe quedarse en móvil, conviértelo en botón de icono, como la búsqueda.
- **ERR-8. Lo teletransportado sin `.tema` sale sin estilos** (ver ARQ-5).
- **ERR-9. No uses el `title` nativo como tooltip.**
  - Qué pasó: salía sin estilo y repetido.
  - Qué hacer: usar `.tooltip`.
- **ERR-10. Un índice lateral con scroll debe mantener visible el ítem activo.**
  - Qué hacer: desplazar el índice para centrarlo (ver `terminosCondiciones.vue`).
