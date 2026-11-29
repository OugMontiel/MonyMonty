<script setup>
import {useRoute} from "vue-router";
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

const isActive = (path) => route.path.startsWith(path);
</script>

<template>
  <nav class="mm-nav" :class="{'is-collapsed': collapsed}" aria-label="Menú principal">
    <template v-for="section in SIDEBAR_SECTIONS" :key="section.id">
      <div class="mm-nav-group">{{ section.title }}</div>
      <RouterLink
        v-for="item in section.items"
        :key="item.id"
        :to="item.path"
        class="mm-nav-item"
        :class="{'is-active': isActive(item.path)}"
        :aria-current="isActive(item.path) ? 'page' : undefined"
        :title="item.title"
        :data-tip="item.title"
        @click="emit('navigate')"
      >
        <Icon :icon="item.icon" :width="20" :height="20" class="mm-nav-icon" />
        <span>{{ item.title }}</span>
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

.mm-nav-item span,
.mm-nav-group {
  animation: mm-fade-in var(--dur-base) var(--ease-out) both;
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
  animation: mm-grow-y var(--dur-slow) var(--ease-spring) both;
}

/* Colapsado: solo íconos, separadores y tooltip */
.is-collapsed .mm-nav-item {
  justify-content: center;
  padding: 0;
}

.is-collapsed .mm-nav-item span {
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

.is-collapsed .mm-nav-item:hover::after {
  content: attr(data-tip);
  position: absolute;
  left: calc(100% + 14px);
  top: 6px;
  z-index: 30;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--ink);
  color: var(--surface);
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  box-shadow: var(--shadow-md);
  pointer-events: none;
  animation: mm-pop-in var(--dur-base) var(--ease-out) both;
}

@keyframes mm-grow-y {
  from {
    transform: scaleY(0);
  }
  to {
    transform: scaleY(1);
  }
}

@keyframes mm-fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes mm-pop-in {
  from {
    opacity: 0;
    transform: translateX(-4px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
</style>
