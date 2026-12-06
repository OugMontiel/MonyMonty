<script setup>
import {useRoute} from "vue-router";
import {Icon} from "@iconify/vue";

import {SECCION_EN_CONSTRUCCION_COPY} from "../logic/dashBoardConstants.js";

const route = useRoute();
</script>

<template>
  <!-- .tema aporta los tokens del sistema de diseño (tema.css) -->
  <section class="tema seccion" data-theme="light">
    <div class="seccion-ico">
      <Icon icon="ion:construct-outline" :width="28" :height="28" />
    </div>
    <span class="seccion-etiqueta">{{ SECCION_EN_CONSTRUCCION_COPY.etiqueta }}</span>
    <h1 class="seccion-titulo">{{ route.meta.title }}</h1>
    <p class="seccion-mensaje">{{ SECCION_EN_CONSTRUCCION_COPY.mensaje }}</p>
    <RouterLink to="/tablero" class="seccion-accion">
      <Icon icon="ion:grid-outline" :width="18" :height="18" />
      {{ SECCION_EN_CONSTRUCCION_COPY.accion }}
    </RouterLink>
  </section>
</template>

<style scoped>
.seccion {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  max-width: 440px;
  margin: 80px auto;
  padding: 0 16px;
  text-align: center;
  /* .tema pinta var(--bg); aquí se respeta el fondo del layout */
  background: transparent;
}

.seccion-ico {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--brand-tint);
  color: var(--brand-ink);
}

.seccion-etiqueta {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--brand-ink);
}

.seccion-titulo {
  font-size: 28px;
  line-height: 34px;
  font-weight: 800;
  color: var(--ink);
}

.seccion-mensaje {
  color: var(--ink-muted);
}

.seccion-accion {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  margin-top: 8px;
  padding: 0 18px;
  border-radius: var(--radius-md);
  background: var(--brand-strong);
  color: var(--surface);
  font-weight: 700;
  transition: box-shadow var(--dur-base) var(--ease-out);
}

.seccion-accion:hover {
  box-shadow: var(--shadow-md);
}

.seccion-accion:focus-visible {
  outline: 2px solid var(--brand-strong);
  outline-offset: 2px;
}
</style>
