<script setup>
import {computed} from "vue";

import {useLoadingStore} from "../../../stores/contexto/loadingStore";
import {useDashboardFilters} from "../../../stores/contexto/filterStore";
import {dataDashBoardStore} from "../../../stores/contexto/dataDashBoardStore";

import {
  ANCHO_FLUJO,
  ALTO_FLUJO,
  GUIAS_FLUJO,
  monedaFlujo,
  etiquetaEje,
  techoDe,
  yDe,
  trazoSuave,
  areaDe,
  porcentajeAlto,
} from "../logic/flujoTablero.js";
import {FLUJO_COPY} from "../logic/dashBoardConstants.js";

// Stores
const loadingStore = useLoadingStore();
const filterStore = useDashboardFilters();
const storeData = dataDashBoardStore();

const serie = computed(() => storeData.dataDashBoard.flujoMensual ?? []);
const techo = computed(() => techoDe(serie.value));
const hayDatos = computed(() => serie.value.some((m) => m.ingresos > 0 || m.gastos > 0));

const subtitulo = computed(() => FLUJO_COPY.subtitulo(filterStore.cuentas.length > 0 || filterStore.categorias.length > 0));

// Líneas guía con su etiqueta del eje Y, de arriba hacia abajo
const guias = computed(() =>
  GUIAS_FLUJO.map((fraccion) => {
    const y = yDe(techo.value * fraccion, techo.value);
    return {y, top: porcentajeAlto(y), texto: etiquetaEje(techo.value * fraccion)};
  })
);

// Ingresos y gastos: trazo, área y punto del último mes
const lineas = computed(() =>
  [
    {clave: "ingresos", color: "var(--income)", nombre: FLUJO_COPY.INGRESOS},
    {clave: "gastos", color: "var(--expense)", nombre: FLUJO_COPY.GASTOS},
  ].map((linea) => {
    const valores = serie.value.map((m) => m[linea.clave]);
    const trazo = trazoSuave(valores, techo.value);
    return {...linea, trazo, area: areaDe(trazo), puntoTop: porcentajeAlto(yDe(valores.at(-1) ?? 0, techo.value))};
  })
);

const descripcion = computed(() => {
  const ultimo = serie.value.at(-1);
  if (!ultimo) return FLUJO_COPY.TITULO;
  return FLUJO_COPY.aria(ultimo.nombre, monedaFlujo(ultimo.ingresos), monedaFlujo(ultimo.gastos));
});

// Cambia cuando llegan datos nuevos: vuelve a animar el dibujo de las líneas
const claveDibujo = computed(() => serie.value.map((m) => `${m.ingresos}-${m.gastos}`).join("|"));
</script>

