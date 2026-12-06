<script setup>
import {ref, computed, onMounted, onBeforeUnmount} from "vue";
import {Icon} from "@iconify/vue";

import SidebarNav from "./sidebarNav.vue";
import {SIDEBAR_BREAKPOINT} from "../../logic/dashBoardConstants.js";

import logo from "../../../../assets/img/MonyMontySinFondo3.png";
import isotipo from "../../../../assets/img/MonyMontyIsotipo.png";

defineExpose({toggle});

const mediaQuery = window.matchMedia(SIDEBAR_BREAKPOINT);
const isDesktop = ref(mediaQuery.matches);
// collapsed controla el ancho; compact controla el contenido (textos y logo)
const collapsed = ref(false);
const compact = ref(false);
const drawerVisible = ref(false);

const toggleLabel = computed(() => (collapsed.value ? "Expandir menú" : "Colapsar menú"));
const toggleIcon = computed(() => (collapsed.value ? "ion:chevron-forward-outline" : "ion:chevron-back-outline"));

// En escritorio colapsa/expande; en móvil abre/cierra el drawer
function toggle() {
  if (!isDesktop.value) {
    drawerVisible.value = !drawerVisible.value;
    return;
  }
  collapsed.value = !collapsed.value;
  // Al colapsar, el contenido se oculta de inmediato; al expandir espera a que termine el ancho
  if (collapsed.value) {
    compact.value = true;
  }
}

const onSideTransitionEnd = (event) => {
  if (event.target !== event.currentTarget || event.propertyName !== "width") return;
  compact.value = collapsed.value;
};

const closeDrawer = () => {
  drawerVisible.value = false;
};

const syncScreenSize = () => {
  isDesktop.value = mediaQuery.matches;
};

onMounted(() => {
  mediaQuery.addEventListener("change", syncScreenSize);
});

onBeforeUnmount(() => {
  mediaQuery.removeEventListener("change", syncScreenSize);
});
</script>

<template>
  <!-- Desktop Sidebar: .tema aporta los tokens del sistema de diseño (tema.css) -->
  <aside
    v-if="isDesktop"
    class="tema mm-side"
    data-theme="light"
    :class="{'is-collapsed': collapsed, 'is-compact': compact}"
    @transitionend="onSideTransitionEnd"
  >
    <div class="mm-side-head">
      <img v-if="compact" class="mm-logo-mark" :src="isotipo" alt="MonyMonty" />
      <img v-else class="mm-logo" :src="logo" alt="MonyMonty" />
      <button type="button" class="mm-side-toggle" :aria-label="toggleLabel" :aria-expanded="!collapsed" @click="toggle">
        <Icon :icon="toggleIcon" :width="16" :height="16" />
      </button>
      <!-- Tooltip del sistema de diseño (.tooltip en tema.css); hermano del botón para que no herede su scale -->
      <span class="tooltip mm-side-tip" aria-hidden="true">{{ toggleLabel }}</span>
    </div>

    <SidebarNav :collapsed="compact" />
  </aside>

  <!-- Mobile Drawer -->
  <Drawer v-else v-model:visible="drawerVisible" class="tema" data-theme="light">
    <template #header>
      <img class="mm-logo" :src="logo" alt="MonyMonty" />
    </template>

    <SidebarNav @navigate="closeDrawer" />
  </Drawer>
</template>

<style scoped>
.mm-side {
  position: sticky;
  top: 0;
  /* Por encima del header (z-30) para que el botón de colapsar no quede tapado */
  z-index: 40;
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 252px;
  height: 100vh;
  padding: 20px 16px;
  background: var(--surface);
  border-right: 1px solid var(--line);
  transition:
    width var(--dur-slow) var(--ease-in-out),
    padding var(--dur-slow) var(--ease-in-out);
}

.mm-side.is-collapsed {
  width: 84px;
  padding-left: 12px;
  padding-right: 12px;
}

.mm-side-head {
  display: flex;
  align-items: center;
  min-height: 48px;
}

.mm-side.is-compact .mm-side-head {
  justify-content: center;
}

.mm-logo {
  width: auto;
  height: 40px;
  object-fit: contain;
  object-position: left;
  margin: 2px 8px 8px;
  animation: fade var(--dur-base) var(--ease-out) both;
}

.mm-logo-mark {
  width: 34px;
  height: 34px;
  object-fit: contain;
  margin: 2px auto 8px;
  animation: fade var(--dur-base) var(--ease-out) both;
}

.mm-side-toggle {
  /* Anclado al borde del aside: centrado sobre la línea divisoria y alineado con el logo */
  position: absolute;
  top: 29px;
  right: -15px;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: var(--surface);
  color: var(--ink-muted);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition:
    background var(--dur-fast),
    color var(--dur-fast),
    transform var(--dur-base) var(--ease-spring),
    box-shadow var(--dur-base);
}

.mm-side-toggle:hover {
  background: var(--brand-tint);
  color: var(--brand-ink);
  transform: scale(1.1);
  box-shadow: var(--shadow-md);
}

.mm-side-toggle:focus-visible {
  outline: 2px solid var(--brand-strong);
  outline-offset: 2px;
}

/* Alineado verticalmente con el botón (top 29px, alto 30px) y a su derecha */
.mm-side-tip {
  display: none;
  top: 29px;
  left: calc(100% + 25px);
  line-height: 18px;
  pointer-events: none;
}

.mm-side-toggle:hover + .mm-side-tip,
.mm-side-toggle:focus-visible + .mm-side-tip {
  display: block;
}
</style>
