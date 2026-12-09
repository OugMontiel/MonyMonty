<script setup>
import {onMounted, ref} from "vue";
import {useRoute} from "vue-router";
import {DateTime} from "luxon";

import TerminosCondicionesDrawer from "./modales/terminosCondiciones.vue";
import PoliticaPrivacidadDrawer from "./modales/politicaPrivacidad.vue";
import {PARAM_LEGAL} from "../views/Const.js";

defineProps({
  // En el registro los enlaces legales ya están junto a la casilla de aceptación
  conEnlacesLegales: {type: Boolean, default: true},
});

const route = useRoute();

// Los textos legales completos viven en estos dos paneles; se abren desde el pie
const showCondiciones = ref(false);
const showPrivacidad = ref(false);

const anioActual = DateTime.now().year;

// Enlaces externos (landing) llegan con ?legal=terminos | ?legal=privacidad.
// Se abren tras montar para que el watch de cada modal bloquee el scroll y tome el foco.
onMounted(() => {
  showCondiciones.value = route.query.legal === PARAM_LEGAL.terminos;
  showPrivacidad.value = route.query.legal === PARAM_LEGAL.privacidad;
});
</script>

<template>
  <footer class="t-xs muted row gap-4 footer-auth">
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
.footer-auth {
  flex-wrap: wrap;
}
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
