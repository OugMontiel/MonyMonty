<script setup>
import {Icon} from "@iconify/vue";

import {PANTALLA_NO_COMPATIBLE} from "./PantallaNoCompatibleConstants.js";
</script>

<template>
  <section class="tema pantalla-no-compatible" data-theme="light" role="alert">
    <Icon :icon="PANTALLA_NO_COMPATIBLE.ICONO" :width="32" :height="32" class="pantalla-no-compatible-icono" />
    <h1 class="pantalla-no-compatible-titulo">{{ PANTALLA_NO_COMPATIBLE.TITULO }}</h1>
    <p class="pantalla-no-compatible-texto">{{ PANTALLA_NO_COMPATIBLE.TEXTO }}</p>
  </section>
</template>

<style>
/* Sin scoped: además de mostrar el aviso, oculta el resto de la aplicación */
.pantalla-no-compatible {
  display: none;
}

@media (max-width: 279px) {
  .app-raiz > :not(.pantalla-no-compatible),
  .p-toast {
    display: none !important;
  }

  .pantalla-no-compatible {
    position: fixed;
    inset: 0;
    z-index: 9999;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 16px;
    background: var(--bg);
    color: var(--ink);
    text-align: center;
  }

  .pantalla-no-compatible-icono {
    color: var(--brand-strong);
  }

  .pantalla-no-compatible-titulo {
    margin: 0;
    font-size: 15px;
    line-height: 20px;
    font-weight: 800;
  }

  .pantalla-no-compatible-texto {
    margin: 0;
    font-size: 12px;
    line-height: 16px;
    color: var(--ink-muted);
  }
}
</style>
