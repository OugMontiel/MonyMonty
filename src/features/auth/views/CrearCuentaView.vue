<script setup>
/**
 * ============================================================
 * Autor: Diego Alejandro Montiel Flórez
 * Proyecto: MonyMonty
 * Descripción: Este código es propiedad intelectual de
 * Diego Alejandro Montiel Flórez. Su uso, copia o distribución
 * sin autorización está estrictamente prohibido.
 * ============================================================
 */
import {ref, reactive, computed} from "vue";
import {useRouter} from "vue-router";
import {useToast} from "primevue/usetoast";
import {Icon} from "@iconify/vue";
import {DateTime} from "luxon";

import {useAuth} from "../logic/useAuth.js";
import {useLoadingStore} from "../../../stores/contexto/loadingStore";
import {
  nombreSchema,
  apellidoSchema,
  fechaNacimientoSchema,
  generoSchema,
  emailSchema,
  claveNuevaSchema,
  confirmarClaveSchema,
  aceptaLegalSchema,
  mensajeDe,
  fechaMaximaNacimiento,
  REQUISITOS_CLAVE,
} from "../logic/validaciones.js";
import {CAMPOS_PASO, GENEROS, NIVELES_CLAVE, PASOS_REGISTRO, REGISTRO_COPY, REGISTRO_TOAST_LIFE} from "../logic/registroConstants.js";
import {enfocarCampo} from "../logic/registro.js";
import logo from "../../../assets/img/MonyMontySinFondo3.png";
import AuthSplit from "../components/AuthSplit.vue";
import PasosRegistro from "../components/PasosRegistro.vue";
import PasoPlan from "../components/PasoPlan.vue";
import MensajeError from "../components/MensajeError.vue";
import ResumenLegal from "../components/modales/ResumenLegal.vue";
import TerminosCondicionesDrawer from "../components/modales/terminosCondiciones.vue";
import PoliticaPrivacidadDrawer from "../components/modales/politicaPrivacidad.vue";

const toast = useToast();
const router = useRouter();
const {CrearUsuario} = useAuth();
const loadingStore = useLoadingStore();

const paso = ref(1);
const form = reactive({
  nombre: "",
  apellido: "",
  fechaNacimiento: "",
  genero: "",
  email: "",
  clave: "",
  confirmar: "",
  aceptaLegal: false,
  plan: "free",
});

const verClave = ref(false);
const verConfirmar = ref(false);
// Modal legal abierto: "resumen", "terminos", "privacidad" o "" (ninguno). Solo se muestra uno a la vez
const modalLegal = ref("");

// Un error se muestra al salir del campo o al intentar avanzar, no mientras se escribe por primera vez
const tocado = reactive({});
const intentado = ref(false);
// Cada intento fallido de avanzar vuelve a sacudir los errores visibles para que se note el bloqueo
const intentosFallidos = ref(0);
// El DatePicker exige un Date nativo: se convierte desde Luxon solo en este punto de salida
const fechaMaxima = DateTime.fromISO(fechaMaximaNacimiento()).toJSDate();

const reglas = {
  nombre: nombreSchema,
  apellido: apellidoSchema,
  fechaNacimiento: fechaNacimientoSchema,
  genero: generoSchema,
  email: emailSchema,
  clave: claveNuevaSchema,
  aceptaLegal: aceptaLegalSchema,
};

const loading = computed(() => loadingStore.auth);

// Cerrar el resumen no deja ningún modal; cerrar un documento completo vuelve al resumen
const resumenLegalVisible = visibilidadModal("resumen", "");
const terminosVisible = visibilidadModal("terminos", "resumen");
const privacidadVisible = visibilidadModal("privacidad", "resumen");

