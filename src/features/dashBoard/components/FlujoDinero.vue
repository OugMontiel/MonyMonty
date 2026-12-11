<script setup>
import {ref, computed, onMounted} from "vue";
import Chart from "primevue/chart";

import {useLoadingStore} from "../../../stores/contexto/loadingStore";
import {useDashboardFilters} from "../../../stores/contexto/filterStore";
import {dataDashBoardStore} from "../../../stores/contexto/dataDashBoardStore";

import {leerTokensFlujo, datosFlujo, opcionesFlujo, descripcionFlujo} from "../logic/flujoTablero.js";
import {FLUJO_COPY} from "../logic/dashBoardConstants.js";

// Estado y stores
const raiz = ref(null);
const tokens = ref({});
const reducirMovimiento = ref(false);

const loadingStore = useLoadingStore();
const filterStore = useDashboardFilters();
const storeData = dataDashBoardStore();

// Computadas
const serie = computed(() => storeData.dataDashBoard?.flujo?.serie ?? []);
const hayDatos = computed(() => serie.value.some((t) => (t?.ingresos ?? 0) > 0 || (t?.gastos ?? 0) > 0));
const cargando = computed(() => loadingStore.dashboardFlujo && serie.value.length === 0);

const subtitulo = computed(() => {
  const conFiltros = (filterStore.cuentas?.length ?? 0) > 0 || (filterStore.categorias?.length ?? 0) > 0;
  return FLUJO_COPY.subtitulo(storeData.dataDashBoard?.flujo?.nombreUnidad ?? "", conFiltros);
});

const datos = computed(() => datosFlujo(serie.value, tokens.value));
const opciones = computed(() => opcionesFlujo(serie.value, tokens.value, reducirMovimiento.value));
const descripcion = computed(() => descripcionFlujo(serie.value));

// Ciclo de vida: el lienzo necesita los colores del tema ya resueltos
onMounted(() => {
  tokens.value = leerTokensFlujo(raiz.value);
  reducirMovimiento.value = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
});
</script>

<template>
  <div ref="raiz" class="tema flujo" data-theme="light">
    <section class="card rise">
      <div class="card-h">
        <div class="flujo-titulo">
          <h3 class="t-h3">{{ FLUJO_COPY.TITULO }}</h3>
          <div class="t-xs muted">{{ subtitulo }}</div>
        </div>
        <div class="legend" aria-hidden="true">
          <span><i class="punto flujo-ingresos"></i>{{ FLUJO_COPY.INGRESOS }}</span>
          <span><i class="punto flujo-gastos"></i>{{ FLUJO_COPY.GASTOS }}</span>
        </div>
      </div>

      <div class="flujo-lienzo">
        <Skeleton v-if="cargando" width="100%" height="100%" />
        <p v-else-if="!hayDatos" class="t-sm muted flujo-vacio">{{ FLUJO_COPY.VACIO }}</p>
        <Chart v-else type="line" :data="datos" :options="opciones" class="flujo-chart" role="img" :aria-label="descripcion" />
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

.flujo-titulo {
  min-width: 0;
}

.flujo-ingresos {
  background: var(--income);
}

.flujo-gastos {
  background: var(--expense);
}

/* Alto proporcional al ancho de la tarjeta: Chart.js ocupa todo el contenedor */
.flujo-lienzo {
  position: relative;
  aspect-ratio: 3 / 1;
}

.flujo-chart {
  height: 100%;
}

.flujo-vacio {
  display: grid;
  place-items: center;
  height: 100%;
  margin: 0;
  text-align: center;
}

@media (max-width: 1024px) {
  .flujo-lienzo {
    aspect-ratio: 2 / 1;
  }
}

@media (max-width: 720px) {
  .flujo-lienzo {
    aspect-ratio: 4 / 3;
  }
}
</style>
