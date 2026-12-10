<script setup>
import {computed, onMounted, ref, watch} from "vue";
import {Icon} from "@iconify/vue";

import FiltroDesplegable from "./FiltroDesplegable.vue";

import {useDashboardFilters} from "../../../stores/contexto/filterStore";
import {dataDashBoardStore} from "../../../stores/contexto/dataDashBoardStore";
import {useMovimientoOptions} from "../../../features/movimientos/logic/OptionsMovimiento";

import {opcionDeCuenta, opcionDeCategoria, textoDeRango} from "../logic/filtrosTablero.js";
import {PERIODOS_TABLERO, FILTROS_TABLERO_COPY} from "../logic/dashBoardConstants.js";

// Store & Options
const filterStore = useDashboardFilters();
const storeData = dataDashBoardStore();
const {entidades, categorias, fetchOptions} = useMovimientoOptions();

// Lo que muestra el DatePicker: tras el primer clic queda [inicio, null] sin tocar los filtros
const rangoEnEdicion = ref([...filterStore.dateRange]);

const opcionesCuentas = computed(() => (entidades.value ?? []).map(opcionDeCuenta));
const opcionesCategorias = computed(() => (categorias.value ?? []).map(opcionDeCategoria));

// -1 con un rango libre: ningún botón del segmentado queda marcado
const indicePeriodo = computed(() => PERIODOS_TABLERO.findIndex((p) => p.id === filterStore.periodo));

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

// "mes" o, con un rango libre, "3 nov – 15 dic"
const textoPeriodo = computed(() => {
  const elegido = PERIODOS_TABLERO[indicePeriodo.value];
  if (elegido) return elegido.etiqueta.toLowerCase();
  return textoDeRango(filterStore.fechaInicio, filterStore.fechaFin);
});

// "Nequi · Comida · mes"
const textoViendo = computed(() => [...chips.value.map((c) => c.nombre).filter(Boolean), textoPeriodo.value].join(" · "));

// Los filtros se aplican al instante: cualquier cambio vuelve a pedir los datos del tablero
watch(
  () => filterStore.query,
  () => storeData.fetchAll()
);

// Semana, Mes o Año cambian el rango: el DatePicker lo refleja
watch(
  () => filterStore.dateRange,
  (rango) => {
    rangoEnEdicion.value = [...rango];
  }
);

// Solo un rango completo llega a los filtros: así nunca se pide la API con fechaFin vacía
const cambiarRango = (valor) => {
  rangoEnEdicion.value = valor;
  const [inicio, fin] = valor ?? [];
  if (inicio && fin) filterStore.setRango(inicio, fin);
};

// Si se cierra con el rango a medias, vuelve a mostrar el rango vigente
const restaurarRango = () => {
  rangoEnEdicion.value = [...filterStore.dateRange];
};

const quitarChip = ({grupo, id}) => {
  if (grupo === "cuentas") filterStore.setCuentas(filterStore.cuentas.filter((x) => x !== id));
  else filterStore.setCategorias(filterStore.categorias.filter((x) => x !== id));
};

onMounted(() => fetchOptions());
</script>

<template>
  <div class="tema filtros-tablero" data-theme="light">
    <section class="filtros-barra rise" :aria-label="FILTROS_TABLERO_COPY.ARIA_BARRA">
      <!-- Rango de fechas: siempre visible; Semana, Mes y Año lo actualizan -->
      <DatePicker
        :modelValue="rangoEnEdicion"
        selectionMode="range"
        :manualInput="false"
        dateFormat="dd/mm/yy"
        showIcon
        :placeholder="FILTROS_TABLERO_COPY.RANGO_PLACEHOLDER"
        :ariaLabel="FILTROS_TABLERO_COPY.ARIA_FECHAS"
        class="filtros-rango"
        @update:modelValue="cambiarRango"
        @hide="restaurarRango"
      />

      <!-- Periodo -->
      <div
        class="segmentado filtros-periodo"
        :class="{'filtros-periodo-libre': indicePeriodo < 0}"
        role="group"
        :aria-label="FILTROS_TABLERO_COPY.ARIA_PERIODO"
        :style="{'--n': PERIODOS_TABLERO.length, '--on': Math.max(indicePeriodo, 0)}"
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

/* "01/12/2026 - 31/12/2026" son 23 caracteres: el campo se mide en ch para que el rango quepa completo */
.filtros-rango :deep(.p-datepicker-input) {
  width: 26ch;
  min-width: 0;
}

/* tema.css no ubica el indicador del segmentado: se calcula con --n (opciones) y --on (activa) */
.filtros-periodo .thumb {
  left: calc(4px + (100% - 8px) / var(--n) * var(--on));
  width: calc((100% - 8px) / var(--n));
}

/* Rango libre: el indicador se oculta porque ningún periodo está activo */
.filtros-periodo-libre .thumb {
  opacity: 0;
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
  .filtros-periodo,
  .filtros-rango {
    width: 100%;
  }

  /* En móvil el campo ocupa el ancho disponible junto al icono */
  .filtros-rango :deep(.p-datepicker-input) {
    flex: 1;
    width: auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .filtros-chip {
    animation: none;
  }
}
</style>
