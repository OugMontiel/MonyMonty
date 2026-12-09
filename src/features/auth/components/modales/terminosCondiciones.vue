<script setup>
/**
 * Modal de Términos y condiciones (S07): texto completo con índice lateral y progreso de lectura.
 * La aceptación en el registro se hace desde el resumen legal (ResumenLegal.vue).
 */
import {ref, watch, nextTick, onBeforeUnmount} from "vue";
import {Icon} from "@iconify/vue";
import {ACTUALIZADO, FIN_SCROLL_MS, SECCIONES_TERMINOS as SECCIONES} from "../../views/Const.js";
import {useProgresoLectura} from "../../../../composables/useProgresoLectura.js";
import {useBloqueoScroll} from "../../../../composables/useBloqueoScroll.js";

const visible = defineModel({type: Boolean, required: true});

const cuerpo = ref(null);
const modal = ref(null);
const indice = ref(null);
const {progreso, actualizarProgreso, reiniciarProgreso} = useProgresoLectura(cuerpo);
const seccionActiva = ref(SECCIONES[0].id);
let scrollPorClickTimer = null;
useBloqueoScroll(visible);

// Al abrir: foco en el modal y progreso calculado
watch(visible, async (abierto) => {
  if (!abierto) return;
  reiniciarProgreso();
  await nextTick();
  modal.value?.focus();
  alDesplazar();
});

// El índice acompaña la lectura: la sección activa se mantiene centrada a la vista en la columna lateral
watch(seccionActiva, async () => {
  await nextTick();
  const nav = indice.value;
  const item = nav?.querySelector(".menu-item.is-on");
  if (!item) return;
  nav.scrollTo({top: item.offsetTop - (nav.clientHeight - item.offsetHeight) / 2, behavior: "smooth"});
});

function liberarScrollManual() {
  if (scrollPorClickTimer) {
    clearTimeout(scrollPorClickTimer);
    scrollPorClickTimer = null;
  }
}

// Bloquea el scroll spy hasta que pase FIN_SCROLL_MS sin eventos de scroll (fin del desplazamiento suave)
function bloquearRecalculo() {
  clearTimeout(scrollPorClickTimer);
  scrollPorClickTimer = setTimeout(() => {
    scrollPorClickTimer = null;
  }, FIN_SCROLL_MS);
}

// .legal-body es position: relative, así que offsetTop de cada sección ya es relativo al cuerpo
function seccionEnLectura(el) {
  const recorrido = el.scrollHeight - el.clientHeight;
  // La línea de lectura baja del borde superior al inferior de la vista según el avance:
  // así las últimas secciones, que nunca llegan arriba, también se activan al final
  const avance = recorrido > 0 ? el.scrollTop / recorrido : 1;
  const lineaLectura = el.scrollTop + el.clientHeight * avance;

  let activa = SECCIONES[0].id;
  for (const s of SECCIONES) {
    const nodo = el.querySelector(`#${s.id}`);
    if (nodo && nodo.offsetTop <= lineaLectura) activa = s.id;
  }
  return activa;
}

function alDesplazar() {
  actualizarProgreso();
  const el = cuerpo.value;
  if (!el) return;

  // Mientras dura el desplazamiento por clic se respeta la sección elegida
  if (scrollPorClickTimer) {
    bloquearRecalculo();
    return;
  }
  seccionActiva.value = seccionEnLectura(el);
}

function irASeccion(id) {
  seccionActiva.value = id;
  const el = cuerpo.value;
  const nodo = el?.querySelector(`#${id}`);
  if (!nodo) return;

  bloquearRecalculo();
  el.scrollTo({top: nodo.offsetTop, behavior: "smooth"});
}

function cerrar() {
  visible.value = false;
}

function alTeclear(e) {
  if (e.key === "Escape") cerrar();
}

onBeforeUnmount(liberarScrollManual);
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
          aria-labelledby="terminos-titulo"
          tabindex="-1"
          style="width: min(880px, 100%); max-height: min(780px, 100vh - 32px); outline: 0"
        >
          <div class="modal-h" style="border-bottom: 1px solid var(--line); padding-bottom: 18px">
            <div class="ico brand"><Icon icon="ion:document-text-outline" :width="22" :height="22" /></div>
            <div class="grow">
              <h2 id="terminos-titulo" class="t-h2">Términos y condiciones</h2>
              <p class="muted">Última actualización: {{ ACTUALIZADO }}</p>
            </div>
            <button type="button" class="x" aria-label="Cerrar" @click="cerrar">
              <Icon icon="ion:close-outline" :width="20" :height="20" />
            </button>
          </div>
          <div
            class="progress sm"
            style="border-radius: 0; height: 3px"
            role="progressbar"
            aria-label="Avance de lectura"
            :aria-valuenow="progreso"
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <i :style="{'--w': `${progreso}%`}"></i>
          </div>

          <div class="legal-grid">
            <nav ref="indice" class="legal-nav" aria-label="Índice">
              <div class="t-over" style="padding: 0 12px 8px">Contenido</div>
              <button
                v-for="s in SECCIONES"
                :key="s.id"
                type="button"
                class="menu-item"
                :class="{'is-on': seccionActiva === s.id}"
                :style="seccionActiva === s.id ? {color: 'var(--brand-ink)'} : {color: 'var(--ink-muted)'}"
                @click="irASeccion(s.id)"
              >
                <Icon v-if="seccionActiva === s.id" icon="ion:chevron-forward-outline" :width="16" :height="16" />{{ s.titulo }}
              </button>
            </nav>

            <div
              ref="cuerpo"
              class="legal-body"
              @wheel.passive="liberarScrollManual"
              @touchmove.passive="liberarScrollManual"
              @scroll.passive="alDesplazar"
            >
              <section v-for="s in SECCIONES" :id="s.id" :key="s.id" class="col gap-2" :class="{'legal-activa': seccionActiva === s.id}">
                <h3 class="t-h3">{{ s.titulo }}</h3>
                <p class="muted">{{ s.resumen }}</p>
                <p v-for="(linea, k) in s.lineas" :key="k" class="muted">{{ linea }}</p>
              </section>
            </div>
          </div>

          <div class="modal-f" style="align-items: center; margin-top: 0">
            <span class="grow"></span>
            <button type="button" class="btn primary" @click="cerrar">Cerrar</button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.legal-grid {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  min-height: 0;
  flex: 1;
}
/* position: relative para que offsetTop de cada ítem sea relativo al índice */
.legal-nav {
  position: relative;
  padding: 20px 16px;
  border-right: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow: auto;
}
.legal-nav .menu-item {
  border: 0;
  background: none;
  text-align: left;
  width: 100%;
}
.legal-body {
  position: relative;
  padding: 20px 28px;
  overflow: auto;
  max-height: 520px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
/* Relleno fijo en todas las secciones: resaltar una no cambia la altura del contenido ni mueve el scroll */
.legal-body section {
  padding: 16px;
  margin: 0 -16px;
  border-radius: 14px;
  transition: background var(--dur-base);
}
/* La sección que se está leyendo se resalta con un fondo suave */
.legal-body section.legal-activa {
  background: var(--brand-tint);
}

@media (max-width: 720px) {
  .legal-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .legal-nav {
    display: none;
  }
  .legal-body {
    padding: 16px 20px;
  }
}
</style>
