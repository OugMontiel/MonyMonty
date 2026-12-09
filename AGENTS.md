# AGENTS.md — Guía y Enrutador de Reglas

Este archivo es el punto de entrada obligatorio antes de generar, refactorizar o revisar código en MonyMonty. Cada regla detallada vive en
un único archivo bajo `docs/` con código único (`COD-*`, `ARQ-*`, `COL-*`, `LAY-*`, etc.).

## Reglas inviolables (lectura inmediata)

1. **100 % JavaScript (`COD-1`):** prohibido TypeScript (`.ts`, `lang="ts"`, interfaces, anotaciones, genéricos, `as`).
2. **Fechas solo con Luxon (`COD-2`):** prohibido `new Date()`, `Date.now()`, `Date.parse()` y concatenaciones manuales de fecha.
3. **Todo UI nuevo dentro de `.tema` (`ARQ-3`, `ARQ-5`):** ningún componente nuevo va fuera de
   `<div class="tema" :data-theme="temaActual">`, incluido todo `<Teleport>`. Nunca mezclar `.tema` dentro de componentes heredados
   (`ARQ-8`).
4. **Prettier como única fuente de verdad (`COD-15`):** respetar `.prettierrc` sin excepciones.

## Tabla de enrutamiento (qué leer antes de escribir código)

| Tipo de tarea                                                              | Archivo a consultar                                                                               | Cuándo aplicarlo                                                                   |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Lógica JS, Vue `<script setup>`, validación Zod, HTTP, stores, refactor    | `docs/reglas-codigo.md` (`COD-*`)                                                                 | En cualquier cambio de `.js` o `.vue`.                                             |
| Colores, tipografía, montos, iconos, animaciones, accesibilidad, copy      | `docs/sistema-diseno.md` (`ARQ-*`, `PRI-*`, `COL-*`, `TIP-*`, `MOV-*`, `ICO-*`, `ACC-*`, `TXT-*`) | Al crear o modificar UI, textos, iconos o estilos visuales.                        |
| Breakpoints, shell, sidebar, topbar, bottomnav, `z-index`, modales/drawers | `docs/layout-componentes.md` (`LAY-*`, `COM-*`)                                                   | Al maquetar vistas responsivas, capas flotantes o componentes del sistema.         |
| Traducir una pantalla del lienzo o crear/cambiar tokens y componentes      | `docs/flujo-cambios.md` (`LIE-*`, `CAM-*`)                                                        | Al pasar diseños de `tokens.json`/lienzo a Vue o extender `tema.css`.              |
| Consultar orden de construcción de pantallas (`F0–F21`)                    | `docs/roadmap-pantallas.md`                                                                       | Al planear o priorizar qué pantalla `S01–S136` implementar.                        |
| Depurar bugs de scroll, flex, cascada CSS o botones en móvil               | `docs/errores-conocidos.md` (`ERR-*`)                                                             | Antes de tocar modales con scroll, divisores flex, scroll spy o `.barra-superior`. |
| Crear ramas, PRs, hotfixes o limpiar ramas                                 | `docs/workflow-git.md`                                                                            | Al iniciar o cerrar cualquier rama de trabajo.                                     |

> **Fuente única de valores exactos (hex, px, radios, sombras, duraciones):** `project/ds/monymonty/tokens.json` y
> `src/assets/tema/tema.css`.

## Checklist rápido de cierre antes de PR

- [ ] **Código:** 100 % JS (`COD-1`), fechas con Luxon (`COD-2`), sin Zod en `.vue` (`COD-3`), cero código muerto (`COD-4`),
      `<script setup>` en orden (`COD-9`), listeners/timers limpiados en `onBeforeUnmount` (`COD-10`), complejidad cognitiva < 15 y sin
      `console.log` (`COD-16`).
- [ ] **Diseño y UX:** solo variables/clases de `.tema` sin valores sueltos (`ARQ-2`), iconos `<Icon icon="ion:*-outline" :width :height />`
      (`ICO-1`, `ICO-2`), copy en constantes y en tono de _tú_ (`COD-7`, `TXT-1`, `TXT-7`), montos con formato colombiano y `$ 0` neutro
      (`TIP-8`).
- [ ] **Responsive y accesibilidad:** validado en `390px`, `1024px` y `1280px` (`LAY-1`), `safe-area-inset-bottom` en móvil (`LAY-6`), foco
      visible y contrato completo de modal si aplica (`ACC-3`, `COM-12`), contraste claro/oscuro (`ACC-1`).
- [ ] **Verificación técnica:** `npx prettier --check` y `npx vite build` pasan sin errores (`COD-15`, `CAM-6`).