// El formulario guarda la fecha como ISO (YYYY-MM-DD) para validarla; el DatePicker lee y escribe Date
const fechaNacimientoPicker = computed({
  get: () => (form.fechaNacimiento ? DateTime.fromISO(form.fechaNacimiento).toJSDate() : null),
  set: (fecha) => {
    form.fechaNacimiento = fecha ? DateTime.fromJSDate(fecha).toISODate() : "";
  },
});

const nombrePila = computed(() => form.nombre.trim().split(/\s+/)[0]);
const tituloAcceso = computed(() => (nombrePila.value ? `Crea tu acceso, ${nombrePila.value}` : "Crea tu acceso"));

const emailValido = computed(() => form.email !== "" && !mensajeDe(emailSchema, form.email));
const clavesCoinciden = computed(() => form.confirmar !== "" && form.confirmar === form.clave);

// Fuerza de la clave: cuántos requisitos cumple y cuál es el siguiente por resolver
const requisitos = computed(() => REQUISITOS_CLAVE.map((r) => ({...r, ok: r.cumple(form.clave)})));
const cumplidos = computed(() => requisitos.value.filter((r) => r.ok).length);
const nivelClave = computed(() => NIVELES_CLAVE[cumplidos.value]);
const pistaClave = computed(() => requisitos.value.find((r) => !r.ok)?.pista ?? "Lista para proteger tu cuenta");

function mensaje(campo) {
  if (campo === "confirmar") return mensajeDe(confirmarClaveSchema(form.clave), form.confirmar);
  return mensajeDe(reglas[campo], form[campo]);
}

function error(campo) {
  return tocado[campo] || intentado.value ? mensaje(campo) : "";
}

function marcar(campo) {
  tocado[campo] = true;
}

function reiniciarIntentos() {
  intentado.value = false;
  intentosFallidos.value = 0;
}

function continuar() {
  intentado.value = true;
  // Se lleva a la persona al primer campo con error, en el orden del formulario
  const primerError = CAMPOS_PASO[paso.value].find((campo) => mensaje(campo));
  if (primerError) {
    intentosFallidos.value += 1;
    enfocarCampo(primerError);
    return;
  }

  reiniciarIntentos();
  paso.value += 1;
  window.scrollTo({top: 0});
}

function volver() {
  reiniciarIntentos();
  paso.value -= 1;
  window.scrollTo({top: 0});
}

/** v-model de un modal legal: visible si es el modal abierto; al cerrarse pasa a `alCerrar`. */
function visibilidadModal(nombre, alCerrar) {
  return computed({
    get: () => modalLegal.value === nombre,
    set: (abierto) => {
      if (!abierto && modalLegal.value === nombre) modalLegal.value = alCerrar;
    },
  });
}

// Sin marcar abre el resumen legal; marcada se desmarca directamente
function alPulsarAceptacion() {
  if (!form.aceptaLegal) {
    modalLegal.value = "resumen";
    return;
  }
  form.aceptaLegal = false;
  marcar("aceptaLegal");
}

function aceptarLegal() {
  form.aceptaLegal = true;
}

// Rechazar deja la casilla sin marcar y muestra por qué no se puede avanzar
function rechazarLegal() {
  form.aceptaLegal = false;
  marcar("aceptaLegal");
}

async function crearCuenta() {
  try {
    const result = await CrearUsuario({
      nombre: form.nombre.trim(),
      apellido: form.apellido.trim(),
      fechaNacimiento: DateTime.fromISO(form.fechaNacimiento).toJSDate(),
      genero: form.genero,
      email: form.email.trim(),
      password: form.clave,
      planId: form.plan,
      acceptLegal: form.aceptaLegal,
    });

    if (!result?.success) {
      toast.add({
        severity: "error",
        summary: REGISTRO_COPY.ERROR_SUMMARY,
        detail: result?.error || REGISTRO_COPY.ERROR_DETAIL,
        life: REGISTRO_TOAST_LIFE.RESULTADO,
      });
      return;
    }

    toast.add({
      severity: "success",
      summary: REGISTRO_COPY.EXITO_SUMMARY,
      detail: result.message || REGISTRO_COPY.EXITO_DETAIL,
      life: REGISTRO_TOAST_LIFE.RESULTADO,
    });
    await router.push("/");
  } catch {
    toast.add({
      severity: "error",
      summary: REGISTRO_COPY.CONEXION_SUMMARY,
      detail: REGISTRO_COPY.CONEXION_DETAIL,
      life: REGISTRO_TOAST_LIFE.CONEXION,
    });
  }
}
</script>

