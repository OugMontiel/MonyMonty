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
const collapsed = ref(false);
const drawerVisible = ref(false);

const toggleLabel = computed(() => (collapsed.value ? "Expandir menú" : "Colapsar menú"));
const toggleIcon = computed(() => (collapsed.value ? "ion:chevron-forward-outline" : "ion:chevron-back-outline"));

// En escritorio colapsa/expande; en móvil abre/cierra el drawer
function toggle() {
  if (isDesktop.value) {
    collapsed.value = !collapsed.value;
    return;
  }
  drawerVisible.value = !drawerVisible.value;
}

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
  <!-- Desktop Sidebar -->
  <aside v-if="isDesktop" class="mm-side" :class="{'is-collapsed': collapsed}">
    <div class="mm-side-head">
      <img v-if="collapsed" class="mm-logo-mark" :src="isotipo" alt="MonyMonty" />
      <img v-else class="mm-logo" :src="logo" alt="MonyMonty" />
      <button
        type="button"
        class="mm-side-toggle"
        :aria-label="toggleLabel"
        :aria-expanded="!collapsed"
        :title="toggleLabel"
        @click="toggle"
      >
        <Icon :icon="toggleIcon" :width="16" :height="16" />
      </button>
    </div>

    <SidebarNav :collapsed="collapsed" />
  </aside>

  <!-- Mobile Drawer -->
  <Drawer v-else v-model:visible="drawerVisible">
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
  z-index: 6;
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
  position: relative;
  display: flex;
  align-items: center;
  min-height: 48px;
}

.mm-side.is-collapsed .mm-side-head {
  justify-content: center;
}

.mm-logo {
  width: auto;
  height: 40px;
  object-fit: contain;
  object-position: left;
  margin: 2px 8px 8px;
}

.mm-logo-mark {
  width: 34px;
  height: 34px;
  object-fit: contain;
  margin: 2px auto 8px;
}

.mm-side-toggle {
  position: absolute;
  top: 50%;
  right: -31px;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  margin-top: -15px;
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

.mm-side.is-collapsed .mm-side-toggle {
  right: -27px;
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
</style>
