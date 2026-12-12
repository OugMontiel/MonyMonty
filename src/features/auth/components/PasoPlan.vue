<script setup>
/**
 * Elección de plan durante el registro (consumido desde GET /plan)
 */
import {ref, computed, watch, onMounted} from "vue";
import {Icon} from "@iconify/vue";

import logo from "../../../assets/img/MonyMontySinFondo3.png";
import PasosRegistro from "./PasosRegistro.vue";
import {usePlanes} from "../../../composables/usePlanes.js";
import {PASO_PLAN_COPY} from "../logic/registroConstants.js";
import {
  normalizarPlanApi,
  extraerDivisasDisponibles,
  extraerPeriodosDisponibles,
  obtenerTarifa,
  calcularPorcentajeAhorroAnual,
  calcularFinDePrueba,
} from "../logic/registro.js";

const plan = defineModel("plan", {type: String, default: ""});
const tarifaId = defineModel("tarifaId", {type: String, default: ""});
defineProps({
  cargando: {type: Boolean, default: false},
});
defineEmits(["atras", "crear"]);

const {obtenerPlanes} = usePlanes();
const planes = ref([]);
const cargandoPlanes = ref(true);
const errorPlanes = ref("");
const periodo = ref("");
const divisa = ref("");

const divisasDisponibles = computed(() => extraerDivisasDisponibles(planes.value));
const periodosBase = computed(() => extraerPeriodosDisponibles(planes.value));
const porcentajeAhorroAnual = computed(() => calcularPorcentajeAhorroAnual(planes.value, divisa.value));

const opcionesPeriodo = computed(() =>
  periodosBase.value.map((item) => {
    if (item.id === "ANUAL" && porcentajeAhorroAnual.value > 0) {
      return {...item, etiqueta: `${item.etiqueta} · ahorra ${porcentajeAhorroAnual.value} %`};
    }
    return item;
  })
);

const indicePeriodo = computed(() =>
  Math.max(
    0,
    opcionesPeriodo.value.findIndex((p) => p.id === periodo.value)
  )
);
const indiceDivisa = computed(() =>
  Math.max(
    0,
    divisasDisponibles.value.findIndex((d) => d.codigoIso === divisa.value)
  )
);

const maxDiasPrueba = computed(() => {
  const dias = planes.value.filter((p) => !p.gratis && p.diasPrueba > 0).map((p) => p.diasPrueba);
  return dias.length > 0 ? Math.max(...dias) : 0;
});

const tarjetas = computed(() =>
  planes.value.map((p) => ({
    ...p,
    ...obtenerTarifa(p, {periodo: periodo.value, divisa: divisa.value}),
    activo: p.id === plan.value,
  }))
);

const elegido = computed(() => tarjetas.value.find((p) => p.id === plan.value) || null);
const puedeContinuar = computed(() => Boolean(elegido.value) && !cargandoPlanes.value && !errorPlanes.value);

const textoBoton = computed(() => {
  if (!elegido.value || elegido.value.gratis) return PASO_PLAN_COPY.botonGratis;
  return PASO_PLAN_COPY.botonPrueba(elegido.value.nombre, elegido.value.diasPrueba);
});

const textoInfo = computed(() => {
  if (!elegido.value || elegido.value.gratis) return PASO_PLAN_COPY.infoGratis;
  if (elegido.value.diasPrueba > 0) {
    return PASO_PLAN_COPY.infoPrueba(calcularFinDePrueba(elegido.value.diasPrueba));
  }
  return PASO_PLAN_COPY.infoPagoDirecto;
});

watch(
  elegido,
  (tarjetaActual) => {
    tarifaId.value = tarjetaActual?.tarifaId || "";
  },
  {immediate: true}
);

function inicializarSelecciones(lista) {
  const periodos = extraerPeriodosDisponibles(lista);
  const divisas = extraerDivisasDisponibles(lista);

  if (!periodos.some((p) => p.id === periodo.value)) {
    periodo.value = periodos[0]?.id || "";
  }
  if (!divisas.some((d) => d.codigoIso === divisa.value)) {
    divisa.value = divisas[0]?.codigoIso || "";
  }
  if (lista.length === 0) {
    plan.value = "";
    return;
  }
  if (lista.some((p) => p.id === plan.value)) return;

  const planGratis = lista.find((p) => p.gratis);
  plan.value = (planGratis || lista[0]).id;
}

