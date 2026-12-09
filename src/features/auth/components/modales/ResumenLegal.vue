<script setup>
/**
 * Resumen legal del registro: lo esencial de los Términos y de la Política de privacidad en un solo modal.
 * Desde aquí se abre cada resumen-documento completo y se acepta o rechaza todo junto.
 */
import {ref, watch, nextTick} from "vue";
import {Icon} from "@iconify/vue";
import {ACTUALIZADO, RESUMEN_PRIVACIDAD, RESUMEN_TERMINOS} from "../../views/Const.js";
import {useBloqueoScroll} from "../../../../composables/useBloqueoScroll.js";

const visible = defineModel({type: Boolean, required: true});
const emit = defineEmits(["aceptar", "rechazar", "ver-terminos", "ver-privacidad"]);

const modal = ref(null);
useBloqueoScroll(visible);

watch(visible, async (abierto) => {
  if (!abierto) return;
  await nextTick();
  modal.value?.focus();
});

function cerrar() {
  visible.value = false;
}

function aceptar() {
  emit("aceptar");
  cerrar();
}

function rechazar() {
  emit("rechazar");
  cerrar();
}

function alTeclear(e) {
  if (e.key === "Escape") cerrar();
}
</script>

<template>
  <Teleport to="body">
    <div v-if="visible" class="tema" data-theme="light">
      <div class="overlay" @click.self="cerrar" @keydown="alTeclear">
        <div
          ref="modal"
          class="modal wide modal-legal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resumen-legal-titulo"
          tabindex="-1"
          style="outline: 0"
        >
          <div class="modal-h">
            <div class="ico brand"><Icon icon="ion:shield-checkmark-outline" :width="22" :height="22" /></div>
            <div class="grow">
              <h2 id="resumen-legal-titulo" class="t-h2">Antes de crear tu cuenta</h2>
              <p class="muted">
                Lo esencial de nuestros Términos y de nuestra Política de privacidad. Última actualización: {{ ACTUALIZADO }}.
              </p>
            </div>
            <button type="button" class="x" aria-label="Cerrar" @click="cerrar">
              <Icon icon="ion:close-outline" :width="20" :height="20" />
            </button>
          </div>

          <div class="modal-b resumen-legal-cuerpo">
            <section class="resumen-documento">
              <div class="resumen-cabecera">
                <h3 class="t-h3">Términos y condiciones</h3>
                <button type="button" class="btn sm ghost" @click="emit('ver-terminos')">
                  <Icon icon="ion:document-text-outline" :width="16" :height="16" />Ver términos
                </button>
              </div>
              <ul class="resumen-lista">
                <li v-for="punto in RESUMEN_TERMINOS" :key="punto" class="resumen-punto">
                  <Icon icon="ion:checkmark-outline" :width="16" :height="16" class="resumen-icono" />
                  <span class="muted">{{ punto }}</span>
                </li>
              </ul>
            </section>

            <hr class="resumen-separador" />

            <section class="resumen-documento">
              <div class="resumen-cabecera">
                <h3 class="t-h3">Política de privacidad</h3>
                <button type="button" class="btn sm ghost" @click="emit('ver-privacidad')">
                  <Icon icon="ion:shield-outline" :width="16" :height="16" />Ver políticas
                </button>
              </div>
              <ul class="resumen-lista">
                <li v-for="r in RESUMEN_PRIVACIDAD" :key="r.titulo" class="resumen-punto">
                  <Icon icon="ion:checkmark-outline" :width="16" :height="16" class="resumen-icono" />
                  <span class="muted"
                    ><b class="resumen-titulo-punto">{{ r.titulo }}:</b> {{ r.texto }}</span
                  >
                </li>
              </ul>
            </section>
          </div>

          <div class="modal-f" style="align-items: center">
            <span class="grow"></span>
            <button type="button" class="btn ghost" @click="rechazar">Rechazar</button>
            <button type="button" class="btn primary" @click="aceptar">
              <Icon icon="ion:checkmark-outline" :width="18" :height="18" />Aceptar todo
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
/* Estilos propios con prefijo resumen-: sin .row/.col del tema y sin chocar con clases globales
   como .punto (el puntito de 8px del sistema de diseño) */

/* El cuerpo es el que hace scroll: la cabecera y los botones de aceptar/rechazar quedan siempre visibles */
.resumen-legal-cuerpo {
  min-height: 0;
  overflow: auto;
}

.resumen-documento {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* Título a la izquierda y botón "Ver …" a la derecha; en pantallas angostas el botón baja */
.resumen-cabecera {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
}

.resumen-lista {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 0;
  padding: 0;
}

/* Ícono en su propia columna: las líneas siguientes del texto quedan alineadas con la primera */
.resumen-punto {
  display: grid;
  grid-template-columns: 16px minmax(0, 1fr);
  column-gap: 10px;
  align-items: start;
  text-align: left;
}

/* 3px centra el ícono de 16px con la primera línea de texto (interlineado de 22px) */
.resumen-icono {
  margin-top: 3px;
  color: var(--income);
}

.resumen-titulo-punto {
  color: var(--ink);
}

/* flex: none: dentro del cuerpo con scroll (columna flex) la línea se encogería hasta 0px */
.resumen-separador {
  flex: none;
  height: 1px;
  margin: 4px 0;
  border: 0;
  background: var(--line);
}
</style>
