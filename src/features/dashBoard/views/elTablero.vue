<script setup>
import {ref} from "vue";

import HeaderView from "../components/tablero/header.vue";
import SidebarView from "../components/tablero/sidebar.vue";
import BarraInferior from "../components/tablero/barraInferior.vue";
import FloatingMenu from "../../movimientos/components/FloatingMenu.vue";

const sidebarRef = ref(null);

const toggleSidebar = () => {
  if (sidebarRef.value) {
    sidebarRef.value.visible = !sidebarRef.value.visible;
  }
};
</script>

<template>
  <div class="flex min-h-screen relative">
    <!-- Sidebar (Left) -->
    <SidebarView ref="sidebarRef" />

    <!-- Main Column (Right) - Header + Content -->
    <div class="flex flex-col flex-1 min-w-0 transition-all duration-300">
      <!-- Header -->
      <HeaderView @toggle-menu="toggleSidebar" />

      <!-- Main Content -->
      <div class="flex flex-1 relative">
        <main class="flex-1 relative contenido-tablero">
          <router-view v-slot="{Component}">
            <keep-alive>
              <component :is="Component" />
            </keep-alive>
          </router-view>

          <!-- Floating Action Button (en móvil lo reemplaza el "+" de la barra inferior) -->
          <FloatingMenu class="menu-flotante" />
        </main>
      </div>
    </div>

    <!-- Navegación inferior, solo en móvil (S24) -->
    <BarraInferior />
  </div>
</template>

<style scoped>
@media (max-width: 720px) {
  /* Espacio para que la barra inferior fija no tape el final del contenido */
  .contenido-tablero {
    padding-bottom: 96px;
  }

  .menu-flotante {
    display: none;
  }
}
</style>
