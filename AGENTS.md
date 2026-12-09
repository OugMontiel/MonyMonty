# AGENTS.md — Enrutador de Reglas

Punto de entrada obligatorio antes de escribir, refactorizar o revisar código en MonyMonty. Cada regla vive en un único archivo bajo `docs/`
con código único.

## Reglas inviolables

1. **100 % JavaScript (`COD-1`):** prohibido TypeScript.
2. **Fechas solo con Luxon (`COD-2`):** prohibido `new Date()`, `Date.now()` y `Date.parse()`.
3. **Todo UI nuevo dentro de `.tema` (`ARQ-3`, `ARQ-5`, `ARQ-7`):** `<div class="tema" :data-theme="temaActual">`, incluido todo
   `<Teleport>`. No mezclar `.tema` dentro de componentes heredados.
4. **Prettier como fuente de verdad (`COD-14`):** respetar `.prettierrc` y verificar `npx prettier --check` y `npx vite build` (`CAM-5`).

## Enrutamiento por tarea

| Tipo de tarea                                                               | Archivo a leer                                                                                   | Cuándo aplicarlo                                                       |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| Lógica JS, `<script setup>`, Zod, HTTP, stores, refactor                    | `docs/reglas-codigo.md` (`COD-*`)                                                                | En cualquier cambio de `.js` o `.vue`.                                 |
| Colores, tipografía, montos, iconos, movimiento, accesibilidad, copy        | `docs/reglas-diseno.md` (`ARQ-*`, `PRI-*`, `COL-*`, `TIP-*`, `MOV-*`, `ICO-*`, `ACC-*`, `TXT-*`) | Al crear o modificar UI, estilos, textos o iconos.                     |
| Breakpoints, shell, `z-index`, safe areas, contratos de componentes/modales | `docs/reglas-layout-componentes.md` (`LAY-*`, `COM-*`)                                           | Al maquetar vistas responsivas, capas flotantes o modales.             |
| Traducir pantallas del lienzo o crear/modificar tokens y componentes        | `docs/reglas-cambios.md` (`LIE-*`, `CAM-*`)                                                      | Al pasar diseños del lienzo a Vue o extender `tokens.json`/`tema.css`. |
| Ramas, PRs, hotfixes o limpieza de ramas                                    | `docs/workflow-git.md`                                                                           | Al iniciar o cerrar cualquier rama de trabajo.                         |

> **Fuente única de valores exactos (hex, px, radios, sombras, duraciones):** `project/ds/monymonty/tokens.json` y
> `src/assets/tema/tema.css`.
