<script setup>
import {ref, computed, watch, nextTick, onMounted} from "vue";
import {Icon} from "@iconify/vue";

// Modales
import CreateMovimientoModal from "../../movimientos/components/modals/CreateMovimientoModal.vue";

// Stores
import {useDashboardFilters} from "../../../stores/contexto/filterStore";
import {dataDashBoardStore} from "../../../stores/contexto/dataDashBoardStore";

// Lógica y constantes
import {pedirUltimos} from "../logic/ultimosMovimientos.js";
import {
  LIMITE_ULTIMOS,
  PESTANAS_MOVIMIENTOS,
  RUTA_TODOS_MOVIMIENTOS,
  ULTIMOS_MOVIMIENTOS_COPY as COPY,
} from "../logic/ultimosMovimientosConstants.js";

// Stores
const filterStore = useDashboardFilters();
const storeData = dataDashBoardStore();

// Estado
const pestana = ref(PESTANAS_MOVIMIENTOS[0].id);
const filas = ref([]);
const cargando = ref(true);
const fallo = ref(false);
const botonesPestana = ref([]);
const isModalOpen = ref(false);
const selectedMovimientoId = ref(null);

// Turno de la última petición: descarta respuestas viejas si se cambia de pestaña rápido
let turnoActual = 0;

const pestanaActual = computed(() => PESTANAS_MOVIMIENTOS.find((p) => p.id === pestana.value));
const hayFiltros = computed(() => filterStore.cuentas.length > 0 || filterStore.categorias.length > 0);

watch([() => filterStore.query, pestana], () => cargar());

async function cargar() {
  turnoActual += 1;
  const turno = turnoActual;
  cargando.value = true;
  fallo.value = false;
  try {
    const resultado = await pedirUltimos(pestanaActual.value.tipo);
    if (turno === turnoActual) filas.value = resultado;
  } catch {
    if (turno === turnoActual) {
      filas.value = [];
      fallo.value = true;
    }
  } finally {
    if (turno === turnoActual) cargando.value = false;
  }
}

// Flechas izquierda/derecha recorren las pestañas (patrón de tablist accesible)
const moverPestana = async (indice, paso) => {
  const total = PESTANAS_MOVIMIENTOS.length;
  const siguiente = (indice + paso + total) % total;
  pestana.value = PESTANAS_MOVIMIENTOS[siguiente].id;
  await nextTick();
  botonesPestana.value[siguiente]?.focus();
};

const verMovimiento = (id) => {
  selectedMovimientoId.value = id;
  isModalOpen.value = true;
};

// Si desde el detalle se edita o elimina, se refresca todo el tablero
const alGuardar = async () => {
  await Promise.all([storeData.fetchAll(), cargar()]);
};

const limpiarFiltros = () => {
  filterStore.setCuentas([]);
  filterStore.setCategorias([]);
  pestana.value = PESTANAS_MOVIMIENTOS[0].id;
};

onMounted(() => cargar());
</script>

