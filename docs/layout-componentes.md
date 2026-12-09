# Layout y Componentes (LAY / COM)

Reglas de estructura responsiva, capas y contratos de componentes de `src/assets/tema/tema.css`. Para los valores exactos de dimensiones,
paddings y colores de cada clase, consultar directamente `src/assets/tema/tema.css`.

## Layout y Responsive (LAY)

- **LAY-1. Breakpoints consolidados (3 cortes principales).** Usar únicamente estos cortes; cualquier breakpoint adicional requiere
  justificación explícita en el PR:
  - **`> 1200px` (escritorio completo):** layout expandido, sidebar completa y grids de hasta 4 columnas.
  - **`≤ 1200px` (escritorio compacto):** paneles de autenticación reducen relleno y vistas densas ajustan separación.
  - **`≤ 1024px` (tablet / compacto):** sidebar colapsada o en drawer, `.g4` a 2 columnas, `.g-main` a 1 columna, búsqueda de topbar como
    icono y nombre de usuario oculto; autenticación pasa a 1 columna sin panel lateral.
  - **`≤ 720px` (móvil):** sin sidebar, barra inferior fija (`.bottomnav`), topbar compacto, grids a 1 columna (`.g4` a 2) y modales como
    hoja inferior.
- **LAY-2. Estructura de escritorio.**
  - **Shell `.app`:** grid con sidebar sticky (`.side`, colapsable con `.is-collapsed`) y columna principal.
  - **Barra superior `.barra-superior`:** sticky con orden fijo: título (miga + `<h1>`) → búsqueda (`Ctrl K`) → notificaciones → botón
    primario de la vista → usuario (avatar, nombre y chevron).
  - **Contenido `.content`:** contenedor principal con espaciado de sistema (`--space-*`).
- **LAY-3. Estructura móvil (`≤ 720px`, referencia S24).**
  - **Topbar:** a la izquierda saludo `Hola, {nombre}` + título; búsqueda y notificaciones como `.btn.icon`; a la derecha solo el avatar.
    Sin botón primario ni botón de texto directo (`ERR-6` en `docs/errores-conocidos.md`).
  - **Barra inferior `.bottomnav`:** fija con 5 espacios: Inicio, Movimientos, **+** (acción principal central), Planear y Perfil.
  - **Contenido:** reservar espacio inferior suficiente para que `.bottomnav` no tape el último elemento.
  - **Modales:** ancho completo anclados al borde inferior con esquinas superiores redondeadas (`sheet-in`).
- **LAY-4. Área táctil mínima.** Toda acción interactiva en móvil cumple `ACC-5` (`44 × 44 px`, `docs/sistema-diseno.md`).
- **LAY-5. Utilidades de maquetación.** Priorizar las utilidades de `tema.css` antes de escribir CSS propio: `.row`, `.col`, `.between`,
  `.grow` (`flex: 1; min-width: 0`), `.gap-*`, `.grid` con `.g2`/`.g3`/`.g4`/`.g-main`, `.span2`, `.ellipsis` y `.divider`.
- **LAY-6. Zonas seguras en móvil (`env(safe-area-inset-bottom)`).** En `≤ 720px`, aplicar `env(safe-area-inset-bottom)` en el
  posicionamiento de `.bottomnav`, el padding inferior de `.content` y el pie de los modales tipo hoja inferior
  (`padding-bottom: calc(var(--space-4) + env(safe-area-inset-bottom))`) para no solaparse con la barra de gestos del sistema operativo.
- **LAY-7. Escala de `z-index` con tokens.** Prohibido usar valores arbitrarios (`z-index: 9999`). Usar una escala por capas definida en
  tokens de `tema.css`:
  - `--z-base` (contenido y controles locales).
  - `--z-sticky` (`.barra-superior`, `.side`).
  - `--z-fab` / `--z-bottomnav` (`.fab`, `.bottomnav`).
  - `--z-overlay` (`.overlay` de modales y drawers).
  - `--z-popover` (`.popover`, `.tooltip` sobre contenido o modales).
  - `--z-toast` (`.toasts`, siempre en la capa superior).

## Componentes (COM)

Todas las clases viven en `src/assets/tema/tema.css` y operan exclusivamente dentro de `.tema` (`ARQ-3`).

- **COM-1. Reutilizar clases del sistema.** Si existe una clase en `tema.css`, usarla sin reescribirla en CSS local.

### Botones y acciones

- **COM-2. Base `.btn`.** Botón estándar con estado hover, press y soporte de icono + texto.
- **COM-3. Variantes según jerarquía.**
  - `.btn.primary`: acción principal única por vista (`PRI-3`).
  - `.btn` (secundario): acciones habituales.
  - `.btn.soft`: acción destacada secundaria.
  - `.btn.ghost`: cancelar, cerrar y acciones terciarias.
  - `.btn.danger` / `.btn.danger-soft`: confirmaciones y acciones destructivas.
