<script setup>
import {useToast} from "primevue/usetoast";
import {computed, onMounted, onBeforeUnmount, ref} from "vue";
import {useRoute} from "vue-router";
import {Icon} from "@iconify/vue";

import CreateMovimientoModal from "../../../movimientos/components/modals/CreateMovimientoModal.vue";

import {userData} from "../../logic/user.js";
import {useAuth} from "../../../auth/logic/useAuth.js";
import {USER_MENU_ITEMS, HEADER_TOAST_LIFE, HEADER_COPY} from "../../logic/dashBoardConstants.js";

import {dataDashBoardStore} from "../../../../stores/contexto/dataDashBoardStore";

defineEmits(["toggle-menu"]);

const toast = useToast();
const route = useRoute();
const {logout} = useAuth();
const {cargarUsuario, usuario} = userData();
const storeData = dataDashBoardStore();

const isLoading = ref(false);
const isUserMenuOpen = ref(false);
const isMovimientoModalOpen = ref(false);
const conScroll = ref(false);

const displayName = computed(() => {
  if (!usuario.value) return "";
  const nombre = usuario.value.nombre ?? "";
  const apellido = usuario.value.apellido ?? "";
  return `${nombre} ${apellido}`.trim();
});

const iniciales = computed(() => {
  if (!usuario.value) return "";
  const nombre = usuario.value.nombre?.[0] ?? "";
  const apellido = usuario.value.apellido?.[0] ?? "";
  return `${nombre}${apellido}`.toUpperCase();
});

const planLabel = computed(() => usuario.value?.planId || HEADER_COPY.PLAN_FALLBACK);

const toggleUserMenu = () => {
  isUserMenuOpen.value = !isUserMenuOpen.value;
};

const closeUserMenu = () => {
  isUserMenuOpen.value = false;
};

// Acciones del menú que aún no tienen vista propia
const handleMenuAction = (action) => {
  closeUserMenu();
  toast.add({
    severity: "info",
    summary: HEADER_COPY.PROXIMAMENTE_SUMMARY,
    detail: HEADER_COPY.proximamenteDetail(action),
    life: HEADER_TOAST_LIFE.INFO,
  });
};

// Atajo Ctrl/Cmd + K para abrir la búsqueda
const onBuscarShortcut = (event) => {
  if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k") return;
  event.preventDefault();
  handleMenuAction(HEADER_COPY.BUSCAR);
};

// La barra cambia de fondo en cuanto la página deja de estar arriba del todo
const alDesplazar = () => {
  conScroll.value = window.scrollY > 0;
};

// logout() limpia la sesión y redirige al Login
const handleLogout = async () => {
  closeUserMenu();
  await logout();
};

onMounted(async () => {
  window.addEventListener("keydown", onBuscarShortcut);
  window.addEventListener("scroll", alDesplazar, {passive: true});
  alDesplazar();

  // Recargar el perfil para no reutilizar datos de una sesión anterior.
  usuario.value = null;
  isLoading.value = true;
  try {
    const result = await cargarUsuario();

    if (result.success) {
      usuario.value = result.data;
    } else {
      toast.add({
        severity: "error",
        summary: HEADER_COPY.ERROR_USUARIO_SUMMARY,
        detail: result.error || HEADER_COPY.ERROR_USUARIO_DETAIL,
        life: HEADER_TOAST_LIFE.ERROR,
      });
    }
  } catch {
    toast.add({
      severity: "error",
      summary: HEADER_COPY.ERROR_CONEXION_SUMMARY,
      detail: HEADER_COPY.ERROR_CONEXION_DETAIL,
      life: HEADER_TOAST_LIFE.ERROR,
    });
  } finally {
    isLoading.value = false;
  }
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onBuscarShortcut);
  window.removeEventListener("scroll", alDesplazar);
});
</script>

