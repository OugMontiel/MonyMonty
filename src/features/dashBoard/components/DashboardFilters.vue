<script setup>
import {computed, onMounted, watch} from "vue";
import {Icon} from "@iconify/vue";

import FiltroDesplegable from "./FiltroDesplegable.vue";

import {useDashboardFilters} from "../../../stores/contexto/filterStore";
import {dataDashBoardStore} from "../../../stores/contexto/dataDashBoardStore";
import {useMovimientoOptions} from "../../../features/movimientos/logic/OptionsMovimiento";

import {opcionDeCuenta, opcionDeCategoria} from "../logic/filtrosTablero.js";
import {PERIODOS_TABLERO, FILTROS_TABLERO_COPY} from "../logic/dashBoardConstants.js";

// Store & Options
const filterStore = useDashboardFilters();
const storeData = dataDashBoardStore();
const {entidades, categorias, fetchOptions} = useMovimientoOptions();

const opcionesCuentas = computed(() => (entidades.value ?? []).map(opcionDeCuenta));
const opcionesCategorias = computed(() => (categorias.value ?? []).map(opcionDeCategoria));

const indicePeriodo = computed(() =>
  Math.max(
    0,
    PERIODOS_TABLERO.findIndex((p) => p.id === filterStore.periodo)
  )
);

const cuentasElegidas = computed({
  get: () => filterStore.cuentas,
  set: (ids) => filterStore.setCuentas(ids),
});

const categoriasElegidas = computed({
  get: () => filterStore.categorias,
  set: (ids) => filterStore.setCategorias(ids),
});

// Un chip por filtro activo, primero cuentas y luego categorías
const chips = computed(() => [
  ...filterStore.cuentas.map((id) => ({grupo: "cuentas", id, nombre: opcionesCuentas.value.find((o) => o.id === id)?.nombre})),
  ...filterStore.categorias.map((id) => ({grupo: "categorias", id, nombre: opcionesCategorias.value.find((o) => o.id === id)?.nombre})),
]);

const hayFiltros = computed(() => chips.value.length > 0);

// "Nequi · Comida · mes"
const textoViendo = computed(() => {
  const periodo = PERIODOS_TABLERO[indicePeriodo.value].etiqueta.toLowerCase();
  return [...chips.value.map((c) => c.nombre).filter(Boolean), periodo].join(" · ");
});

// Los filtros se aplican al instante: cualquier cambio vuelve a pedir los datos del tablero
watch(
  () => filterStore.query,
  () => storeData.fetchAll()
);

const quitarChip = ({grupo, id}) => {
  if (grupo === "cuentas") filterStore.setCuentas(filterStore.cuentas.filter((x) => x !== id));
  else filterStore.setCategorias(filterStore.categorias.filter((x) => x !== id));
};

onMounted(() => fetchOptions());
</script>

<template>
  <div class="tema filtros-tablero" data-theme="light">
    <section class="filtros-barra rise" :aria-label="FILTROS_TABLERO_COPY.ARIA_BARRA">
      <!-- Periodo -->
      <div
        class="segmentado filtros-periodo"
        role="group"
        :aria-label="FILTROS_TABLERO_COPY.ARIA_PERIODO"
        :style="{'--n': PERIODOS_TABLERO.length, '--on': indicePeriodo}"
      >
        <i class="thumb"></i>
        <button
          v-for="periodo in PERIODOS_TABLERO"
          :key="periodo.id"
          type="button"
          :class="{'is-on': periodo.id === filterStore.periodo}"
          :aria-pressed="periodo.id === filterStore.periodo"
          @click="filterStore.setPeriodo(periodo.id)"
        >
          {{ periodo.etiqueta }}
        </button>
      </div>

      <!-- Cuentas y categorías -->
      <FiltroDesplegable v-model="cuentasElegidas" :copy="FILTROS_TABLERO_COPY.CUENTAS" :opciones="opcionesCuentas" />
      <FiltroDesplegable v-model="categoriasElegidas" :copy="FILTROS_TABLERO_COPY.CATEGORIAS" :opciones="opcionesCategorias" />

      <!-- Filtros activos -->
      <div class="row grow filtros-chips">
        <button
          v-for="chip in chips"
          :key="`${chip.grupo}-${chip.id}`"
          type="button"
          class="chip is-on filtros-chip"
          :aria-label="FILTROS_TABLERO_COPY.quitarFiltro(chip.nombre)"
          @click="quitarChip(chip)"
        >
          {{ chip.nombre }}
          <Icon icon="ion:close-outline" :width="12" :height="12" />
        </button>
      </div>

      <button v-if="hayFiltros" type="button" class="btn sm ghost" @click="filterStore.clearSeleccion()">
        <Icon icon="ion:refresh-outline" :width="16" :height="16" />
        {{ FILTROS_TABLERO_COPY.LIMPIAR_FILTROS }}
      </button>
    </section>

    <div v-if="hayFiltros" class="banner info filtros-aviso" role="status">
      <Icon icon="ion:filter-outline" :width="18" :height="18" />
      <span class="grow">
        {{ FILTROS_TABLERO_COPY.AVISO_PREFIJO }} <b>{{ textoViendo }}</b
        >. {{ FILTROS_TABLERO_COPY.AVISO_DETALLE }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.filtros-tablero {
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: auto;
  /* .tema pinta su propio fondo; aquí debe verse el del tablero */
  background: transparent;
}

.filtros-barra {
  position: relative;
  z-index: 4;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--line);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  /* Sin "forwards": un transform que persiste haría que los paneles fijos se ubiquen respecto a la barra */
  animation-fill-mode: backwards;
}

/* Con un desplegable abierto, la barra pasa por encima de las tarjetas y del botón flotante (z-50) */
.filtros-barra:has([aria-expanded="true"]) {
  z-index: 60;
}

.filtros-periodo {
  width: 250px;
}

/* tema.css no ubica el indicador del segmentado: se calcula con --n (opciones) y --on (activa) */
.filtros-periodo .thumb {
  left: calc(4px + (100% - 8px) / var(--n) * var(--on));
  width: calc((100% - 8px) / var(--n));
}

.filtros-chips {
  flex-wrap: wrap;
  gap: 6px;
  min-width: 0;
}

.filtros-chip {
  font: inherit;
  font-size: 13px;
  font-weight: 700;
  animation: pop-in var(--dur-base) var(--ease-spring) both;
}

.filtros-chip:focus-visible {
  outline: 2px solid var(--brand-strong);
  outline-offset: 1px;
}

@media (max-width: 720px) {
  .filtros-periodo {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .filtros-chip {
    animation: none;
  }
}
</style>
