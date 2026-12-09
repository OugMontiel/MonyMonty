# Errores Conocidos (ERR)

Trampas técnicas no obvias que ya ocurrieron en MonyMonty. Las reglas generales viven en sus documentos respectivos; aquí solo se documentan
los casos que suelen sorprender al depurar.

- **ERR-1. Colisión con nombres de clase globales de `tema.css`.**

  - **Qué pasó:** Un texto se rompió a una palabra por línea porque el componente usó `.punto`, que en `tema.css` define un círculo de 8 × 8
    px.
  - **Qué hacer:** Prefijar siempre las clases locales del componente (`COD-12` en `docs/reglas-codigo.md`).

- **ERR-2. Dentro de `.tema`, Tailwind pierde especificidad.**

  - **Qué pasó:** `tema.css` no declara `@layer`, por lo que sus selectores pisan utilidades de Tailwind aplicadas al mismo elemento.
  - **Qué hacer:** Usar clases del sistema o `<style scoped>` dentro de `.tema` (`COD-14` en `docs/reglas-codigo.md` y `ARQ-8` en
    `docs/sistema-diseno.md`).

- **ERR-3. Un cuerpo con scroll dentro de una columna flex requiere `min-height: 0; overflow: auto`.**

  - **Qué pasó:** Sin `min-height: 0`, el contenedor flex crecía al tamaño del contenido y hacía scroll el modal completo en lugar de solo
    `.modal-b`.
  - **Qué hacer:** En todo modal o panel flex con cuerpo desplazable, aplicar `min-height: 0; overflow: auto` al área de scroll.

- **ERR-4. Divisores dentro de un contenedor flex con scroll requieren `flex: none`.**

  - **Qué pasó:** Las líneas separadoras de 1 px se encogían hasta medir 0 px cuando el contenido superaba el alto del contenedor.
  - **Qué hacer:** Asignar `flex: none` (o `flex-shrink: 0`) a todo divisor dentro de un contenedor flex.

- **ERR-5. Bloqueo de scroll de fondo solo con `useBloqueoScroll`.**

  - **Qué pasó:** Al pasar de un modal a otro (o tener dos capas abiertas), el primer modal restauraba `body.style.overflow` al cerrarse y
    reactivaba el scroll de fondo mientras el segundo seguía abierto.
  - **Qué hacer:** Usar siempre `useBloqueoScroll(visible)` (`src/composables/useBloqueoScroll.js`), que lleva contador de referencias
    (`COM-12` en `docs/layout-componentes.md`).

- **ERR-6. En móvil, `tema.css` oculta `.barra-superior > .btn:not(.icon)`.**

  - **Qué pasó:** Un botón con texto colocado directamente en la barra superior desaparecía por debajo de `720px`.
  - **Qué hacer:** Si una acción debe permanecer visible en móvil dentro de `.barra-superior`, usar `.btn.icon` con `aria-label` (`ICO-6` en
    `docs/sistema-diseno.md`).

- **ERR-7. Un índice lateral con scroll debe centrar el ítem activo.**
  - **Qué pasó:** Al avanzar por secciones largas con scroll spy, el ítem activo del índice lateral quedaba fuera del área visible de su
    propio contenedor.
  - **Qué hacer:** Al cambiar la sección activa en `useScrollSpy.js` (`COD-11` en `docs/reglas-codigo.md`), desplazar el contenedor del
    índice para mantener centrado el ítem activo.