<template>
  <PasoPlan v-if="paso === PASOS_REGISTRO.length" v-model:plan="form.plan" :cargando="loading" @atras="volver" @crear="crearCuenta" />

  <AuthSplit v-else :info-start="paso + 1" :ancho="440" :enlaces-legales="false">
    <template #cabecera>
      <div class="row between">
        <img :src="logo" alt="MonyMonty" style="height: 40px; width: auto" />
        <router-link to="/" class="t-sm">Ya tengo cuenta</router-link>
      </div>
    </template>

    <PasosRegistro :paso="paso" />

    <!-- Paso 1 · Tus datos -->
    <template v-if="paso === 1">
      <div class="col gap-1">
        <h1 class="t-h1">Cuéntanos de ti</h1>
        <p class="muted">Con esto personalizamos consejos y lecciones. No vendemos tus datos.</p>
      </div>

      <form class="col gap-6" novalidate @submit.prevent="continuar">
        <div class="grid g2" style="gap: 16px">
          <div class="field" data-campo="nombre">
            <label for="registro-nombre">Nombre</label>
            <div class="input" :class="{'is-error': error('nombre')}">
              <input
                id="registro-nombre"
                v-model="form.nombre"
                type="text"
                autocomplete="given-name"
                placeholder="Tu nombre"
                :aria-invalid="Boolean(error('nombre'))"
                @blur="marcar('nombre')"
              />
            </div>
            <MensajeError :texto="error('nombre')" :resalto="intentosFallidos" />
          </div>

          <div class="field" data-campo="apellido">
            <label for="registro-apellido">Apellido</label>
            <div class="input" :class="{'is-error': error('apellido')}">
              <input
                id="registro-apellido"
                v-model="form.apellido"
                type="text"
                autocomplete="family-name"
                placeholder="Tu apellido"
                :aria-invalid="Boolean(error('apellido'))"
                @blur="marcar('apellido')"
              />
            </div>
            <MensajeError :texto="error('apellido')" :resalto="intentosFallidos" />
          </div>
        </div>

        <div class="field" data-campo="fechaNacimiento">
          <label for="registro-fecha">Fecha de nacimiento</label>
          <div class="input" :class="{'is-error': error('fechaNacimiento')}">
            <Icon icon="ion:calendar-outline" :width="18" :height="18" />
            <!-- @hide en vez de @blur: al abrir el calendario el input pierde el foco antes de elegir -->
            <DatePicker
              v-model="fechaNacimientoPicker"
              input-id="registro-fecha"
              class="fecha-picker"
              date-format="dd/mm/yy"
              placeholder="dd/mm/aaaa"
              :max-date="fechaMaxima"
              :invalid="Boolean(error('fechaNacimiento'))"
              @hide="marcar('fechaNacimiento')"
            />
          </div>
          <MensajeError :texto="error('fechaNacimiento')" :resalto="intentosFallidos" />
          <span v-if="!error('fechaNacimiento')" class="help">Debes ser mayor de edad para usar MonyMonty.</span>
        </div>

        <div class="field" role="radiogroup" aria-labelledby="registro-genero" data-campo="genero">
          <span id="registro-genero" class="flabel">Género</span>
          <div class="row" style="flex-wrap: wrap; gap: 8px">
            <label v-for="g in GENEROS" :key="g" class="chip" :class="{'is-on': form.genero === g}">
              <input
                v-model="form.genero"
                type="radio"
                name="registro-genero"
                :value="g"
                :aria-invalid="Boolean(error('genero'))"
                @blur="marcar('genero')"
              />
              {{ g }}
            </label>
          </div>
          <MensajeError :texto="error('genero')" :resalto="intentosFallidos" />
        </div>

        <div class="row gap-3">
          <router-link to="/" class="btn lg ghost"><Icon icon="ion:arrow-back-outline" :width="18" :height="18" />Volver</router-link>
          <button type="submit" class="btn primary lg grow">
            Continuar<Icon icon="ion:arrow-forward-outline" :width="18" :height="18" />
          </button>
        </div>
      </form>
    </template>

    <!-- Paso 2 · Acceso -->
    <template v-else>
      <div class="col gap-1">
        <h1 class="t-h1">{{ tituloAcceso }}</h1>
        <p class="muted">Usarás este correo para entrar y recuperar tu cuenta.</p>
      </div>

      <form class="col" style="gap: 20px" novalidate @submit.prevent="continuar">
        <div class="field" data-campo="email">
          <label for="registro-email">Correo electrónico</label>
          <div class="input" :class="{'is-error': error('email')}">
            <Icon icon="ion:mail-outline" :width="18" :height="18" />
            <input
              id="registro-email"
              v-model="form.email"
              type="email"
              autocomplete="email"
              placeholder="tu@correo.co"
              :aria-invalid="Boolean(error('email'))"
              @blur="marcar('email')"
            />
            <span v-if="emailValido" class="income"><Icon icon="ion:checkmark-circle-outline" :width="18" :height="18" /></span>
          </div>
          <MensajeError :texto="error('email')" :resalto="intentosFallidos" />
        </div>

        <div class="field" data-campo="clave">
          <label for="registro-clave">Contraseña</label>
          <div class="input" :class="{'is-error': error('clave')}">
            <Icon icon="ion:lock-closed-outline" :width="18" :height="18" />
            <input
              id="registro-clave"
              v-model="form.clave"
              :type="verClave ? 'text' : 'password'"
              autocomplete="new-password"
              :aria-invalid="Boolean(error('clave'))"
              @blur="marcar('clave')"
            />
            <button
              type="button"
              class="btn icon sm ghost"
              :aria-label="verClave ? 'Ocultar contraseña' : 'Mostrar contraseña'"
              :aria-pressed="verClave"
              style="margin-right: -8px"
              @click="verClave = !verClave"
            >
              <Icon :icon="verClave ? 'ion:eye-off-outline' : 'ion:eye-outline'" :width="18" :height="18" />
            </button>
          </div>
          <MensajeError :texto="error('clave')" :resalto="intentosFallidos" />

          <div v-if="form.clave" class="col gap-1" style="margin-top: 4px">
            <div class="strength" aria-hidden="true">
              <i v-for="n in 4" :key="n" :class="{on: n <= cumplidos}" :style="{animationDelay: `${(n - 1) * 0.08}s`}"></i>
            </div>
            <div class="row between t-xs">
              <b :class="nivelClave.tono">{{ nivelClave.texto }}</b>
              <span class="muted">{{ pistaClave }}</span>
            </div>
          </div>
          <div class="grid g2" style="gap: 6px 16px; margin-top: 4px">
            <span v-for="r in requisitos" :key="r.id" class="row gap-1 t-xs" :class="r.ok ? 'income' : 'muted'">
              <Icon :icon="r.ok ? 'ion:checkmark-circle-outline' : 'ion:add-circle-outline'" :width="14" :height="14" />{{ r.texto }}
            </span>
          </div>
        </div>

        <div class="field" data-campo="confirmar">
          <label for="registro-confirmar">Confirma la contraseña</label>
          <div class="input" :class="{'is-error': error('confirmar')}">
            <Icon icon="ion:lock-closed-outline" :width="18" :height="18" />
            <input
              id="registro-confirmar"
              v-model="form.confirmar"
              :type="verConfirmar ? 'text' : 'password'"
              autocomplete="new-password"
              placeholder="Repite tu contraseña"
              :aria-invalid="Boolean(error('confirmar'))"
              @blur="marcar('confirmar')"
            />
            <span v-if="clavesCoinciden" class="income"><Icon icon="ion:checkmark-circle-outline" :width="18" :height="18" /></span>
            <button
              type="button"
              class="btn icon sm ghost"
              :aria-label="verConfirmar ? 'Ocultar contraseña' : 'Mostrar contraseña'"
              :aria-pressed="verConfirmar"
              style="margin-right: -8px"
              @click="verConfirmar = !verConfirmar"
            >
              <Icon :icon="verConfirmar ? 'ion:eye-off-outline' : 'ion:eye-outline'" :width="18" :height="18" />
            </button>
          </div>
          <MensajeError :texto="error('confirmar')" :resalto="intentosFallidos" />
          <span v-if="clavesCoinciden" class="row gap-1 t-xs income">
            <Icon icon="ion:checkmark-outline" :width="12" :height="12" />Las contraseñas coinciden
          </span>
        </div>

        <div class="col gap-1" data-campo="aceptaLegal">
          <button
            type="button"
            role="checkbox"
            class="row t-sm acepta"
            :aria-checked="form.aceptaLegal"
            :aria-invalid="Boolean(error('aceptaLegal'))"
            @click="alPulsarAceptacion"
          >
            <span class="check" :class="{'is-on': form.aceptaLegal}">
              <Icon v-if="form.aceptaLegal" icon="ion:checkmark-outline" :width="14" :height="14" />
            </span>
            <span>
              Acepto los <span class="enlace">Términos y condiciones</span> y la <span class="enlace">Política de privacidad</span>.
            </span>
          </button>
          <MensajeError :texto="error('aceptaLegal')" :resalto="intentosFallidos" />
        </div>

        <div class="row gap-3">
          <button type="button" class="btn lg ghost" @click="volver">
            <Icon icon="ion:arrow-back-outline" :width="18" :height="18" />Atrás
          </button>
          <button type="submit" class="btn primary lg grow">
            Continuar<Icon icon="ion:arrow-forward-outline" :width="18" :height="18" />
          </button>
        </div>
      </form>

      <ResumenLegal
        v-model="resumenLegalVisible"
        @aceptar="aceptarLegal"
        @rechazar="rechazarLegal"
        @ver-terminos="modalLegal = 'terminos'"
        @ver-privacidad="modalLegal = 'privacidad'"
      />
      <TerminosCondicionesDrawer v-model="terminosVisible" />
      <PoliticaPrivacidadDrawer v-model="privacidadVisible" />
    </template>
  </AuthSplit>
</template>

<style scoped>
/* El DatePicker vive dentro de .input: su campo hereda el aspecto del sistema de diseño */
.fecha-picker {
  flex: 1;
  min-width: 0;
}

.fecha-picker :deep(.p-datepicker-input),
.fecha-picker :deep(.p-datepicker-input:enabled:hover),
.fecha-picker :deep(.p-datepicker-input:enabled:focus) {
  padding: 0;
  border: 0;
  background: transparent;
  box-shadow: none;
  font: inherit;
  font-size: 15px;
  color: inherit;
}

/* Casilla legal: un botón con role="checkbox"; la caja .check es solo visual */
.acepta {
  align-items: flex-start;
  padding: 0;
  border: 0;
  background: none;
  text-align: left;
  cursor: pointer;
}

.acepta .check {
  flex: none;
  margin-top: 1px;
}

.acepta:focus-visible {
  outline: none;
}

.acepta:focus-visible .check {
  outline: 2px solid var(--brand-strong);
  outline-offset: 2px;
}

.enlace {
  color: var(--brand-ink);
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
