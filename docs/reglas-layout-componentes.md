# Reglas de Layout y Componentes (LAY / COM)

Restricciones estructurales de layout, responsive, capas y contrato de componentes. El catálogo completo de clases, variantes y medidas vive
en `src/assets/tema/tema.css`.

## Layout y Responsive (LAY)

- **LAY-1. Breakpoints consolidados (3 cortes principales).** Usar únicamente estos cortes; cualquier otro requiere justificación explícita
  en el PR:
  - **`> 1200px`:** escritorio completo (sidebar expandida, grids hasta 4 columnas).
  - **`≤ 1200px`:** escritorio compacto (reducción de rellenos y separación en vistas densas).
  - **`≤ 1024px`:** tablet / compacto (sidebar colapsada o drawer, `.g4` a 2 columnas, `.g-main` a 1, búsqueda compacta, autenticación en 1
    columna).
  - **`≤ 720px`:** móvil (sin sidebar, barra inferior fija, topbar compacto, grids a 1 columna y modales como hoja inferior).
- **LAY-2. Estructura de escritorio.** Shell `.app` con sidebar sticky colapsable (`.side`) y `.barra-superior` sticky con orden fijo:
  título (`<h1>`) → búsqueda (`Ctrl K`) → notificaciones → botón primario → usuario.
- **LAY-3. Estructura móvil (`≤ 720px`).**
  - En `.barra-superior`, las acciones visibles van solo como `.btn.icon` con `aria-label` (`ACC-4` en `docs/reglas-diseno.md`), ya que los
    botones con texto directos se ocultan en móvil.
  - `.bottomnav` fija abajo con 5 espacios y acción central `+`.
  - `.content` reserva espacio inferior suficiente para que `.bottomnav` no tape el contenido.
  - Los modales se presentan a ancho completo como hoja inferior (`sheet-in`).
- **LAY-4. Utilidades de maquetación y divisores flex.** Priorizar las utilidades de `tema.css` (`.row`, `.col`, `.between`, `.grow`,
  `.grid`, `.ellipsis`, `.divider`) antes de escribir CSS propio. Todo divisor dentro de un contenedor flex con scroll debe llevar
  `flex: none`.
- **LAY-5. Zonas seguras en móvil (`env(safe-area-inset-bottom)`).** En `≤ 720px`, sumar `env(safe-area-inset-bottom)` en `.bottomnav`, el
  padding inferior de `.content` y el pie de los modales tipo hoja inferior.
- **LAY-6. Escala de `z-index` con tokens.** Prohibido usar valores arbitrarios (`z-index: 9999`). Usar únicamente tokens por capa en
  `tema.css`: `--z-base`, `--z-sticky`, `--z-fab`/`--z-bottomnav`, `--z-overlay`, `--z-popover` y `--z-toast`.

## Componentes y Contratos (COM)

- **COM-1. Reutilizar clases del sistema.** Si una pieza existe en `tema.css`, usarla sin reescribirla en CSS local.
- **COM-2. Un solo botón primario por vista.** `.btn.primary` se reserva para la acción principal única de la vista; el resto usa `.btn`
  (secundario), `.soft`, `.ghost` o `.danger`/`.danger-soft`.
- **COM-3. Botón flotante `.fab`.** Exclusivo de escritorio; en `≤ 720px` se oculta porque lo reemplaza el `+` central de `.bottomnav`.
- **COM-4. Casillas que abren un modal.** Usar `<button type="button" role="checkbox" :aria-checked="...">` con `.check` dentro. Prohibido
  `<input type="checkbox">` con `@click.prevent`.
- **COM-5. Prohibido el atributo `title` nativo.** Usar `.tooltip` en lugar de `title` para ayudas emergentes.
- **COM-6. Comportamiento de `.tooltip` en pantallas táctiles.** En dispositivos sin hover (`@media (hover: none)`), no depender de `:hover`
  ni ocultar información crítica en un `.tooltip`; mostrarla como `.help` visible o abrir un `.popover` al tocar.
- **COM-7. Contrato obligatorio de modales y drawers en Vue.** Todo modal o drawer debe cumplir:
  1. `defineModel` para visibilidad.
  2. `<Teleport to="body">` envuelto en `<div class="tema" :data-theme="temaActual">` (**reactivo**, `ARQ-5`).
  3. ARIA: `role="dialog"`, `aria-modal="true"` y `aria-labelledby` apuntando al `<h2>` del modal (`TIP-3`).
  4. **Gestión de foco:** guardar el elemento disparador al abrir, mover el foco al modal (`tabindex="-1"`), aplicar **focus trap** con
     `Tab` / `Shift + Tab` mientras esté abierto y **devolver el foco** al disparador al cerrar.
  5. Cierre con `Escape` y clic en `.overlay` (salvo modales bloqueantes explícitos).
  6. Bloqueo de scroll del fondo gestionado exclusivamente con `useBloqueoScroll`.
  7. Si el cuerpo hace scroll, el modal es columna flex y el cuerpo lleva `min-height: 0; overflow: auto`.