<template>
  <!-- display: contents mantiene el sticky del header sin crear una caja extra -->
  <div class="tema header-scope" data-theme="light">
    <header class="barra-superior" :class="{'is-scrolled': conScroll}">
      <button type="button" class="btn icon ghost" :aria-label="HEADER_COPY.ARIA_MENU_LATERAL" @click="$emit('toggle-menu')">
        <Icon icon="ion:menu-outline" :width="22" :height="22" />
      </button>

      <!-- Título de la vista -->
      <div class="grow">
        <div v-if="route.meta.crumb" class="crumb">{{ route.meta.crumb }}</div>
        <h1 v-if="route.meta.title" class="t-h1">{{ route.meta.title }}</h1>
      </div>

      <!-- Búsqueda -->
      <button
        type="button"
        class="btn header-buscar"
        :aria-label="HEADER_COPY.BUSCAR"
        aria-keyshortcuts="Control+K"
        @click="handleMenuAction(HEADER_COPY.BUSCAR)"
      >
        <Icon icon="ion:search-outline" :width="18" :height="18" />
        <span class="grow header-buscar-texto">{{ HEADER_COPY.BUSCAR_PLACEHOLDER }}</span>
        <span class="kbd">Ctrl</span>
        <span class="kbd">K</span>
      </button>

      <!-- Notificaciones -->
      <button type="button" class="btn icon" :aria-label="HEADER_COPY.NOTIFICACIONES" @click="handleMenuAction(HEADER_COPY.NOTIFICACIONES)">
        <Icon icon="ion:notifications-outline" :width="20" :height="20" />
      </button>

      <button type="button" class="btn primary" @click="isMovimientoModalOpen = true">
        <Icon icon="ion:add-outline" :width="20" :height="20" />
        {{ HEADER_COPY.NUEVO_MOVIMIENTO }}
      </button>

      <!-- Usuario -->
      <div v-if="isLoading" class="row gap-3">
        <Skeleton shape="circle" size="2rem" />
        <Skeleton width="7rem" height="0.85rem" class="header-user-skel-texto" />
      </div>

      <div v-else class="header-user-wrap" @keydown.esc="closeUserMenu">
        <button
          type="button"
          class="header-user"
          :class="{'is-on': isUserMenuOpen}"
          aria-haspopup="menu"
          :aria-expanded="isUserMenuOpen"
          :aria-label="HEADER_COPY.ariaMenuUsuario(displayName)"
          @click="toggleUserMenu"
        >
          <span class="avatar header-user-avatar">{{ iniciales }}</span>
          <span class="t-label header-user-name">{{ displayName }}</span>
          <Icon icon="ion:chevron-down-outline" :width="16" :height="16" class="header-user-chev" />
        </button>

        <template v-if="isUserMenuOpen">
          <div class="header-menu-scrim" @click="closeUserMenu"></div>
          <div class="header-menu" role="menu" :aria-label="HEADER_COPY.ARIA_MENU_CUENTA">
            <div class="header-menu-hero">
              <span class="avatar header-menu-avatar">{{ iniciales }}</span>
              <div class="grow">
                <b class="t-h3 ellipsis header-menu-name">{{ displayName }}</b>
                <span v-if="usuario?.email" class="t-xs muted ellipsis header-menu-mail">{{ usuario.email }}</span>
              </div>
            </div>

            <div class="header-menu-plan">
              <span class="badge brand">{{ planLabel }}</span>
              <span class="t-sm muted">{{ HEADER_COPY.PLAN_ACTUAL }}</span>
            </div>

            <div class="header-menu-body">
              <button
                v-for="(item, index) in USER_MENU_ITEMS"
                :key="item.id"
                type="button"
                class="menu-item header-menu-item"
                role="menuitem"
                :style="{'--i': index}"
                @click="handleMenuAction(item.title)"
              >
                <Icon :icon="item.icon" :width="18" :height="18" class="header-menu-ico" />
                <span class="grow">
                  {{ item.title }}
                  <span class="t-xs muted header-menu-sub">{{ item.subtitle }}</span>
                </span>
              </button>

              <div class="divider header-menu-sep" role="separator"></div>

              <button type="button" class="menu-item header-menu-item danger" role="menuitem" @click="handleLogout">
                <Icon icon="ion:log-out-outline" :width="18" :height="18" />
                <span class="grow">{{ HEADER_COPY.CERRAR_SESION }}</span>
              </button>
            </div>
          </div>
        </template>
      </div>
    </header>

    <CreateMovimientoModal v-model:visible="isMovimientoModalOpen" @saved="storeData.fetchAll()" />
  </div>
