<script setup>
import {computed, ref} from "vue";
import {Icon} from "@iconify/vue";

import {FILTROS_TABLERO_COPY} from "../logic/dashBoardConstants.js";

const props = defineProps({
  // Textos del grupo: FILTROS_TABLERO_COPY.CUENTAS o FILTROS_TABLERO_COPY.CATEGORIAS
  copy: {type: Object, required: true},
  // [{id, nombre, icono, color}]
  opciones: {type: Array, default: () => []},
});
const seleccion = defineModel({type: Array, default: () => []});

const abierto = ref(false);

const elegidas = computed(() => new Set(seleccion.value));

const etiqueta = computed(() => {
  const total = seleccion.value.length;
  if (total === 0) return props.copy.TODAS;
  if (total > 1) return `${total} ${props.copy.PLURAL}`;
  return props.opciones.find((o) => o.id === seleccion.value[0])?.nombre ?? props.copy.TODAS;
});

const alternarAbierto = () => {
  abierto.value = !abierto.value;
};

const cerrar = () => {
  abierto.value = false;
};

const alternarOpcion = (id) => {
  seleccion.value = elegidas.value.has(id) ? seleccion.value.filter((x) => x !== id) : [...seleccion.value, id];
};

const limpiar = () => {
  seleccion.value = [];
};
</script>

<template>
  <div class="filtro-dd" @keydown.esc="cerrar">
    <button
      type="button"
      class="chip filtro-dd-boton"
      :class="{'is-on': seleccion.length > 0}"
      aria-haspopup="listbox"
      :aria-expanded="abierto"
      @click="alternarAbierto"
    >
      <Icon :icon="copy.ICONO" :width="16" :height="16" />
      <span class="ellipsis">{{ etiqueta }}</span>
      <Icon icon="ion:chevron-down-outline" :width="14" :height="14" class="filtro-dd-chev" />
    </button>

    <template v-if="abierto">
      <div class="filtro-dd-scrim" @click="cerrar"></div>
      <div class="popover filtro-dd-pop" role="listbox" aria-multiselectable="true" :aria-label="copy.TITULO">
        <div class="t-over filtro-dd-titulo">{{ copy.TITULO }}</div>

        <div class="filtro-dd-lista">
          <button
            v-for="opcion in opciones"
            :key="opcion.id"
            type="button"
            class="menu-item filtro-dd-opcion"
            role="option"
            :aria-selected="elegidas.has(opcion.id)"
            @click="alternarOpcion(opcion.id)"
          >
            <span class="check" :class="{'is-on': elegidas.has(opcion.id)}">
              <Icon v-if="elegidas.has(opcion.id)" icon="ion:checkmark-outline" :width="14" :height="14" />
            </span>
            <span class="ico sm cat filtro-dd-ico" :style="{background: opcion.color}">
              <Icon :icon="opcion.icono" :width="15" :height="15" />
            </span>
            <span class="grow ellipsis">{{ opcion.nombre }}</span>
          </button>

          <p v-if="opciones.length === 0" class="t-sm muted filtro-dd-vacio">{{ copy.VACIO }}</p>
        </div>

        <div class="filtro-dd-pie">
          <button type="button" class="btn sm ghost" @click="limpiar">{{ FILTROS_TABLERO_COPY.LIMPIAR_LISTA }}</button>
          <button type="button" class="btn sm primary" @click="cerrar">{{ FILTROS_TABLERO_COPY.LISTO }}</button>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.filtro-dd {
  position: relative;
  min-width: 0;
}

.filtro-dd-boton {
  max-width: 100%;
  font: inherit;
  font-size: 13px;
  font-weight: 700;
}

.filtro-dd-chev {
  flex: none;
  transition: transform var(--dur-base) var(--ease-spring);
}

.filtro-dd-boton[aria-expanded="true"] .filtro-dd-chev {
  transform: rotate(180deg);
}

.filtro-dd-scrim {
  position: fixed;
  inset: 0;
  z-index: 20;
}

.filtro-dd-pop {
  left: 0;
  top: calc(100% + 8px);
  z-index: 21;
  width: min(320px, calc(100vw - 32px));
  padding: 6px;
  transform-origin: top left;
}

.filtro-dd-titulo {
  padding: 6px 10px 8px;
}

/* En pantallas bajas la lista se acorta para que "Listo" siga a la vista */
.filtro-dd-lista {
  max-height: min(320px, 40vh);
  overflow-y: auto;
}

.filtro-dd-opcion {
  width: 100%;
  padding: 8px 10px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-weight: 700;
  text-align: left;
}

.filtro-dd-opcion:focus-visible,
.filtro-dd-boton:focus-visible {
  outline: 2px solid var(--brand-strong);
  outline-offset: 1px;
}

.filtro-dd-ico {
  width: 30px;
  height: 30px;
}

.filtro-dd-vacio {
  margin: 0;
  padding: 8px 10px;
}

.filtro-dd-pie {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  margin-top: 6px;
  padding: 8px 6px 4px;
  border-top: 1px solid var(--line);
}

/* En móvil el panel se abre anclado abajo, a todo el ancho, para que siempre quepa */
@media (max-width: 720px) {
  .filtro-dd-pop {
    position: fixed;
    top: auto;
    left: 16px;
    right: 16px;
    bottom: 16px;
    width: auto;
    transform-origin: bottom center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .filtro-dd-pop {
    animation: none;
  }
}
</style>
