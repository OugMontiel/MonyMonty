<script setup>
import {ref, computed, watch, onMounted} from "vue";
import {Icon} from "@iconify/vue";

// Modales
import CreateEntidadModal from "../../movimientos/components/modals/CreateEntidadModal.vue";

// Stores
import {useLoadingStore} from "../../../stores/contexto/loadingStore";
import {useDashboardFilters} from "../../../stores/contexto/filterStore";
import {dataDashBoardStore} from "../../../stores/contexto/dataDashBoardStore";

// Lógica y constantes
import {useMovimientoOptions} from "../../movimientos/logic/OptionsMovimiento";
import {cuentaDeEntidad, saldoVisible, pedirSaldos} from "../logic/cuentasTablero.js";
import {CUENTAS_COPY as COPY, RUTA_CUENTAS} from "../logic/cuentasConstants.js";

// Stores
const loadingStore = useLoadingStore();
const filterStore = useDashboardFilters();
const storeData = dataDashBoardStore();
const {entidades, fetchOptions} = useMovimientoOptions();

// Estado
const saldos = ref({});
const cargandoSaldos = ref(false);
const isModalOpen = ref(false);

// Turno de la última petición: descarta respuestas viejas si el tablero se recarga rápido
let turnoActual = 0;

const elegidas = computed(() => new Set(filterStore.cuentas));
const hayFiltro = computed(() => elegidas.value.size > 0);

const filas = computed(() =>
  entidades.value.map(cuentaDeEntidad).map((cuenta) => ({
    ...cuenta,
    elegida: elegidas.value.has(cuenta.id),
    atenuada: hayFiltro.value && !elegidas.value.has(cuenta.id),
    pendiente: cargandoSaldos.value && saldos.value[cuenta.id] === undefined,
    saldo: saldoVisible(saldos.value[cuenta.id]),
  }))
);

// Los saldos se recalculan cuando cambia la lista de cuentas o el tablero se recarga (p. ej. tras guardar un movimiento)
watch([entidades, () => storeData.dataDashBoard.cards], () => cargarSaldos());

async function cargarSaldos() {
  turnoActual += 1;
  const turno = turnoActual;
  cargandoSaldos.value = true;
  try {
    const resultado = await pedirSaldos(entidades.value.map((entidad) => entidad.value));
    if (turno === turnoActual) saldos.value = resultado;
  } catch {
    if (turno === turnoActual) saldos.value = {};
  } finally {
    if (turno === turnoActual) cargandoSaldos.value = false;
  }
}

const alternarCuenta = (id) => {
  const actuales = filterStore.cuentas;
  filterStore.setCuentas(elegidas.value.has(id) ? actuales.filter((x) => x !== id) : [...actuales, id]);
};

const abrirNuevaCuenta = () => {
  isModalOpen.value = true;
};

onMounted(() => {
  fetchOptions();
  if (entidades.value.length > 0) cargarSaldos();
});
</script>

<template>
  <div class="tema cuentas" data-theme="light">
    <section class="card rise cuentas-card">
      <div class="card-h">
        <div>
          <h3 class="t-h3">{{ COPY.TITULO }}</h3>
          <div class="t-xs muted">{{ COPY.SUBTITULO }}</div>
        </div>
        <div class="row gap-1">
          <RouterLink :to="{name: RUTA_CUENTAS}" class="btn icon sm ghost" :aria-label="COPY.VER_TODAS">
            <Icon icon="ion:chevron-forward-outline" :width="18" :height="18" />
          </RouterLink>
          <button type="button" class="btn icon sm" :aria-label="COPY.NUEVA" @click="abrirNuevaCuenta">
            <Icon icon="ion:add-outline" :width="18" :height="18" />
          </button>
        </div>
      </div>

      <!-- Cargando la lista -->
      <div v-if="loadingStore.optionsMovimiento && filas.length === 0" class="col">
        <Skeleton v-for="n in 4" :key="n" height="2.75rem" borderRadius="10px" />
      </div>

      <!-- Con cuentas -->
      <div v-else-if="filas.length > 0" class="col cuentas-lista">
        <button
          v-for="fila in filas"
          :key="fila.id"
          type="button"
          class="cuentas-pick"
          :class="{'is-on': fila.elegida, 'is-dim': fila.atenuada}"
          :aria-pressed="fila.elegida"
          :title="COPY.filtrar(fila.nombre)"
          @click="alternarCuenta(fila.id)"
        >
          <span class="ico cat sm" :style="{background: fila.color}">
            <Icon :icon="fila.icono" :width="18" :height="18" />
          </span>
          <span class="grow">
            <span class="t-label ellipsis cuentas-nombre">{{ fila.nombre }}</span>
            <span v-if="fila.subtitulo" class="t-xs muted ellipsis cuentas-nombre">{{ fila.subtitulo }}</span>
          </span>
          <Skeleton v-if="fila.pendiente" width="72px" height="1rem" />
          <b v-else class="t-amt num cuentas-saldo" :class="fila.saldo.tono">{{ fila.saldo.texto }}</b>
        </button>
      </div>

      <!-- Sin cuentas -->
      <div v-else class="cuentas-vacio">
        <span class="ico cuentas-vacio-ico">
          <Icon icon="ion:wallet-outline" :width="20" :height="20" />
        </span>
        <b>{{ COPY.VACIO_TITULO }}</b>
        <p class="t-sm muted">{{ COPY.VACIO_TEXTO }}</p>
        <button type="button" class="btn sm" @click="abrirNuevaCuenta">{{ COPY.VACIO_ACCION }}</button>
      </div>
    </section>

    <CreateEntidadModal v-model:visible="isModalOpen" @saved="fetchOptions" />
  </div>
</template>

<style scoped>
.cuentas {
  height: auto;
  /* .tema pinta su propio fondo; aquí debe verse el del tablero */
  background: transparent;
}

.cuentas-card {
  min-width: 0;
}

.cuentas-lista {
  gap: 2px;
}

.cuentas-pick {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 8px 10px;
  border: 0;
  border-radius: var(--radius-md);
  background: transparent;
  font: inherit;
  color: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    background var(--dur-fast),
    opacity var(--dur-base),
    box-shadow var(--dur-base);
}

.cuentas-pick:hover {
  background: var(--surface-2);
}

.cuentas-pick.is-on {
  background: var(--brand-tint);
  box-shadow: inset 3px 0 0 var(--brand);
}

.cuentas-pick.is-dim {
  opacity: 0.45;
}

.cuentas-pick:focus-visible {
  outline: 2px solid var(--brand-strong);
  outline-offset: 1px;
}

.cuentas-pick .ico {
  flex: none;
}

.cuentas-nombre {
  display: block;
}

.cuentas-saldo {
  flex: none;
  white-space: nowrap;
}

.cuentas-vacio {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-1);
  padding: 28px 12px;
  text-align: center;
}

.cuentas-vacio-ico {
  margin-bottom: var(--space-2);
  background: var(--surface-2);
  color: var(--ink-muted);
}

.cuentas-vacio .btn {
  margin-top: var(--space-2);
}

@media (max-width: 480px) {
  .cuentas-saldo {
    font-size: 14px;
  }
}
</style>
