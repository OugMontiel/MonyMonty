<script setup>
import Toast from "primevue/toast";

import PantallaNoCompatible from "./components/PantallaNoCompatible.vue";
</script>

<template>
  <div id="app" class="app-raiz">
    <Toast />
    <!-- contenido -->
    <router-view></router-view>
    <PantallaNoCompatible />
  </div>
</template>
