# AGENTS.md — Enrutador de Reglas

Punto de entrada **obligatorio** antes de escribir, refactorizar o revisar código en MonyMonty. Las reglas viven en `docs/`, cada una con un código único (`COD-1`, `ARQ-3`, …). Este archivo no las repite: indica **cuáles leer y cuándo aplicarlas**.

## Protocolo obligatorio

Todo agente (humano o IA) sigue estos pasos en **cada** tarea nueva, ajuste o creación:

1. **Clasificar la tarea** con la tabla de [Enrutamiento por tarea](#enrutamiento-por-tarea). Una tarea puede tocar varias filas.
2. **Leer completos los archivos de `docs/` que correspondan** antes de editar. No basta con este resumen ni con lo recordado de sesiones anteriores: las reglas cambian y la versión vigente es la de `docs/`.
3. **Aplicar las reglas a todo lo nuevo o modificado.** El código heredado que no se toca no se migra por iniciativa propia (`ARQ-7`).
4. **Citar los códigos aplicados** (`COD-*`, `ARQ-*`, …) en la explicación del cambio o en la descripción del PR.
5. **Verificar antes de cerrar** según `CAM-5`: `npx prettier --check .` y `npx vite build` sin errores.

> Si una regla de `docs/` contradice este archivo, manda `docs/`. Si dos reglas se contradicen entre sí, detenerse y consultar antes de 
> continuar.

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

**Combinaciones habituales:**

- **Componente o vista Vue nueva:** `reglas-codigo.md` + `reglas-diseno.md` + `reglas-layout-componentes.md`.
- **Pantalla desde el lienzo:** las tres anteriores + `reglas-cambios.md`.
- **Solo lógica (store, servicio, validación):** `reglas-codigo.md`.

## Fuente única de valores

Los valores exactos (hex, px, radios, sombras, duraciones) **no se inventan ni se copian a mano**: se toman de `project/ds/monymonty/tokens.json` y `src/assets/tema/tema.css`.
