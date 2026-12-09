# Flujo de Cambios y Traducción del Lienzo (LIE / CAM)

Guía operativa para traducir pantallas del lienzo a Vue y para modificar o crear tokens y componentes del sistema de diseño.

## Del Lienzo al Código (LIE)

- **LIE-1. Mapa de traducción de clases (`mm-*` → `.tema`).** En el código se elimina el prefijo `mm-` del lienzo y se renombran las piezas
  que chocarían con Tailwind o PrimeVue:
  - `.mm-app` (raíz) → `.tema` con `:data-theme="temaActual"` (`ARQ-3`, `ARQ-4`).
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
  - `<dc-import name="Icon" i="wallet">` → `<Icon icon="ion:wallet-outline" :width="20" :height="20" />` (`ICO-1`, `ICO-2`).
- **LIE-2. Pasos para implementar una pantalla del lienzo en Vue.**
  1. Revisar la pantalla origen en el lienzo (ej. `S24_TableroMovilWeb`) y listar sus piezas.
  2. Traducir clases e iconos según `LIE-1`.
  3. Extraer todo el copy y catálogos a un archivo de constantes (`COD-7` en `docs/reglas-codigo.md`).
  4. Convertir enlaces del lienzo (`href="S43_Gastos.dc.html"`) en rutas de `vue-router`; si la vista aún no existe, mostrar
     `"Próximamente"` (`TXT-6` en `docs/sistema-diseno.md`).
  5. Verificar en `390px` (móvil), `768px`–`1024px` (tablet) y `1280px` (escritorio).
- **LIE-3. Orden de construcción por fases.** Seguir la secuencia de fases `F0–F21` (`S01–S136`) definida en `docs/roadmap-pantallas.md`.

## Cómo Hacer Cambios al Sistema de Diseño (CAM)

- **CAM-1. Modificar un token existente.**
  1. Actualizar el valor y su propósito en `project/ds/monymonty/tokens.json`.
  2. Regenerar `src/assets/tema/MonyMontyStyle.css` desde los tokens (nunca editar a mano, `ARQ-1`).
  3. No tocar componentes: al leer variables cortas (`COL-1`, `ARQ-2`), el cambio se propaga automáticamente.
  4. Si es un color, validar contraste (`ACC-1`) en tema claro y oscuro.
  5. Actualizar la documentación solo si cambió un criterio de decisión.
- **CAM-2. Crear un token nuevo.**
  1. Definirlo en `project/ds/monymonty/tokens.json` con su propósito (y par claro/oscuro si es color).
  2. Regenerar `src/assets/tema/MonyMontyStyle.css`.
  3. Exponer su alias corto en `src/assets/tema/tema.css` tanto en `.tema` como en `.tema[data-theme="dark"]`.
  4. Documentar su criterio de uso en `docs/sistema-diseno.md` o `docs/layout-componentes.md` si introduce una nueva regla.
- **CAM-3. Agregar o modificar un componente.**
  1. Diseñarlo primero en el lienzo.
  2. Si es reutilizable entre varias pantallas, definir su clase en `src/assets/tema/tema.css` usando solo variables del sistema (`ARQ-2`).
  3. Si es específico de una vista, declararlo en `<style scoped>` con clases prefijadas (`COD-12`).
  4. Incluir su comportamiento móvil en `@media (max-width: 720px)` si aplica (`LAY-1`, `LAY-3`).
  5. Documentar su contrato de uso en `docs/layout-componentes.md`.
- **CAM-4. Cambiar la tipografía.**
  - **Cambio de familia:** actualizar el token de familia en `tokens.json`, regenerar `MonyMontyStyle.css` y actualizar el `<link>` de
    Google Fonts en `index.html` (pesos 400–800, `ARQ-7`).
  - **Cambio de escala:** actualizar los tokens `--typography-*` y validar la escala móvil (`TIP-4` en `docs/sistema-diseno.md`).
- **CAM-5. Tema oscuro.**
  - Las variables de tema oscuro ya están definidas en `tema.css` bajo `.tema[data-theme="dark"]`.
  - Toda vista nueva y todo `<Teleport>` debe recibir `:data-theme` de forma reactiva (`ARQ-4`, `ARQ-5`) para que, al activar el selector
    Claro / Oscuro / Sistema en el Topbar, el cambio sea inmediato sin refactorizar vistas.
- **CAM-6. Criterio de cierre.** Antes de abrir o dar por terminado un PR de diseño o UI, verificar el checklist rápido de cierre en
  `AGENTS.md` y comprobar que `npx prettier --check` y `npx vite build` pasen sin errores.
