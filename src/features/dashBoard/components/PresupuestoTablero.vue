<script setup>
import {ref, computed, watch, onMounted} from "vue";
import {Icon} from "@iconify/vue";

// Stores
import {useDashboardFilters} from "../../../stores/contexto/filterStore";
import {dataDashBoardStore} from "../../../stores/contexto/dataDashBoardStore";

// Lógica, validaciones y constantes
import {useMovimientoOptions} from "../../movimientos/logic/OptionsMovimiento";
import {mesActual, pedirEstadoPresupuesto, guardarLimitePresupuesto, resumenPresupuesto} from "../logic/presupuestoTablero.js";
import {limitePresupuestoSchema} from "../logic/validaciones.js";
import {LOCALE_PRESUPUESTO, DIVISA_PRESUPUESTO, PRESUPUESTO_COPY as COPY} from "../logic/presupuestoConstants.js";

// Stores
const filterStore = useDashboardFilters();
const storeData = dataDashBoardStore();
const {categorias, fetchOptions} = useMovimientoOptions();

// Estado
const estado = ref(null);
const cargando = ref(true);
const fallo = ref(false);
const objetivoEdicion = ref(null);
const monto = ref(null);
const errorCampo = ref("");
const errorGuardar = ref("");
const guardando = ref(false);

// Turno de la última petición: descarta respuestas viejas si el tablero se recarga rápido
let turnoActual = 0;

const resumen = computed(() => {
  if (!estado.value) return null;
  return resumenPresupuesto({
    estado: estado.value,
    elegidas: filterStore.categorias,
    nombreDe,
    hayFiltroCuentas: filterStore.cuentas.length > 0,
  });
});

const titulo = computed(() => resumen.value?.titulo ?? COPY.tituloGeneral(mesActual()));
const editando = computed(() => objetivoEdicion.value !== null);

// El gasto del mes cambia cuando el tablero se recarga (p. ej. tras guardar un movimiento)
watch(
  () => storeData.dataDashBoard.cards,
  () => cargar()
);

const nombreDe = (id) => categorias.value.find((c) => c.value === id)?.label ?? "";

async function cargar() {
  turnoActual += 1;
  const turno = turnoActual;
  fallo.value = false;
  cargando.value = true;
  try {
    const resultado = await pedirEstadoPresupuesto();
    if (turno === turnoActual) estado.value = resultado;
  } catch {
    if (turno === turnoActual) fallo.value = true;
  } finally {
    if (turno === turnoActual) cargando.value = false;
  }
}

const empezarEdicion = (objetivo, valorActual = null) => {
  objetivoEdicion.value = objetivo;
  monto.value = valorActual;
  errorCampo.value = "";
  errorGuardar.value = "";
};

const cancelarEdicion = () => {
  objetivoEdicion.value = null;
};

const guardar = async () => {
  const validacion = limitePresupuestoSchema.safeParse(monto.value);
  if (!validacion.success) {
    errorCampo.value = validacion.error.issues[0].message;
    return;
  }
  errorCampo.value = "";
  errorGuardar.value = "";
  guardando.value = true;
  try {
    await guardarLimitePresupuesto({limite: validacion.data, categoriaId: objetivoEdicion.value.categoriaId});
    objetivoEdicion.value = null;
    await cargar();
  } catch {
    errorGuardar.value = COPY.ERROR_GUARDAR;
  } finally {
    guardando.value = false;
  }
};

onMounted(() => {
  fetchOptions();
  cargar();
});
</script>

