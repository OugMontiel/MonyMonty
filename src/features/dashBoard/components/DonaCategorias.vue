<script setup>
import {ref, computed, watch, onMounted} from "vue";
import {Icon} from "@iconify/vue";
import Chart from "primevue/chart";

import {useLoadingStore} from "../../../stores/contexto/loadingStore";
import {useDashboardFilters} from "../../../stores/contexto/filterStore";
import {dataDashBoardStore} from "../../../stores/contexto/dataDashBoardStore";

import {
  monedaDona,
  montoCorto,
  porcentajeRedondo,
  leerTokensDona,
  gruposDelRanking,
  datosDona,
  opcionesDona,
} from "../logic/donaTablero.js";
import {DONA_COPY, DONA_RUTA_CATEGORIAS} from "../logic/donaConstants.js";

// Estado y stores
const raiz = ref(null);
const tokens = ref({paleta: [], borde: ""});
const reducirMovimiento = ref(false);

const loadingStore = useLoadingStore();
const filterStore = useDashboardFilters();
const storeData = dataDashBoardStore();

// Computadas y observadores
const resumen = computed(() => gruposDelRanking(storeData.dataDashBoard?.rankingCategorias, tokens.value.paleta));
const elegidas = computed(() => new Set(filterStore.categorias ?? []));
const hayFiltro = computed(() => elegidas.value.size > 0);

const subtitulo = computed(() => DONA_COPY.subtitulo(filterStore.cuentas?.length ?? 0));

const filas = computed(() =>
  resumen.value.grupos.map((g) => ({
    ...g,
    elegida: elegidas.value.has(g.id),
    texto: porcentajeRedondo(g.porcentaje),
    detalle: monedaDona(g.monto),
  }))
);

const datos = computed(() => datosDona(resumen.value.grupos, tokens.value));
const opciones = computed(() =>
  opcionesDona(resumen.value.grupos, {
    reducirMovimiento: reducirMovimiento.value,
    alTocar: (indice) => alternarCategoria(resumen.value.grupos[indice]?.id),
  })
);

const descripcion = computed(() =>
  DONA_COPY.aria(monedaDona(resumen.value.total), filas.value.map((f) => `${f.nombre} ${f.texto}`).join(", "))
);

// Cualquier filtro (fechas, cuentas, monedas o categorías) vuelve a pedir el gasto por categoría
watch(
  () => filterStore.query,
  () => storeData.fetchRankingCategorias()
);

// Funciones

/**
 * Suma la categoría al filtro del tablero, o la quita si ya estaba.
 * @param {string|undefined} id Categoría tocada en la dona o en la lista.
 */
function alternarCategoria(id) {
  if (!id) return;
  const actuales = filterStore.categorias ?? [];
  filterStore.setCategorias(elegidas.value.has(id) ? actuales.filter((x) => x !== id) : [...actuales, id]);
}

// Ciclo de vida: el lienzo necesita los colores del tema ya resueltos
onMounted(() => {
  tokens.value = leerTokensDona(raiz.value);
  reducirMovimiento.value = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
});
</script>

