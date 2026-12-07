<script setup>
/**
 * Barra de navegación inferior para móvil (S24).
 * Solo se muestra en pantallas de 720px o menos (regla .bottomnav de tema.css).
 */
import {ref, computed} from "vue";
import {useRoute, useRouter} from "vue-router";
import {useToast} from "primevue/usetoast";
import {Icon} from "@iconify/vue";

import CreateMovimientoModal from "../../../movimientos/components/modals/CreateMovimientoModal.vue";

import {BOTTOM_NAV_ITEMS, HEADER_COPY, HEADER_TOAST_LIFE} from "../../logic/dashBoardConstants.js";
import {dataDashBoardStore} from "../../../../stores/contexto/dataDashBoardStore";

const route = useRoute();
const router = useRouter();
const toast = useToast();
const storeData = dataDashBoardStore();

const isMovimientoModalOpen = ref(false);

// El botón "+" va en el centro: dos accesos a cada lado
const itemsIzquierda = computed(() => BOTTOM_NAV_ITEMS.slice(0, 2));
const itemsDerecha = computed(() => BOTTOM_NAV_ITEMS.slice(2));

function estaActivo(item) {
  return Boolean(item.path) && route.path.startsWith(item.path);
}

// Las secciones sin vista propia avisan "Próximamente", igual que el menú de usuario
async function irA(item) {
  if (item.path) {
    await router.push(item.path);
    return;
  }
  toast.add({
    severity: "info",
    summary: HEADER_COPY.PROXIMAMENTE_SUMMARY,
    detail: HEADER_COPY.proximamenteDetail(item.accion),
    life: HEADER_TOAST_LIFE.INFO,
  });
}
</script>

<template>
  <div class="tema barra-inferior-scope" data-theme="light">
    <nav class="bottomnav" aria-label="Navegación inferior">
      <button
        v-for="item in itemsIzquierda"
        :key="item.id"
        type="button"
        :class="{'is-on': estaActivo(item)}"
        :aria-current="estaActivo(item) ? 'page' : undefined"
        @click="irA(item)"
      >
        <Icon :icon="item.icon" :width="22" :height="22" />{{ item.title }}
      </button>

      <button type="button" class="bn-add" aria-label="Nuevo movimiento" @click="isMovimientoModalOpen = true">
        <Icon icon="ion:add-outline" :width="28" :height="28" />
      </button>

      <button
        v-for="item in itemsDerecha"
        :key="item.id"
        type="button"
        :class="{'is-on': estaActivo(item)}"
        :aria-current="estaActivo(item) ? 'page' : undefined"
        @click="irA(item)"
      >
        <Icon :icon="item.icon" :width="22" :height="22" />{{ item.title }}
      </button>
    </nav>

    <CreateMovimientoModal v-model:visible="isMovimientoModalOpen" @saved="storeData.fetchAll()" />
  </div>
</template>

<style scoped>
/* display: contents: la barra es fixed y no debe ocupar espacio en el layout */
.barra-inferior-scope {
  display: contents;
}
</style>
