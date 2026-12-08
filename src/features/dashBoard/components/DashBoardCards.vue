<script setup>
import {computed} from "vue";
import {Icon} from "@iconify/vue";

import {useLoadingStore} from "../../../stores/contexto/loadingStore";
import {useDashboardFilters} from "../../../stores/contexto/filterStore";
import {dataDashBoardStore} from "../../../stores/contexto/dataDashBoardStore";
import {useMovimientoOptions} from "../../movimientos/logic/OptionsMovimiento";

import {
  cifraConSigno,
  porcentaje,
  periodoDelRango,
  subtituloPeriodo,
  periodoCorto,
  textoComparacion,
  variacion,
  tasaDeAhorro,
  tonoDeTasa,
  arcoDe,
} from "../logic/kpisTablero.js";
import {KPI_TARJETAS, KPI_COPY} from "../logic/dashBoardConstants.js";

// Stores
const loadingStore = useLoadingStore();
const filterStore = useDashboardFilters();
const storeData = dataDashBoardStore();
const {categorias} = useMovimientoOptions();

const totales = computed(() => storeData.dataDashBoard.cards ?? {});
const anteriores = computed(() => storeData.dataDashBoard.cardsAnterior ?? {});

const periodo = computed(() => periodoDelRango(filterStore.fechaInicio, filterStore.fechaFin));
const comparacion = computed(() => textoComparacion(periodo.value));

// "Acumulado de diciembre · 2 cuentas"
const subtitulo = computed(() => {
  const base = subtituloPeriodo(periodo.value);
  const cuentas = filterStore.cuentas.length;
  return cuentas ? `${base} · ${KPI_COPY.conCuentas(cuentas)}` : base;
});

const tarjetas = computed(() => {
  const {totalDisponible = 0, totalIngresado = 0, totalEgresado = 0} = totales.value;
  const previo = anteriores.value;
  // Los gastos se muestran como cifra negativa
  return [
    {
      ...KPI_TARJETAS.DISPONIBLE,
      sub: KPI_COPY.disponibleDe(periodoCorto(periodo.value)),
      cifra: cifraConSigno(totalDisponible),
      delta: deltaDe(totalDisponible, previo.totalDisponible, false),
    },
    {
      ...KPI_TARJETAS.INGRESOS,
      sub: subtitulo.value,
      cifra: cifraConSigno(totalIngresado, true),
      delta: deltaDe(totalIngresado, previo.totalIngresado, false),
    },
    {
      ...KPI_TARJETAS.GASTOS,
      sub: subtitulo.value,
      cifra: cifraConSigno(-totalEgresado),
      delta: deltaDe(totalEgresado, previo.totalEgresado, true),
    },
  ];
});

// Cuarta tarjeta: tasa de ahorro, o el peso de las categorías filtradas en el gasto total
const anillo = computed(() => (filterStore.categorias.length ? anilloDePeso() : anilloDeTasa()));

/**
 * Insignia de cambio frente al periodo anterior (null si no hay con qué comparar).
 * En gastos, bajar es lo bueno: la insignia sale en verde con la flecha hacia abajo.
 */
function deltaDe(actual, anterior, menosEsMejor) {
  const cambio = variacion(actual, anterior);
  if (cambio === null) return null;

  const sube = cambio > 0;
  const bueno = menosEsMejor ? !sube : cambio >= 0;
  const frase = sube ? KPI_COPY.gastoMas : KPI_COPY.gastoMenos;
  return {
    texto: porcentaje(cambio),
    clase: bueno ? "up" : "down",
    icono: sube ? "ion:arrow-up-outline" : "ion:arrow-down-outline",
    vs: menosEsMejor ? frase(comparacion.value.que) : KPI_COPY.vs(comparacion.value.vs),
  };
}

function anilloDeTasa() {
  const {totalIngresado = 0, totalEgresado = 0} = totales.value;
  const tasa = tasaDeAhorro(totalIngresado, totalEgresado);
  const base = {titulo: KPI_COPY.TASA_TITULO, sub: KPI_COPY.TASA_SUB};
  if (tasa === null)
    return {...base, valor: KPI_COPY.SIN_DATO, claseValor: "", arco: 0, color: "var(--brand)", nota: KPI_COPY.TASA_SIN_INGRESOS};

  const {color, nota} = tonoDeTasa(tasa);
  const negativa = tasa < 0;
  return {
    ...base,
    valor: `${negativa ? "−" : ""}${Math.abs(Math.round(tasa))} %`,
    claseValor: negativa ? "expense" : "",
    arco: arcoDe(tasa),
    color,
    nota,
  };
}

function anilloDePeso() {
  const {totalEgresado = 0} = totales.value;
  const total = storeData.dataDashBoard.gastoSinCategorias;
  const peso = total ? (totalEgresado / total) * 100 : 0;
  const cambio = variacion(totalEgresado, anteriores.value.totalEgresado);
  const elegidas = filterStore.categorias;
  const nombre =
    elegidas.length === 1
      ? (categorias.value.find((c) => c.value === elegidas[0])?.label ?? KPI_COPY.conCategorias(1))
      : KPI_COPY.conCategorias(elegidas.length);

  return {
    titulo: KPI_COPY.pesoTitulo(nombre),
    sub: KPI_COPY.PESO_SUB,
    valor: `${Math.round(peso)} %`,
    claseValor: "",
    arco: arcoDe(peso),
    color: "var(--brand)",
    nota: cambio === null ? KPI_COPY.PESO_SIN_COMPARACION : KPI_COPY.pesoNota(cambio <= 0, porcentaje(cambio), comparacion.value.vs),
  };
}
</script>

