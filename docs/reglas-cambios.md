# Reglas de Cambios y Traducción del Lienzo (LIE / CAM)

Protocolo obligatorio para pasar pantallas del lienzo a Vue y para modificar o crear tokens y componentes del sistema de diseño.

## Del Lienzo al Código (LIE)

- **LIE-1. Mapa de traducción (`mm-*` → `.tema`).** Al pasar del lienzo a Vue se elimina el prefijo `mm-` y se aplican las equivalencias del
  sistema:
  - `.mm-app` → `.tema` con `:data-theme="temaActual"` (`ARQ-3`, `ARQ-4`).
  - `.mm-btn`, `.mm-card`, `.mm-kpi`, `.mm-hero` → `.btn`, `.card`, `.kpi`, `.hero`.
  - `.mm-row` → `.fila`; `.mm-seg` → `.segmentado`; `.mm-top` → `.barra-superior`; `.mm-dot` → `.punto`.
  - `.mm-crumb`, `.mm-ico`, `.mm-avatar`, `.mm-delta`, `.mm-progress`, `.mm-list` → mismo nombre sin prefijo `mm-`.
  - `.mm-bottomnav`, `.mm-bn-add`, `.mm-rise`, `.mm-float` → mismo nombre sin prefijo `mm-`.
  - `<dc-import name="Icon" i="nombre">` → `<Icon icon="ion:nombre-outline" :width :height />` (`ICO-1`, `ICO-2`).
- **LIE-2. Protocolo para implementar una pantalla del lienzo en Vue.**
  1. Traducir clases e iconos según `LIE-1`.
  2. Extraer todo copy y catálogos a constantes (`COD-7` en `docs/reglas-codigo.md`).
  3. Convertir los enlaces del lienzo en rutas de `vue-router`; si una vista aún no existe, mostrar `"Próximamente"` (`TXT-6` en
     `docs/reglas-diseno.md`).
  4. Verificar la vista en `390px`, `1024px` y `1280px` (`LAY-1` en `docs/reglas-layout-componentes.md`).

## Protocolo de Cambios al Sistema (CAM)

- **CAM-1. Modificar un token existente.** Actualizar `project/ds/monymonty/tokens.json` → regenerar `src/assets/tema/MonyMontyStyle.css`
  (nunca editar a mano, `ARQ-1`) → validar contraste claro/oscuro (`ACC-1`) si es color. No modificar componentes que ya consumen la
  variable corta.
- **CAM-2. Crear un token nuevo.** Definirlo en `tokens.json` (con par claro/oscuro si es color) → regenerar `MonyMontyStyle.css` → exponer
  su alias corto en `tema.css` para `.tema` y `.tema[data-theme="dark"]` → documentar su criterio de uso solo si introduce una nueva regla.
- **CAM-3. Agregar o modificar un componente.** Diseñarlo en el lienzo → si es reutilizable, definirlo en `tema.css` usando solo variables
  (`ARQ-2`) y con soporte `≤ 720px` si aplica; si es local a una vista, usar `<style scoped>` con clases prefijadas (`COD-11`).
- **CAM-4. Cambiar la tipografía.** Cambio de familia: actualizar el token en `tokens.json`, regenerar `MonyMontyStyle.css` y actualizar la
  carga de fuente en `index.html` (pesos 400–800). Cambio de escala: actualizar los tokens `--typography-*` y verificar en móvil
  (`≤ 720px`).
- **CAM-5. Criterio obligatorio de cierre de PR.** Ningún cambio está terminado hasta verificar:
  - `npx prettier --check` y `npx vite build` sin errores (`COD-14`).
  - Validación visual en `390px`, `1024px` y `1280px` (`LAY-1`).
  - Navegación por teclado, foco visible y contraste en claro y oscuro (`ACC-1`, `ACC-3`, `ACC-6`).
