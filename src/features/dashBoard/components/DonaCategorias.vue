<script setup>
import {computed} from "vue";
import {Icon} from "@iconify/vue";

import {useLoadingStore} from "../../../stores/contexto/loadingStore";
import {useDashboardFilters} from "../../../stores/contexto/filterStore";
import {dataDashBoardStore} from "../../../stores/contexto/dataDashBoardStore";

import {monedaDona, montoCorto, gruposDelRanking, arcosDe, porcentajeRedondo} from "../logic/donaTablero.js";
import {DONA_COPY, DONA_RUTA_CATEGORIAS} from "../logic/donaConstants.js";

// Stores
const loadingStore = useLoadingStore();
const filterStore = useDashboardFilters();
const storeData = dataDashBoardStore();

const resumen = computed(() => gruposDelRanking(storeData.dataDashBoard.rankingCategorias));
const arcos = computed(() => arcosDe(resumen.value.grupos));
const elegidas = computed(() => new Set(filterStore.categorias));
const hayFiltro = computed(() => elegidas.value.size > 0);

const subtitulo = computed(() => DONA_COPY.subtitulo(filterStore.cuentas.length));

// Elegida: resaltada; con filtro y no elegida: atenuada
const filas = computed(() =>
  resumen.value.grupos.map((g) => {
    const elegida = elegidas.value.has(g.id);
    return {...g, elegida, atenuada: hayFiltro.value && !elegida, texto: porcentajeRedondo(g.porcentaje), detalle: monedaDona(g.monto)};
  })
);

const descripcion = computed(() =>
  DONA_COPY.aria(monedaDona(resumen.value.total), filas.value.map((f) => `${f.nombre} ${f.texto}`).join(", "))
);

const alternarCategoria = (id) => {
  const actuales = filterStore.categorias;
  filterStore.setCategorias(elegidas.value.has(id) ? actuales.filter((x) => x !== id) : [...actuales, id]);
};
</script>

<template>
  <div class="tema dona" data-theme="light">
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
      <div v-if="loadingStore.categorias && filas.length === 0" class="row gap-4 dona-cuerpo">
        <Skeleton shape="circle" size="150px" />
        <div class="col grow dona-filas">
          <Skeleton v-for="n in 4" :key="n" height="1.25rem" />
        </div>
      </div>

      <!-- Con gastos -->
      <div v-else-if="filas.length > 0" class="row gap-4 dona-cuerpo">
        <div class="dona-anillo" role="img" :aria-label="descripcion">
          <svg width="150" height="150" viewBox="0 0 150 150" aria-hidden="true">
            <circle class="dona-fondo" cx="75" cy="75" r="63"></circle>
            <circle
              v-for="arco in arcos"
              :key="arco.id"
              class="dona-arco"
              :class="{'is-dim': hayFiltro && !elegidas.has(arco.id)}"
              pathLength="100"
              cx="75"
              cy="75"
              r="63"
              transform="rotate(-90 75 75)"
              :style="{stroke: arco.color, strokeDasharray: `${arco.largo} 100`, strokeDashoffset: arco.desfase}"
            ></circle>
          </svg>
          <div class="dona-centro">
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
            :class="{'is-on': fila.elegida, 'is-dim': fila.atenuada}"
            :aria-pressed="fila.elegida"
            :aria-label="DONA_COPY.filtrar(fila.nombre)"
            :title="fila.detalle"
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
}

.dona-anillo {
  position: relative;
  display: grid;
  place-items: center;
  width: 150px;
  height: 150px;
  flex: none;
}

.dona-centro {
  position: absolute;
  text-align: center;
}

.dona-fondo,
.dona-arco {
  fill: none;
  stroke-width: 16;
}

.dona-fondo {
  stroke: var(--surface-2);
}

.dona-arco {
  transition:
    stroke-dasharray var(--dur-slow) var(--ease-out),
    stroke-dashoffset var(--dur-slow) var(--ease-out),
    opacity var(--dur-base);
}

.dona-arco.is-dim {
  opacity: 0.3;
}

.dona-filas {
  gap: 2px;
  min-width: 0;
}

.dona-fila {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 8px 10px;
  border: 0;
  border-radius: var(--radius-md);
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    background var(--dur-fast),
    opacity var(--dur-base),
    box-shadow var(--dur-base);
}

.dona-fila:hover {
  background: var(--surface-2);
}

.dona-fila.is-on {
  background: var(--brand-tint);
  box-shadow: inset 3px 0 0 var(--brand);
}

.dona-fila.is-dim {
  opacity: 0.45;
}

.dona-fila:focus-visible {
  outline: 2px solid var(--brand-strong);
  outline-offset: 1px;
}

.dona-ayuda {
  padding: 6px 10px 0;
}

.dona-vacio {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 28px 12px;
  text-align: center;
}

.dona-vacio-ico {
  margin-bottom: 6px;
  background: var(--surface-2);
  color: var(--ink-muted);
}

.dona-vacio p {
  margin: 0;
}

/* En pantallas angostas la lista va debajo de la dona */
@media (max-width: 480px) {
  .dona-cuerpo {
    flex-direction: column;
    align-items: stretch;
  }

  .dona-anillo {
    align-self: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dona-arco,
  .dona-fila {
    transition: none;
  }
}
</style>