async function cargarPlanes() {
  cargandoPlanes.value = true;
  errorPlanes.value = "";

  const resultado = await obtenerPlanes();
  if (!resultado.success) {
    planes.value = [];
    errorPlanes.value = resultado.error || PASO_PLAN_COPY.errorPlanes;
    cargandoPlanes.value = false;
    return;
  }

  planes.value = resultado.data.map(normalizarPlanApi);
  inicializarSelecciones(planes.value);
  cargandoPlanes.value = false;
}

onMounted(async () => {
  await cargarPlanes();
});
</script>

<template>
  <div class="tema" data-theme="light">
    <div class="paso-plan">
      <div class="row between paso-plan-ancho">
        <img :src="logo" alt="MonyMonty" class="paso-plan-logo" />
        <div class="paso-plan-pasos">
          <PasosRegistro :paso="3" />
        </div>
      </div>

      <div class="col gap-2 rise paso-plan-cabecera">
        <h1 class="t-h1">Elige cómo quieres empezar</h1>
        <p class="muted">
          Empezar en Gratis no cuesta nada.
          <template v-if="maxDiasPrueba > 0">
            Si eliges un plan de pago, lo pruebas hasta
            <b class="paso-plan-destacado">{{ maxDiasPrueba }} días gratis</b> y decides antes de pagar.
          </template>
        </p>

        <div v-if="opcionesPeriodo.length > 1 || divisasDisponibles.length > 1" class="paso-plan-controles">
          <div
            v-if="opcionesPeriodo.length > 1"
            class="segmentado"
            role="group"
            aria-label="Periodo de cobro"
            :style="{'--n': opcionesPeriodo.length, '--on': indicePeriodo}"
          >
            <i class="thumb"></i>
            <button
              v-for="p in opcionesPeriodo"
              :key="p.id"
              type="button"
              :class="{'is-on': p.id === periodo}"
              :aria-pressed="p.id === periodo"
              @click="periodo = p.id"
            >
              {{ p.etiqueta }}
            </button>
          </div>

          <div
            v-if="divisasDisponibles.length > 1"
            class="segmentado"
            role="group"
            aria-label="Moneda de los precios"
            :style="{'--n': divisasDisponibles.length, '--on': indiceDivisa}"
          >
            <i class="thumb"></i>
            <button
              v-for="d in divisasDisponibles"
              :key="d.codigoIso"
              type="button"
              :class="{'is-on': d.codigoIso === divisa}"
              :aria-pressed="d.codigoIso === divisa"
              :aria-label="d.nombreDivisa"
              @click="divisa = d.codigoIso"
            >
              {{ d.codigoIso }}
            </button>
          </div>
        </div>
      </div>

      <div v-if="cargandoPlanes" class="banner info paso-plan-ancho" role="status" aria-live="polite">
        <Icon icon="ion:sync-outline" :width="18" :height="18" />
        <span class="t-sm">{{ PASO_PLAN_COPY.cargandoPlanes }}</span>
      </div>

      <div v-else-if="errorPlanes" class="banner expense paso-plan-ancho paso-plan-estado" role="alert">
        <div class="row gap-2">
          <Icon icon="ion:alert-circle-outline" :width="18" :height="18" />
          <span class="t-sm">{{ errorPlanes }}</span>
        </div>
        <button type="button" class="btn sm ghost" @click="cargarPlanes">
          <Icon icon="ion:refresh-outline" :width="16" :height="16" />{{ PASO_PLAN_COPY.reintentar }}
        </button>
      </div>

      <div v-else-if="tarjetas.length === 0" class="banner info paso-plan-ancho paso-plan-estado" role="status">
        <div class="row gap-2">
          <Icon icon="ion:information-circle-outline" :width="18" :height="18" />
          <span class="t-sm">{{ PASO_PLAN_COPY.sinPlanes }}</span>
        </div>
        <button type="button" class="btn sm ghost" @click="cargarPlanes">
          <Icon icon="ion:refresh-outline" :width="16" :height="16" />{{ PASO_PLAN_COPY.reintentar }}
        </button>
      </div>

      <template v-else>
        <div class="paso-plan-planes" role="radiogroup" aria-label="Planes disponibles">
          <button
            v-for="(p, k) in tarjetas"
            :key="p.id"
            type="button"
            role="radio"
            class="plan rise"
            :class="{'is-on': p.activo}"
            :aria-checked="p.activo"
            :style="{'--i': k + 1}"
            @click="plan = p.id"
          >
            <span v-if="p.insignia" class="badge paso-plan-insignia" :class="p.insigniaTono">{{ p.insignia }}</span>
            <span class="row between">
              <span class="ico sm" :class="p.tono"><Icon :icon="p.icono" :width="18" :height="18" /></span>
              <span class="radio" :class="{'is-on': p.activo}"></span>
            </span>
            <span class="t-h2 paso-plan-bloque paso-plan-nombre">{{ p.nombre }}</span>
            <span class="row gap-1 paso-plan-precio">
              <span class="t-amt-lg">{{ p.precio }}</span>
              <span class="t-sm muted">{{ p.cadencia }}</span>
            </span>
            <span class="t-xs muted paso-plan-bloque paso-plan-nota">{{ p.nota }}</span>
            <span class="t-sm muted paso-plan-bloque paso-plan-descripcion">{{ p.descripcion }}</span>
            <hr class="divider" />
            <span class="col gap-2 t-sm">
              <span v-for="c in p.caracteristicas" :key="c" class="row gap-2 paso-plan-item">
                <span class="income paso-plan-check"><Icon icon="ion:checkmark-outline" :width="16" :height="16" /></span>{{ c }}
              </span>
            </span>
          </button>
        </div>

        <div class="banner info rise paso-plan-ancho" :style="{'--i': tarjetas.length + 1}">
          <Icon icon="ion:information-circle-outline" :width="18" :height="18" />
          <span class="t-sm">{{ textoInfo }}</span>
        </div>
      </template>

      <div class="row gap-3 paso-plan-ancho paso-plan-acciones">
        <button type="button" class="btn lg ghost" :disabled="cargando" @click="$emit('atras')">
          <Icon icon="ion:arrow-back-outline" :width="18" :height="18" />Atrás
        </button>
        <button
          type="button"
          class="btn primary lg"
          :class="{'is-loading': cargando}"
          :disabled="cargando || !puedeContinuar"
          @click="$emit('crear')"
        >
          {{ textoBoton }}<Icon icon="ion:arrow-forward-outline" :width="18" :height="18" />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.paso-plan {
  min-height: 100vh;
  min-height: 100dvh;
  padding: var(--space-8) var(--space-6) var(--space-12);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-6);
}