<template>
  <div class="tema presupuesto" data-theme="light">
    <section class="card rise presupuesto-card">
      <div class="card-h">
        <h3 class="t-h3">{{ titulo }}</h3>
        <div v-if="resumen?.lleno && !editando" class="row gap-1">
          <span class="badge" :class="resumen.insignia.tono">
            <Icon :icon="resumen.insignia.icono" :width="12" :height="12" />
            {{ resumen.insignia.texto }}
          </span>
          <button
            v-if="resumen.objetivo"
            type="button"
            class="btn icon sm ghost"
            :aria-label="COPY.EDITAR"
            @click="empezarEdicion(resumen.objetivo, resumen.limiteActual)"
          >
            <Icon icon="ion:create-outline" :width="16" :height="16" />
          </button>
        </div>
      </div>

      <!-- Cargando por primera vez -->
      <div v-if="cargando && !estado" class="col">
        <Skeleton height="1rem" width="60%" />
        <Skeleton height="10px" borderRadius="999px" />
        <Skeleton height="2.75rem" borderRadius="10px" />
      </div>

      <!-- Error -->
      <div v-else-if="fallo && !estado" class="presupuesto-vacio">
        <span class="ico presupuesto-vacio-ico">
          <Icon icon="ion:cloud-offline-outline" :width="20" :height="20" />
        </span>
        <b>{{ COPY.ERROR_TITULO }}</b>
        <p class="t-sm muted">{{ COPY.ERROR_TEXTO }}</p>
        <button type="button" class="btn sm" @click="cargar">{{ COPY.REINTENTAR }}</button>
      </div>

      <!-- Definir o cambiar el límite -->
      <form v-else-if="editando" class="col presupuesto-form" novalidate @submit.prevent="guardar">
        <div class="field">
          <label for="presupuesto-limite">{{ COPY.etiquetaCampo(objetivoEdicion.nombre) }}</label>
          <div class="input" :class="{'is-error': errorCampo}">
            <Icon icon="ion:cash-outline" :width="18" :height="18" />
            <InputNumber
              v-model="monto"
              inputId="presupuesto-limite"
              mode="currency"
              :currency="DIVISA_PRESUPUESTO"
              :locale="LOCALE_PRESUPUESTO"
              :maxFractionDigits="0"
              :min="0"
              class="presupuesto-monto"
              :invalid="Boolean(errorCampo)"
              autofocus
            />
          </div>
          <span v-if="errorCampo" class="err" role="alert">{{ errorCampo }}</span>
          <span v-else class="help">{{ COPY.AYUDA_CAMPO }}</span>
        </div>
        <span v-if="errorGuardar" class="err" role="alert">{{ errorGuardar }}</span>
        <div class="row presupuesto-acciones">
          <button type="button" class="btn sm ghost" @click="cancelarEdicion">{{ COPY.CANCELAR }}</button>
          <button type="submit" class="btn sm primary" :class="{'is-loading': guardando}" :disabled="guardando">
            {{ COPY.GUARDAR }}
          </button>
        </div>
      </form>

      <!-- Con límite -->
      <template v-else-if="resumen.lleno">
        <div class="row between t-sm presupuesto-cifras">
          <span class="muted">
            {{ COPY.GASTADO }}
            <b class="num presupuesto-gastado">{{ resumen.gastado }}</b>
          </span>
          <span class="muted num">{{ resumen.limite }}</span>
        </div>
        <div class="progress">
          <i class="presupuesto-barra" :style="{'--w': resumen.ancho, '--c': resumen.color}"></i>
        </div>
        <div class="banner presupuesto-aviso" :class="resumen.aviso.tono">
          <Icon :icon="resumen.aviso.icono" :width="18" :height="18" />
          <span>{{ resumen.aviso.texto }}</span>
        </div>
      </template>

      <!-- Sin límite -->
      <div v-else class="presupuesto-vacio">
        <span class="ico presupuesto-vacio-ico">
          <Icon icon="ion:pie-chart-outline" :width="20" :height="20" />
        </span>
        <b>{{ resumen.vacio.titulo }}</b>
        <p class="t-sm muted">{{ resumen.vacio.texto }}</p>
        <button v-if="resumen.vacio.objetivo" type="button" class="btn sm primary" @click="empezarEdicion(resumen.vacio.objetivo)">
          {{ COPY.DEFINIR }}
        </button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.presupuesto {
  height: auto;
  /* .tema pinta su propio fondo; aquí debe verse el del tablero */
  background: transparent;
}

.presupuesto-card {
  min-width: 0;
}

.presupuesto-cifras {
  flex-wrap: wrap;
  gap: var(--space-1) var(--space-3);
  margin-bottom: 8px;
}

.presupuesto-gastado {
  color: var(--ink);
}

.presupuesto-barra {
  transition:
    width var(--dur-slow) var(--ease-out),
    background var(--dur-base);
}

.presupuesto-aviso {
  margin-top: 14px;
  align-items: flex-start;
}

.presupuesto-aviso svg {
  flex: none;
  margin-top: 1px;
}

.presupuesto-form {
  gap: var(--space-3);
}

/* El InputNumber de PrimeVue ocupa todo el campo del tema */
.presupuesto-monto {
  flex: 1;
  min-width: 0;
}

.presupuesto-monto :deep(input) {
  width: 100%;
  border: 0;
  padding: 0;
  background: transparent;
  box-shadow: none;
  font: inherit;
  font-size: 15px;
  color: var(--ink);
}

.presupuesto-acciones {
  justify-content: flex-end;
  gap: var(--space-2);
}

.presupuesto-vacio {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-1);
  padding: 20px 12px;
  text-align: center;
}

.presupuesto-vacio-ico {
  margin-bottom: var(--space-2);
  background: var(--surface-2);
  color: var(--ink-muted);
}

.presupuesto-vacio .btn {
  margin-top: var(--space-2);
}

@media (prefers-reduced-motion: reduce) {
  .presupuesto-barra {
    transition: none;
  }
}
</style>