</template>

<style scoped>
.header-scope {
  display: contents;
}

/* Botón de búsqueda */
.header-buscar {
  width: 220px;
  justify-content: flex-start;
  color: var(--ink-muted);
}

.header-buscar-texto {
  text-align: left;
}

/* Botón de usuario */
.header-user-wrap {
  position: relative;
  flex: none;
}

.header-user {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  height: 44px;
  padding: 0 var(--space-3) 0 var(--space-1);
  border-radius: var(--radius-pill);
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  cursor: pointer;
  transition:
    background var(--dur-fast),
    border-color var(--dur-fast),
    box-shadow var(--dur-base),
    transform var(--dur-base) var(--ease-spring);
}

.header-user:hover {
  background: var(--surface-2);
  box-shadow: var(--shadow-sm);
  transform: translateY(-1px);
}

.header-user.is-on {
  background: var(--surface-2);
  border-color: var(--brand);
  box-shadow: var(--shadow-sm);
}

.header-user:focus-visible {
  outline: 2px solid var(--brand-strong);
  outline-offset: 2px;
}

.header-user-avatar {
  width: 32px;
  height: 32px;
  font-size: var(--typography-text-label-font-size);
}

.header-user-chev {
  color: var(--ink-muted);
  transition: transform var(--dur-base) var(--ease-spring);
}

.header-user.is-on .header-user-chev {
  transform: rotate(180deg);
}

/* Menú desplegable */
.header-menu-scrim {
  position: fixed;
  inset: 0;
  z-index: 40;
}

.header-menu {
  position: absolute;
  top: calc(100% + var(--space-2));
  right: 0;
  z-index: 41;
  width: 320px;
  overflow: hidden;
  border-radius: var(--radius-lg);
  border: 1px solid var(--line);
  background: var(--surface);
  box-shadow: var(--shadow-lg);
  transform-origin: top right;
  animation: pop-in var(--dur-base) var(--ease-out) both;
}

.header-menu-hero {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4);
  background: linear-gradient(135deg, var(--brand-tint), color-mix(in srgb, var(--balance-tint) 70%, var(--surface)));
}

.header-menu-avatar {
  width: 52px;
  height: 52px;
  font-size: var(--typography-title-h3-font-size);
}

.header-menu-name,
.header-menu-mail,
.header-menu-sub {
  display: block;
}

.header-menu-plan {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin: var(--space-2) var(--space-2) 0;
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  background: var(--surface-2);
}

.header-menu-body {
  padding: var(--space-1) var(--space-2) var(--space-2);
}

.header-menu-item {
  width: 100%;
  border: 0;
  background: transparent;
  color: var(--ink);
  text-align: left;
  animation: pop-in var(--dur-base) var(--ease-out) both;
  /* Escalonado de entrada: un cuarto de --dur-fast por ítem */
  animation-delay: calc(var(--i, 0) * var(--dur-fast) / 4);
}

.header-menu-item:focus-visible {
  outline: 2px solid var(--brand-strong);
  outline-offset: -2px;
}

.header-menu-ico {
  color: var(--ink-muted);
}

.header-menu-item.danger {
  color: var(--expense);
}

/* .divider trae margen vertical de sección; dentro del menú va más compacto */
.header-menu-sep {
  flex: none;
  margin: var(--space-1);
}

/* LAY-1 · ≤ 1200px: escritorio compacto, el botón de usuario y la búsqueda quedan solo con icono */
@media (max-width: 1200px) {
  .header-user-name,
  .header-user-skel-texto {
    display: none;
  }

  .header-user {
    padding-right: var(--space-2);
  }

  .header-buscar {
    width: auto;
  }

  .header-buscar-texto,
  .header-buscar .kbd {
    display: none;
  }
}

/* LAY-1 · ≤ 720px: móvil. El botón conserva 44 px de alto (ACC-5) */
@media (max-width: 720px) {
  .header-user {
    gap: 0;
    padding: 0 var(--space-1);
  }

  .header-user-chev {
    display: none;
  }

  /* El menú no puede ser más ancho que la pantalla */
  .header-menu {
    width: calc(100vw - 2 * var(--space-3));
    max-width: 320px;
  }
}
</style>
