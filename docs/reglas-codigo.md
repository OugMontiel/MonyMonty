# Reglas de Código (COD)

Reglas de ingeniería obligatorias para todo archivo `.js` y `.vue` del repositorio. Para iconografía consulta `ICO-*` y para tono/copy
consulta `TXT-*` en `docs/sistema-diseno.md`.

## Lenguaje, tiempo y datos

- **COD-1. 100 % JavaScript.** Prohibido TypeScript: sin `<script setup lang="ts">`, archivos `.ts`, `interface`, `type`, anotaciones
  (`: string`), genéricos (`defineProps<...>()`), ni `as`. Permitido `defineProps` y `defineModel` nativos de Vue en JS (`type`, `required`,
  `default`).
- **COD-2. Fechas y tiempo exclusivo con Luxon.** Prohibido `new Date()`, `Date.now()`, `Date.parse()` y concatenación manual de fechas
  (`${fecha}T00:00:00`). Usar `DateTime`, `Duration` o `Interval` de `luxon` y convertir solo en el punto de salida (`.toJSDate()`,
  `.toISO()`).
- **COD-3. Validación con Zod fuera de `.vue`.** Prohibido importar `zod` o definir esquemas inline en `views/` o `components/`. Toda regla
  de validación debe exportarse desde `logic/validaciones.js`.
- **COD-4. Cero código muerto.** Prohibido dejar archivos huérfanos, utilidades, esquemas, exports, imports, variables o parámetros sin
  consumidor activo en la rama actual.
- **COD-5. Precisión numérica en montos.** No acumular ni comparar montos con aritmética flotante directa sin control de precisión. Operar
  en la unidad mínima (centavos/enteros) o redondear explícitamente al cierre del cálculo; nunca formatear a texto antes de operar.

## Organización de archivos y arquitectura

- **COD-6. Convención de nombres de archivos.**
  - Vistas y componentes Vue: `PascalCase.vue` (ej. `LoginView.vue`, `CreateMovimientoModal.vue`).
  - Composables: `useNombre.js` en `camelCase` (ej. `useBloqueoScroll.js`, `useScrollSpy.js`).
  - Lógica y servicios: `camelCase.js` en `logic/` o `services/`.
  - Constantes y copy: `Const.js` o `*Constants.js`.
  - Stores Pinia: `*Store.js` en `src/stores/`.
- **COD-7. Externalización de constantes y copy.** `<script setup>` solo contiene estado reactivo, ciclo de vida y manejadores de UI.
  Catálogos estáticos, textos extensos, tiempos de configuración (toasts, debounce) y metadatos compartidos viven en `Const.js` o
  `*Constants.js`.
- **COD-8. Llamadas HTTP solo en la capa de servicios/lógica.** Prohibido invocar `axios` o `fetch` directamente dentro de componentes
  `.vue`. Las peticiones viven en `logic/` o `services/` y devuelven resultados tipificados/consistentes.
- **COD-9. Orden estricto de `<script setup>`.** De arriba hacia abajo, sin mezclar secciones:
  1. `import` (librerías, componentes, lógica y constantes).
  2. Contrato del componente (`defineProps`, `defineModel`, `defineEmits`, `defineExpose`).
  3. Estado reactivo (`ref`, `reactive`) y stores/composables.
  4. Propiedades computadas y observadores (`computed`, `watch`).
  5. Funciones y manejadores de eventos.
  6. Ciclo de vida (`onMounted`, `onBeforeUnmount`, etc.).
- **COD-10. Limpieza obligatoria en `onBeforeUnmount`.** Todo listener (`window`, `document`, elementos DOM), temporizador (`setTimeout`,
  `setInterval`) u observador (`ResizeObserver`, `IntersectionObserver`) registrado por un componente debe liberarse en `onBeforeUnmount`.
- **COD-11. Scroll Spy en composable dedicado.** Cuando se combine navegación por anclas (`scrollTo({ behavior: 'smooth' })`) con detección
  de sección activa, encapsular la lógica en `useScrollSpy.js`: selección inmediata al clic, bloqueo durante la transición, liberación en
  `wheel`/`touchmove` y limpieza en `onBeforeUnmount` (`COD-10`). No reimplementar el algoritmo en cada vista.

## Estilos en componentes

- **COD-12. CSS propio en `<style scoped>` y prefijado.** Usar únicamente variables del sistema (`ARQ-2` en `docs/sistema-diseno.md`).
  Prefijar las clases propias con el nombre del componente (`legal-nav`, `barra-titulo`) para evitar colisiones globales (`ERR-1` en
  `docs/errores-conocidos.md`).
- **COD-13. Estilos inline solo para valores dinámicos.** Permitidos únicamente para propiedades calculadas en ejecución (ej.
  `:style="{'--w': `${progreso}%`}"` o `--i` de entrada escalonada).
- **COD-14. Sin Tailwind dentro de código nuevo con `.tema`.** No mezclar utilidades de Tailwind que compitan con las clases del sistema
  (`ARQ-8` en `docs/sistema-diseno.md` y `ERR-2` en `docs/errores-conocidos.md`).

## Formato, calidad y seguridad

- **COD-15. Prettier como única fuente de verdad.** Ejecutar Prettier (`.prettierrc`) antes de subir cualquier cambio; el resultado del
  formateador define el estilo final y mantiene diffs atómicos.
- **COD-16. Calidad y seguridad (SonarQube).**
  - **Complejidad cognitiva:** menor a 15 por función; usar retornos tempranos y extraer subfunciones.
  - **Sin duplicación:** extraer lógica repetida a utilidades o composables reutilizables.
  - **Código limpio:** sin `console.log`, código comentado ni `var`; usar siempre `const`/`let` e igualdad estricta (`===` / `!==`).
  - **Expresiones legibles:** prohibido anidar ternarios (`a ? b : c ? d : e`) y funciones con más de 4 parámetros (agrupar en objeto).
  - **Errores y promesas:** prohibido dejar `catch` vacíos, promesas sin manejar (`await` o `.catch()`) o `return await` redundante fuera de
    `try/catch`.
  - **Seguridad (Hotspots):** prohibido `eval()`, `innerHTML`, `v-html` con datos dinámicos, secretos/tokens hardcodeados y regex
    vulnerables a ReDoS.