<template>
  <div class="tema kpis-tablero" data-theme="light">
    <div class="grid g4" role="group" :aria-label="KPI_COPY.ARIA_GRUPO">
      <RouterLink
        v-for="(tarjeta, indice) in tarjetas"
        :key="tarjeta.ruta"
        :to="{name: tarjeta.ruta}"
        class="card kpi hover rise kpi-tarjeta"
        :style="{'--i': indice}"
      >
        <div class="blob" :style="{background: `var(--${tarjeta.tono})`}"></div>

        <div class="row between kpi-cabecera">
          <div class="kpi-titulos">
            <div class="t-over">{{ tarjeta.etiqueta }}</div>
            <div class="t-xs muted kpi-sub">{{ tarjeta.sub }}</div>
          </div>
          <div class="ico" :class="tarjeta.tono">
            <Icon :icon="tarjeta.icono" :width="22" :height="22" />
          </div>
        </div>

        <Skeleton v-if="loadingStore.dashboardCards" width="70%" height="2rem" border-radius="8px" class="kpi-valor" />
        <div v-else class="t-amt-lg num ellipsis kpi-valor" :class="tarjeta.cifra.clase" :title="tarjeta.cifra.texto">
          {{ tarjeta.cifra.texto }}
        </div>

        <div class="row kpi-delta">
          <template v-if="tarjeta.delta">
            <span class="delta" :class="tarjeta.delta.clase">
              <Icon :icon="tarjeta.delta.icono" :width="11" :height="11" />
              {{ tarjeta.delta.texto }}
            </span>
            <span class="t-xs muted ellipsis">{{ tarjeta.delta.vs }}</span>
          </template>
          <span v-else class="t-xs muted">{{ KPI_COPY.SIN_COMPARACION }}</span>
        </div>

        <span class="go"><Icon icon="ion:arrow-forward-outline" :width="18" :height="18" /></span>
      </RouterLink>

      <!-- Tasa de ahorro: aún no tiene vista propia, por eso no es un enlace -->
      <div class="card kpi rise kpi-tarjeta kpi-anillo" :style="{'--i': tarjetas.length}">
        <div class="blob" :style="{background: anillo.color}"></div>

        <div class="kpi-titulos">
          <div class="t-over ellipsis">{{ anillo.titulo }}</div>
          <div class="t-xs muted kpi-sub">{{ anillo.sub }}</div>
        </div>

        <div class="row gap-4 kpi-anillo-cuerpo">
          <!-- Sin la clase "ring" de tema.css: Tailwind tiene una utilidad "ring" que dibuja un borde -->
          <div class="kpi-ring">
            <svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
              <circle class="kpi-ring-fondo" cx="42" cy="42" r="33"></circle>
              <circle
                v-if="anillo.arco > 0"
                class="kpi-ring-arco"
                pathLength="100"
                cx="42"
                cy="42"
                r="33"
                transform="rotate(-90 42 42)"
                :style="{stroke: anillo.color, strokeDasharray: `${anillo.arco} 100`}"
              ></circle>
            </svg>
            <div class="kpi-ring-centro">
              <Skeleton v-if="loadingStore.dashboardCards" width="2.5rem" height="1.25rem" />
              <b v-else class="t-h3 num" :class="anillo.claseValor">{{ anillo.valor }}</b>
            </div>
          </div>
          <div class="t-sm muted kpi-note">{{ anillo.nota }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.kpis-tablero {
  height: auto;
  /* .tema pinta su propio fondo; aquí debe verse el del tablero */
  background: transparent;
}

.kpi-tarjeta {
  display: block;
  min-width: 0;
  color: inherit;
  text-decoration: none;
}

.kpi-tarjeta:focus-visible {
  outline: 2px solid var(--brand-strong);
  outline-offset: 2px;
}

.kpi-cabecera {
  align-items: flex-start;
  gap: 8px;
}

.kpi-titulos {
  position: relative;
  min-width: 0;
}

.kpi-sub {
  margin-top: 2px;
}

.kpi-valor {
  position: relative;
  margin-top: 14px;
}

.kpi-delta {
  position: relative;
  gap: 6px;
  min-height: 24px;
  margin-top: 8px;
  padding-right: 24px;
  min-width: 0;
}

.kpi-anillo {
  cursor: default;
}

.kpi-anillo-cuerpo {
  position: relative;
  margin-top: 6px;
}

.kpi-ring {
  position: relative;
  display: grid;
  place-items: center;
  width: 84px;
  height: 84px;
  flex: none;
}

.kpi-ring-centro {
  position: absolute;
  text-align: center;
}

.kpi-ring-fondo,
.kpi-ring-arco {
  fill: none;
  stroke-width: 10;
}

.kpi-ring-fondo {
  stroke: var(--surface-2);
}

.kpi-ring-arco {
  stroke-linecap: round;
  transition:
    stroke-dasharray var(--dur-slow) var(--ease-out),
    stroke var(--dur-base);
}

.kpi-note {
  max-width: 130px;
}

/* En pantallas angostas los montos no caben en dos columnas */
@media (max-width: 480px) {
  .kpis-tablero .g4 {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .kpi-ring-arco {
    transition: none;
  }
}
</style>