<template>
  <div class="tema flujo" data-theme="light">
    <section class="card rise flujo-card">
      <div class="card-h">
        <div>
          <h3 class="t-h3">{{ FLUJO_COPY.TITULO }}</h3>
          <div class="t-xs muted">{{ subtitulo }}</div>
        </div>
        <div class="legend">
          <span v-for="linea in lineas" :key="linea.clave">
            <i class="punto" :style="{background: linea.color}"></i>
            {{ linea.nombre }}
          </span>
        </div>
      </div>

      <Skeleton v-if="loadingStore.dashboardFlujo && serie.length === 0" height="230px" border-radius="12px" />

      <div v-else class="flujo-grafica" role="img" :aria-label="descripcion">
        <!-- Eje Y (sin datos, la escala no significa nada y se oculta) -->
        <div class="flujo-eje-y" aria-hidden="true">
          <span v-for="guia in hayDatos ? guias : []" :key="guia.y" class="flujo-eje-texto" :style="{top: guia.top}">{{ guia.texto }}</span>
        </div>

        <!-- Lienzo: el SVG se estira; los puntos van en HTML para no deformarse -->
        <div class="flujo-lienzo">
          <svg :viewBox="`0 0 ${ANCHO_FLUJO} ${ALTO_FLUJO}`" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient v-for="linea in lineas" :id="`flujo-degradado-${linea.clave}`" :key="linea.clave" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" :style="{stopColor: linea.color, stopOpacity: 0.22}"></stop>
                <stop offset="1" :style="{stopColor: linea.color, stopOpacity: 0}"></stop>
              </linearGradient>
            </defs>

            <line
              v-for="guia in guias"
              :key="guia.y"
              class="flujo-guia"
              x1="0"
              :x2="ANCHO_FLUJO"
              :y1="guia.y"
              :y2="guia.y"
              vector-effect="non-scaling-stroke"
            ></line>

            <g :key="claveDibujo" class="flujo-trazos">
              <template v-for="linea in lineas" :key="linea.clave">
                <path class="flujo-area" :d="linea.area" :fill="`url(#flujo-degradado-${linea.clave})`"></path>
                <path class="flujo-linea" :d="linea.trazo" :stroke="linea.color" vector-effect="non-scaling-stroke"></path>
              </template>
            </g>
          </svg>

          <template v-if="hayDatos">
            <span
              v-for="linea in lineas"
              :key="`${claveDibujo}-${linea.clave}`"
              class="flujo-punto"
              :style="{top: linea.puntoTop, borderColor: linea.color}"
            ></span>
          </template>

          <p v-else class="t-sm muted flujo-vacio">{{ FLUJO_COPY.VACIO }}</p>
        </div>

        <!-- Eje X -->
        <div class="flujo-eje-x" aria-hidden="true">
          <span
            v-for="(mes, indice) in serie"
            :key="mes.etiqueta"
            class="flujo-eje-texto"
            :style="{left: `${(indice / (serie.length - 1)) * 100}%`}"
          >
            {{ mes.etiqueta }}
          </span>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.flujo {
  height: auto;
  /* .tema pinta su propio fondo; aquí debe verse el del tablero */
  background: transparent;
}

.flujo-card {
  min-width: 0;
}

.flujo-grafica {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr);
  grid-template-rows: 230px auto;
  column-gap: 10px;
  padding-right: 8px;
}

.flujo-eje-y,
.flujo-lienzo,
.flujo-eje-x {
  position: relative;
}

.flujo-eje-texto {
  position: absolute;
  font-size: 11px;
  font-weight: 600;
  color: var(--ink-muted);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.flujo-eje-y .flujo-eje-texto {
  right: 0;
  transform: translateY(-50%);
}

.flujo-eje-x {
  grid-column: 2;
  height: 22px;
}

.flujo-eje-x .flujo-eje-texto {
  top: 6px;
  transform: translateX(-50%);
}

.flujo-lienzo svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.flujo-guia {
  stroke: var(--line);
  stroke-dasharray: 3 5;
}

.flujo-linea {
  fill: none;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* Las líneas se dibujan de izquierda a derecha; el área aparece después */
.flujo-trazos {
  animation: flujo-revelar var(--dur-chart) var(--ease-out) 0.25s both;
}

.flujo-area {
  animation: fade var(--dur-chart) var(--ease-out) 0.6s both;
}

.flujo-punto {
  position: absolute;
  left: 100%;
  width: 12px;
  height: 12px;
  border: 3px solid;
  border-radius: 50%;
  background: var(--surface);
  /* Centrado con márgenes: la animación "pop" usa transform */
  margin: -6px 0 0 -6px;
  animation: pop var(--dur-base) var(--ease-spring) 1.1s both;
}

.flujo-vacio {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  margin: 0;
  text-align: center;
}

@keyframes flujo-revelar {
  from {
    clip-path: inset(0 100% 0 0);
  }
  to {
    clip-path: inset(0 -2% 0 0);
  }
}

@media (max-width: 720px) {
  .flujo-grafica {
    grid-template-rows: 180px auto;
    grid-template-columns: 34px minmax(0, 1fr);
    column-gap: 6px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .flujo-trazos,
  .flujo-area,
  .flujo-punto {
    animation: none;
  }
}
</style>