- **COM-4. Modificadores de botón.** Tamaños `.sm`, base, `.lg`; ancho `.block`; botón cuadrado `.icon` (con `aria-label`, `ICO-6`); estados
  `.is-loading` y `[disabled]` / `.is-disabled`.
- **COM-5. Botón flotante `.fab`.** Exclusivo de escritorio; en móvil (`≤ 720px`) se oculta porque lo reemplaza el `+` central de
  `.bottomnav`.

### Campos y controles

- **COM-6. Campos de formulario.** Agrupar con `.field` (etiqueta `.flabel` o `<label>`, control `.input` / `.input.area` / `.input.amount`
  / `.select`, ayuda `.help` y error `.err`). Los estados de foco y error (`.is-error`) los provee el sistema.
- **COM-7. Controles interactivos.** Usar `.check`, `.radio`, `.toggle`, `.segmentado` (con `.typed` y `data-v="0|1|2"` para
  gasto/ingreso/transferencia), `.tabs`, `.otp` y `.strength`.
  - **Regla para casillas que abren un modal (ej. aceptación legal):** usar `<button type="button" role="checkbox" :aria-checked="...">` con
    `.check` dentro. Prohibido `<input type="checkbox">` con `@click.prevent`.

### Tarjetas, datos e iconos

- **COM-8. Tarjetas y visualización de datos.** Usar `.card` (`.hover`, `.flat`, `.pad0`, `.card-h`), `.kpi` (`.blob`, `.go`), `.hero`
  (`.orb`), `.delta.up`/`.down`, `.list` con `.fila`, `.table` (`.is-sel`, `.r`, `.daygroup`), `.progress` (`.sm`) y
  `.chart`/`.donut`/`.legend`.
- **COM-9. Cajas de icono `.ico`.** Tamaños `.sm`, base y `.lg`. Variantes semánticas: `.income`, `.expense`, `.balance`, `.info`, `.brand`,
  `.warn` y `.cat` (icono blanco sobre color de categoría `--cat-*`). Referenciada por `ICO-5` en `docs/sistema-diseno.md`.
- **COM-10. Etiquetas e indicadores.** Usar `.badge` (variantes semánticas), `.chip` (`.is-on`), `.count`, `.kbd`, `.avatar` (`.lg`) y
  `.punto` (`.live`).

### Capas y contrato de modales

- **COM-11. Superficies flotantes.** Usar `.overlay` (`.right`, `.left`, `.top`), `.modal` (`.sm`, base, `.wide` con `.modal-h`, `.modal-b`,
  `.modal-f` y botón `.x` con `aria-label="Cerrar"`), `.drawer`, `.popover` (`.menu-item`), `.tooltip`, `.toast` (en `.toasts`) y `.banner`.
  Prohibido usar el atributo `title` nativo como tooltip.
- **COM-12. Contrato obligatorio de modales en Vue.** Todo modal o drawer debe cumplir:
  1. `defineModel` para visibilidad (`visible` o `modelValue`).
  2. `<Teleport to="body">` envuelto en `<div class="tema" :data-theme="temaActual">` (**reactivo al tema actual**, `ARQ-5`).
  3. Atributos ARIA: `role="dialog"`, `aria-modal="true"` y `aria-labelledby` apuntando al `<h2>` del modal (`TIP-5`).
  4. **Gestión de foco completa:** al abrir, guardar el elemento disparador (`document.activeElement`) y mover el foco al modal
     (`tabindex="-1"`); mientras esté abierto, aplicar **focus trap** ciclando `Tab` y `Shift + Tab` dentro de los elementos enfocables del
     modal; al cerrar, **devolver el foco** al elemento disparador.
  5. Cierre con tecla `Escape` y clic en `.overlay` (salvo modales bloqueantes explícitos).
  6. Bloqueo de scroll del fondo únicamente con `useBloqueoScroll(visible)` (`ERR-5` en `docs/errores-conocidos.md`).
  7. Si `.modal-b` tiene scroll, el modal es columna flex y `.modal-b` lleva `min-height: 0; overflow: auto` (`ERR-3` en
     `docs/errores-conocidos.md`).
- **COM-13. Estados y flujos.** Usar `.skel` (carga), `.empty` con `.art` (vacíos), `.steps`, `.plan` (`.is-on`),
  `.auth`/`.auth-form`/`.auth-art`, `.or` y `.success-check`.
- **COM-14. Comportamiento de `.tooltip` en pantallas táctiles.** En dispositivos sin hover (`@media (hover: none)` o táctiles), `.tooltip`
  no debe depender únicamente de `:hover` ni ocultar información crítica. Si la aclaración es importante, mostrarla como `.help` visible o
  mediante un botón de ayuda accesible que abra un `.popover` al tocar.