/* Ancho para tres tarjetas de plan lado a lado */
.paso-plan-ancho {
  width: 100%;
  max-width: 1000px;
}

.paso-plan-logo {
  height: calc(var(--space-8) + var(--space-2));
  width: auto;
}

.paso-plan-pasos {
  width: 280px;
  max-width: 50%;
}

.paso-plan-cabecera {
  text-align: center;
  align-items: center;
  max-width: 660px;
}

.paso-plan-destacado {
  color: var(--ink);
}

.paso-plan-controles {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-2);
}

.paso-plan-estado {
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.paso-plan-planes {
  width: 100%;
  max-width: 1000px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--space-5);
}

/* El plan es un <button>: se reinician sus estilos para que se lea como tarjeta */
.paso-plan-planes .plan {
  display: block;
  text-align: left;
  font: inherit;
  color: inherit;
}

.paso-plan-bloque {
  display: block;
}

.paso-plan-nombre {
  margin-top: var(--space-4);
}

.paso-plan-precio {
  align-items: baseline;
  margin: var(--space-2) 0 var(--space-1);
}

.paso-plan-nota {
  min-height: var(--space-4);
}

.paso-plan-descripcion {
  margin-top: var(--space-2);
  min-height: calc(var(--space-8) + var(--space-2));
}

.paso-plan-item {
  align-items: flex-start;
}

.paso-plan-check {
  flex: none;
}

.paso-plan-insignia {
  position: absolute;
  top: calc(var(--space-3) * -1);
  left: var(--space-5);
  box-shadow: var(--shadow-sm);
}

.paso-plan-acciones {
  justify-content: flex-end;
}

.ico.neutro {
  background: var(--surface-2);
  color: var(--ink);
}
</style>
