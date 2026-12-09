<script setup>
import {useRoute, useRouter} from "vue-router";
import {Icon} from "@iconify/vue";

import {SIDEBAR_SECTIONS} from "../../logic/dashBoardConstants.js";

defineProps({
  collapsed: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["navigate"]);

const route = useRoute();
const router = useRouter();

// Solo se muestran los ítems con ruta registrada (lista blanca del router)
const seccionesVisibles = SIDEBAR_SECTIONS.map((section) => ({
  ...section,
  items: section.items.filter((item) => router.hasRoute(item.id)),
})).filter((section) => section.items.length > 0);

const isActive = (path) => route.path.startsWith(path);
</script>

<template>
  <nav class="mm-nav" :class="{'is-collapsed': collapsed}" aria-label="Menú principal">
    <template v-for="section in seccionesVisibles" :key="section.id">
      <div class="mm-nav-group">{{ section.title }}</div>
      <RouterLink
        v-for="item in section.items"
        :key="item.id"
        :to="item.path"
        class="mm-nav-item"
        :class="{'is-active': isActive(item.path)}"
        :aria-current="isActive(item.path) ? 'page' : undefined"
        :aria-label="item.title"
        @click="emit('navigate')"
      >
        <Icon :icon="item.icon" :width="20" :height="20" class="mm-nav-icon" />
        <span class="mm-nav-label">{{ item.title }}</span>
        <!-- Tooltip del sistema de diseño (.tooltip en tema.css), solo con el menú colapsado -->
        <span v-if="collapsed" class="tooltip mm-nav-tip" aria-hidden="true">{{ item.title }}</span>
      </RouterLink>
    </template>
  </nav>
</template>

<style scoped>
.mm-nav {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.mm-nav-group {
  padding: 12px 12px 6px;
  font-size: 11px;
  line-height: 16px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-muted);
}

.mm-nav-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  height: 40px;
  padding: 0 12px;
  border-radius: var(--radius-md);
  color: var(--ink-muted);
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  transition:
    background var(--dur-fast) var(--ease-out),
    color var(--dur-fast) var(--ease-out);
}

.mm-nav-label,
.mm-nav-group {
  animation: fade var(--dur-base) var(--ease-out) both;
}

.mm-nav-item:hover {
  background: var(--surface-2);
  color: var(--ink);
}

.mm-nav-item:focus-visible {
  outline: 2px solid var(--brand-strong);
  outline-offset: 2px;
}

.mm-nav-icon {
  flex: none;
  transition: transform var(--dur-base) var(--ease-spring);
}

.mm-nav-item:hover .mm-nav-icon {
  transform: translateX(2px);
}

.mm-nav-item.is-active {
  background: var(--brand-tint);
  color: var(--brand-ink);
  font-weight: 700;
}

.mm-nav-item.is-active::before {
  content: "";
  position: absolute;
  left: -16px;
  top: 9px;
  bottom: 9px;
  width: 4px;
  border-radius: 0 4px 4px 0;
  background: var(--brand);
  animation: grow-y var(--dur-slow) var(--ease-spring) both;
}

/* Colapsado: solo íconos, separadores y tooltip */
.is-collapsed .mm-nav-item {
  justify-content: center;
  padding: 0;
}

.is-collapsed .mm-nav-label {
  display: none;
}

.is-collapsed .mm-nav-group {
  height: 1px;
  padding: 0;
  margin: 10px 12px;
  background: var(--line);
  font-size: 0;
  overflow: hidden;
}

.is-collapsed .mm-nav-item.is-active::before {
  left: -12px;
}

/* Centrado verticalmente en el ítem (alto 40px) y a su derecha */
.mm-nav-tip {
  display: none;
  top: 6px;
  left: calc(100% + 14px);
  line-height: 16px;
  pointer-events: none;
}

.mm-nav-item:hover .mm-nav-tip,
.mm-nav-item:focus-visible .mm-nav-tip {
  display: block;
}
</style>
