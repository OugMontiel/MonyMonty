# Reglas de Código (COD)

Estándares globales de ingeniería para todo archivo `.js` y `.vue`. Para iconografía y tono de marca, consultar `docs/reglas-diseno.md`
(`ICO-*`, `TXT-*`).

## Lenguaje, tiempo y datos

- **COD-1. 100 % JavaScript.** Prohibido TypeScript (`.ts`, `lang="ts"`, `interface`, `type`, anotaciones, genéricos, `as`). Permitido
  `defineProps` y `defineModel` nativos de Vue en JS (`type`, `required`, `default`).
- **COD-2. Fechas y tiempo exclusivo con Luxon.** Prohibido `new Date()`, `Date.now()`, `Date.parse()` y concatenación manual de fechas.
  Usar `DateTime`, `Duration` o `Interval` de `luxon` y convertir solo en el punto de salida (`.toJSDate()`, `.toISO()`).
- **COD-3. Validación con Zod fuera de `.vue`.** Prohibido importar `zod` o definir esquemas inline en vistas o componentes. Toda regla de
  validación se exporta desde `logic/validaciones.js`.
- **COD-4. Cero código muerto.** Prohibido dejar archivos huérfanos, utilidades, esquemas, exports, imports, variables o parámetros sin
  consumidor activo en la rama actual.
- **COD-5. Precisión numérica en montos.** No operar ni acumular dinero con aritmética flotante sin control de precisión. Trabajar en la
  unidad mínima (enteros/centavos) o redondear explícitamente al cierre del cálculo; nunca formatear a texto antes de operar.

## Organización y estructura

- **COD-6. Convención de nombres de archivos.** Vistas y componentes en `PascalCase.vue`; composables en `useNombre.js`; lógica/servicios en
  `camelCase.js`; constantes en `Const.js` o `*Constants.js`; stores en `*Store.js`.
- **COD-7. Externalización de constantes y copy.** `<script setup>` solo contiene estado reactivo, ciclo de vida y manejadores de UI.
  Catálogos estáticos, textos extensos, tiempos de configuración y metadatos compartidos viven en archivos de constantes.
- **COD-8. Llamadas HTTP solo en la capa de servicios/lógica.** Prohibido invocar `axios` o `fetch` directamente desde componentes `.vue`.
- **COD-9. Orden estricto de `<script setup>`.** De arriba hacia abajo, sin mezclar bloques:
  1. `import` (librerías, componentes, lógica y constantes).
  2. Contrato (`defineProps`, `defineModel`, `defineEmits`, `defineExpose`).
  3. Estado reactivo (`ref`, `reactive`) y stores/composables.
  4. Propiedades computadas y observadores (`computed`, `watch`).
  5. Funciones y manejadores de eventos.
  6. Ciclo de vida (`onMounted`, `onBeforeUnmount`, etc.).
- **COD-10. Limpieza obligatoria en `onBeforeUnmount`.** Todo listener, temporizador (`setTimeout`, `setInterval`) u observador
  (`ResizeObserver`, `IntersectionObserver`) debe liberarse al desmontar el componente.

## Estilos en componentes

- **COD-11. CSS propio en `<style scoped>` y prefijado.** Usar solo variables del sistema (`ARQ-2` en `docs/reglas-diseno.md`) y prefijar
  las clases locales con el nombre del componente para evitar colisiones con clases globales de `tema.css`.
- **COD-12. Estilos inline solo para valores dinámicos.** Permitidos únicamente para valores calculados en ejecución (variables CSS
  dinámicas como `--w` o `--i`).
- **COD-13. Sin Tailwind en código nuevo con `.tema`.** No mezclar utilidades de Tailwind que compitan con las clases del sistema (`ARQ-7`
  en `docs/reglas-diseno.md`).

## Formato, calidad y seguridad

- **COD-14. Prettier como única fuente de verdad.** Ejecutar Prettier (`.prettierrc`) antes de subir cambios; el formateador define el
  estilo final y mantiene diffs atómicos.
- **COD-15. Calidad y seguridad (SonarQube).**
  - **Complejidad cognitiva:** menor a 15 por función; usar retornos tempranos y extraer subfunciones.
  - **Sin duplicación:** extraer lógica repetida a utilidades o composables reutilizables.
  - **Código limpio:** sin `console.log`, código comentado ni `var`; usar siempre `const`/`let` e igualdad estricta (`===` / `!==`).
  - **Expresiones legibles:** prohibido anidar ternarios (`a ? b : c ? d : e`) y funciones con más de 4 parámetros (agrupar en objeto).
  - **Errores y promesas:** sin `catch` vacíos, sin promesas sin manejar (`await` o `.catch()`) y sin `return await` redundante fuera de
    `try/catch`.
  - **Seguridad (Hotspots):** prohibido `eval()`, `innerHTML`, `v-html` con datos dinámicos, secretos/tokens hardcodeados y regex
    vulnerables a ReDoS.
- **COD-16. Acceso defensivo a propiedades y colecciones.** Prohibido acceder directamente a propiedades, índices o `.length` sobre datos de
  stores, props, parámetros o respuestas HTTP que puedan ser `null` o `undefined`. Usar siempre encadenamiento opcional (`?.`) con respaldo
  explícito (`??`),
- **COD-17. Stores sin lógica de negocio ni helpers externos.** Los archivos `*Store.js` solo definen estado inicial (`defaultState`),
  `getters` y `actions` de orquestación. Toda transformación de datos, cálculo de dominio o desempaquetado de respuestas vive en la capa
  `logic/` del módulo correspondiente y se importa desde el store.
- **COD-18. JSDoc en funciones.** Toda función nueva o modificada (en `logic/`, composables, stores y `<script setup>`) debe llevar un
  bloque JSDoc (`/** ... */`) encima que describa brevemente su propósito y, cuando reciba argumentos o devuelva una estructura no trivial,
  documente `@param` y `@returns` en JavaScript estándar (`COD-1`).