<template>
  <div class="tema ultimos" data-theme="light">
    <section class="card rise ultimos-card">
      <div class="card-h">
        <h3 class="t-h3">{{ COPY.TITULO }}</h3>
        <RouterLink :to="{name: RUTA_TODOS_MOVIMIENTOS}">{{ COPY.VER_TODOS }}</RouterLink>
      </div>

      <div class="tabs ultimos-tabs" role="tablist" :aria-label="COPY.PESTANAS_ARIA">
        <button
          v-for="(p, indice) in PESTANAS_MOVIMIENTOS"
          :id="`ultimos-pestana-${p.id}`"
          :key="p.id"
          ref="botonesPestana"
          type="button"
          role="tab"
          aria-controls="ultimos-panel"
          :aria-selected="p.id === pestana"
          :tabindex="p.id === pestana ? 0 : -1"
          :class="{'is-on': p.id === pestana}"
          @click="pestana = p.id"
          @keydown.right.prevent="moverPestana(indice, 1)"
          @keydown.left.prevent="moverPestana(indice, -1)"
        >
          {{ p.etiqueta }}
        </button>
      </div>

      <div
        id="ultimos-panel"
        class="list ultimos-lista"
        role="tabpanel"
        :aria-labelledby="`ultimos-pestana-${pestana}`"
        :aria-busy="cargando"
      >
        <!-- Cargando por primera vez -->
        <div v-if="cargando && filas.length === 0" class="col ultimos-esqueleto">
          <Skeleton v-for="n in LIMITE_ULTIMOS" :key="n" height="2.5rem" borderRadius="10px" />
        </div>

        <!-- Error -->
        <div v-else-if="fallo" class="ultimos-vacio">
          <span class="ico ultimos-vacio-ico">
            <Icon icon="ion:cloud-offline-outline" :width="20" :height="20" />
          </span>
          <b>{{ COPY.ERROR_TITULO }}</b>
          <p class="t-sm muted">{{ COPY.ERROR_TEXTO }}</p>
          <button type="button" class="btn sm" @click="cargar">{{ COPY.REINTENTAR }}</button>
        </div>

        <!-- Movimientos -->
        <template v-else-if="filas.length > 0">
          <button
            v-for="(fila, indice) in filas"
            :key="fila.id"
            type="button"
            class="fila rise ultimos-fila"
            :class="{'is-cargando': cargando}"
            :style="{'--i': indice}"
            @click="verMovimiento(fila.id)"
          >
            <span class="ico cat sm" :style="{background: fila.color}">
              <Icon :icon="fila.icono" :width="18" :height="18" />
            </span>
            <span class="grow ultimos-texto">
              <span class="t ellipsis">{{ fila.titulo }}</span>
              <span class="s ellipsis">{{ fila.subtitulo }}</span>
            </span>
            <span class="ultimos-monto">
              <span class="t-amt num" :class="fila.tono">{{ fila.monto }}</span>
              <span class="s">{{ fila.cuando }}</span>
            </span>
          </button>
        </template>

        <!-- Sin movimientos -->
        <div v-else class="ultimos-vacio">
          <span class="ico ultimos-vacio-ico">
            <Icon icon="ion:search-outline" :width="20" :height="20" />
          </span>
          <template v-if="hayFiltros">
            <b>{{ COPY.VACIO_FILTROS_TITULO }}</b>
            <p class="t-sm muted">{{ COPY.VACIO_FILTROS_TEXTO }}</p>
            <button type="button" class="btn sm" @click="limpiarFiltros">{{ COPY.LIMPIAR_FILTROS }}</button>
          </template>
          <template v-else>
            <b>{{ COPY.VACIO_TITULO }}</b>
            <p class="t-sm muted">{{ COPY.VACIO_TEXTO }}</p>
          </template>
        </div>
      </div>
    </section>

    <CreateMovimientoModal v-model:visible="isModalOpen" mode="VIEW" :movementId="selectedMovimientoId" @saved="alGuardar" />
  </div>
</template>

<style scoped>
.ultimos {
  height: auto;
  /* .tema pinta su propio fondo; aquí debe verse el del tablero */
  background: transparent;
}

.ultimos-card {
  min-width: 0;
}

/* En pantallas angostas las cuatro pestañas se desplazan en vez de desbordar la tarjeta */
.ultimos-tabs {
  overflow-x: auto;
  scrollbar-width: none;
}

.ultimos-tabs::-webkit-scrollbar {
  display: none;
}

.ultimos-tabs button {
  flex: none;
}

.ultimos-tabs button:focus-visible {
  outline: 2px solid var(--brand-strong);
  outline-offset: 2px;
  border-radius: 4px;
}

.ultimos-lista {
  margin-top: var(--space-2);
}

.ultimos-esqueleto {
  padding-top: var(--space-3);
}

.ultimos-fila {
  width: calc(100% + 2 * var(--space-3));
  border: 0;
  background: transparent;
  font: inherit;
  color: inherit;
  text-align: left;
  transition:
    background var(--dur-fast),
    opacity var(--dur-base);
}

.ultimos-fila:focus-visible {
  outline: 2px solid var(--brand-strong);
  outline-offset: -2px;
}

.ultimos-fila.is-cargando {
  opacity: 0.5;
}

.ultimos-fila .ico {
  flex: none;
}

.ultimos-texto,
.ultimos-monto {
  display: flex;
  flex-direction: column;
}

.ultimos-monto {
  flex: none;
  align-items: flex-end;
  text-align: right;
  white-space: nowrap;
}

.ultimos-vacio {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-1);
  padding: 28px 12px;
  text-align: center;
}

.ultimos-vacio-ico {
  margin-bottom: var(--space-2);
  background: var(--surface-2);
  color: var(--ink-muted);
}

.ultimos-vacio .btn {
  margin-top: var(--space-2);
}

@media (max-width: 480px) {
  .ultimos-tabs {
    gap: var(--space-4);
  }

  .ultimos-fila .t-amt {
    font-size: 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ultimos-fila {
    animation: none;
  }
}
</style>
