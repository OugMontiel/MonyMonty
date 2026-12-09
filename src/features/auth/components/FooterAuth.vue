<script setup>
import {ref} from "vue";
import {DateTime} from "luxon";

import TerminosCondicionesDrawer from "./modales/terminosCondiciones.vue";
import PoliticaPrivacidadDrawer from "./modales/politicaPrivacidad.vue";

defineProps({
  // En el registro los enlaces legales ya están junto a la casilla de aceptación
  conEnlacesLegales: {type: Boolean, default: true},
});

const anioActual = DateTime.now().year;

// Los textos legales completos viven en estos dos paneles; se abren desde el pie
const showCondiciones = ref(false);
const showPrivacidad = ref(false);
</script>

<template>
  <footer class="t-xs muted row gap-4" style="flex-wrap: wrap">
    <template v-if="conEnlacesLegales">
      <button type="button" class="footer-link" @click="showCondiciones = true">Términos</button>
      <button type="button" class="footer-link" @click="showPrivacidad = true">Privacidad</button>
      <TerminosCondicionesDrawer v-model="showCondiciones" />
      <PoliticaPrivacidadDrawer v-model="showPrivacidad" />
    </template>
    <span>&copy; {{ anioActual }} MonyMonty</span>
  </footer>
</template>

<style scoped>
.footer-link {
  border: 0;
  padding: 0;
  background: none;
  font-weight: 600;
  color: var(--ink-muted);
}
.footer-link:hover {
  color: var(--ink);
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