<template>
  <div ref="raiz" class="tema dona" data-theme="light">
    <section class="card rise dona-card">
      <div class="card-h">
        <div>
          <h3 class="t-h3">{{ DONA_COPY.TITULO }}</h3>
          <div class="t-xs muted">{{ subtitulo }}</div>
        </div>
        <RouterLink :to="{name: DONA_RUTA_CATEGORIAS}" class="btn icon sm ghost" :aria-label="DONA_COPY.VER_CATEGORIAS">
          <Icon icon="ion:chevron-forward-outline" :width="18" :height="18" />
        </RouterLink>
      </div>

      <!-- Cargando -->
      <div v-if="loadingStore.categorias && filas.length === 0" class="row dona-cuerpo">
        <div class="dona-anillo">
          <Skeleton shape="circle" width="100%" height="100%" />
        </div>
        <div class="col grow dona-filas">
          <Skeleton v-for="n in 4" :key="n" height="1.25rem" />
        </div>
      </div>

      <!-- Con gastos -->
      <div v-else-if="filas.length > 0" class="row dona-cuerpo">
        <div class="dona-anillo">
          <Chart type="doughnut" :data="datos" :options="opciones" class="dona-chart" role="img" :aria-label="descripcion" />
          <div class="dona-centro" aria-hidden="true">
            <div class="t-xs muted">{{ DONA_COPY.TOTAL }}</div>
            <b class="t-h3 num">{{ montoCorto(resumen.total) }}</b>
          </div>
        </div>

        <div class="col grow dona-filas">
          <button
            v-for="fila in filas"
            :key="fila.id"
            type="button"
            class="t-sm dona-fila"
            :class="{'is-on': fila.elegida}"
            :aria-pressed="fila.elegida"
            :aria-label="`${DONA_COPY.filtrar(fila.nombre)}: ${fila.detalle}`"
            @click="alternarCategoria(fila.id)"
          >
            <i class="punto" :style="{background: fila.color}"></i>
            <span class="grow ellipsis">{{ fila.nombre }}</span>
            <b class="num">{{ fila.texto }}</b>
          </button>
          <div class="t-xs muted dona-ayuda">{{ hayFiltro ? DONA_COPY.AYUDA_FILTRADA : DONA_COPY.AYUDA }}</div>
        </div>
      </div>

      <!-- Sin gastos -->
      <div v-else class="dona-vacio">
        <div class="ico dona-vacio-ico">
          <Icon icon="ion:pie-chart-outline" :width="20" :height="20" />
        </div>
        <b>{{ DONA_COPY.VACIO_TITULO }}</b>
        <p class="t-sm muted">{{ DONA_COPY.VACIO_TEXTO }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.dona {
  height: auto;
  /* .tema pinta su propio fondo; aquí debe verse el del tablero */
  background: transparent;
}

.dona-card {
  min-width: 0;
}

.dona-cuerpo {
  align-items: center;
  gap: var(--space-4);
}

/* Tamaño del anillo a partir de la escala de espacios (ARQ-2): 3 × 48 = 144 */
.dona-anillo {
  position: relative;
  display: grid;
  place-items: center;
  width: calc(var(--space-12) * 3);
  aspect-ratio: 1;
  flex: none;
}

.dona-chart {
  position: absolute;
  inset: 0;
}

/* El total va sobre el hueco del anillo; no bloquea el puntero sobre los arcos */
.dona-centro {
  position: relative;
  text-align: center;
  pointer-events: none;
}

.dona-filas {
  gap: var(--space-1);
  min-width: 0;
}

.dona-fila {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
  padding: var(--space-2) var(--space-3);
  border: 0;
  border-radius: var(--radius-md);
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    background var(--dur-fast),
    box-shadow var(--dur-base);
}

.dona-fila:hover {
  background: var(--surface-2);
}

.dona-fila.is-on {
  background: var(--brand-tint);
  box-shadow: inset 3px 0 0 var(--brand);
}

.dona-fila:focus-visible {
  outline: 2px solid var(--brand-strong);
  outline-offset: 1px;
}

.dona-ayuda {
  padding: var(--space-2) var(--space-3) 0;
}

.dona-vacio {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-6) var(--space-3);
  text-align: center;
}

.dona-vacio-ico {
  margin-bottom: var(--space-2);
  background: var(--surface-2);
  color: var(--ink-muted);
}

.dona-vacio p {
  margin: 0;
}

/* En móvil la lista va debajo de la dona */
@media (max-width: 720px) {
  .dona-cuerpo {
    flex-direction: column;
    align-items: stretch;
  }

  .dona-anillo {
    align-self: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dona-fila {
    transition: none;
  }
}
</style>
