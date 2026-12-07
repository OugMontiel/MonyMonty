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

const saludo = computed(() => HEADER_COPY.saludo(usuario.value?.nombre));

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
  handleMenuAction("Buscar");
};

// logout() limpia la sesión y redirige al Login
const handleLogout = async () => {
  closeUserMenu();
  await logout();
};

onMounted(async () => {
  window.addEventListener("keydown", onBuscarShortcut);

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
});
</script>

<template>
  <!-- display: contents mantiene el sticky del header sin crear una caja extra -->
  <div class="tema topbar-scope" data-theme="light">
    <header class="barra-superior">
      <button type="button" class="btn icon ghost abrir-menu" aria-label="Abrir menú lateral" @click="$emit('toggle-menu')">
        <Icon icon="ion:menu-outline" :width="22" :height="22" />
      </button>

      <!-- Título de la vista -->
      <div class="grow barra-titulo">
        <div v-if="route.meta.crumb" class="crumb solo-escritorio">{{ route.meta.crumb }}</div>
        <div class="crumb solo-movil">{{ saludo }}</div>
        <h1 v-if="route.meta.title" class="t-h1">{{ route.meta.title }}</h1>
      </div>

      <!-- Búsqueda -->
      <button type="button" class="btn buscar" aria-label="Buscar" aria-keyshortcuts="Control+K" @click="handleMenuAction('Buscar')">
        <Icon icon="ion:search-outline" :width="18" :height="18" />
        <span class="grow buscar-texto">Buscar…</span>
        <span class="kbd">Ctrl</span>
        <span class="kbd">K</span>
      </button>

      <!-- Notificaciones -->
      <button type="button" class="btn icon" aria-label="Notificaciones" @click="handleMenuAction('Notificaciones')">
        <Icon icon="ion:notifications-outline" :width="20" :height="20" />
      </button>

      <button type="button" class="btn primary" @click="isMovimientoModalOpen = true">
        <Icon icon="ion:add-outline" :width="20" :height="20" />
        Nuevo
      </button>

      <!-- Usuario -->
      <div v-if="isLoading" class="row gap-3">
        <Skeleton shape="circle" size="2rem" />
        <Skeleton width="7rem" height="0.85rem" />
      </div>

      <div v-else class="topuser-wrap" @keydown.esc="closeUserMenu">
        <button
          type="button"
          class="topuser"
          :class="{'is-on': isUserMenuOpen}"
          aria-haspopup="menu"
          :aria-expanded="isUserMenuOpen"
          :aria-label="`Menú de usuario, ${displayName}`"
          @click="toggleUserMenu"
        >
          <span class="avatar topuser-avatar">{{ iniciales }}</span>
          <span class="topuser-name">{{ displayName }}</span>
          <Icon icon="ion:chevron-down-outline" :width="16" :height="16" class="topuser-chev" />
        </button>

        <template v-if="isUserMenuOpen">
          <div class="usermenu-scrim" @click="closeUserMenu"></div>
          <div class="usermenu" role="menu" aria-label="Cuenta">
            <div class="usermenu-hero">
              <span class="avatar usermenu-avatar">{{ iniciales }}</span>
              <div class="grow">
                <b class="ellipsis usermenu-name">{{ displayName }}</b>
                <span v-if="usuario?.email" class="t-xs muted ellipsis usermenu-mail">{{ usuario.email }}</span>
              </div>
            </div>

            <div class="usermenu-plan">
              <span class="badge brand">{{ planLabel }}</span>
              <span class="t-sm muted">Tu plan actual</span>
            </div>

            <div class="usermenu-body">
              <button
                v-for="(item, index) in USER_MENU_ITEMS"
                :key="item.id"
                type="button"
                class="menu-item usermenu-item"
                role="menuitem"
                :style="{'--i': index}"
                @click="handleMenuAction(item.title)"
              >
                <Icon :icon="item.icon" :width="18" :height="18" class="usermenu-ico" />
                <span class="grow">
                  {{ item.title }}
                  <span class="usermenu-sub">{{ item.subtitle }}</span>
                </span>
              </button>

              <div class="usermenu-sep"></div>

              <button type="button" class="menu-item usermenu-item danger" role="menuitem" @click="handleLogout">
                <Icon icon="ion:log-out-outline" :width="18" :height="18" />
                <span class="grow">Cerrar sesión</span>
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
.topbar-scope {
  display: contents;
}

/* El título cede espacio a los botones: se corta con "…" en vez de empujarlos fuera de la pantalla */
.tema .barra-superior > .barra-titulo {
  min-width: 0;
}

.barra-titulo .crumb,
.barra-titulo .t-h1 {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.solo-movil {
  display: none;
}

/* Botón de búsqueda */
.buscar {
  width: 220px;
  justify-content: flex-start;
  color: var(--ink-muted);
  font-weight: 600;
}

.buscar-texto {
  text-align: left;
}

/* Botón de usuario */
.topuser-wrap {
  position: relative;
  flex: none;
}

.topuser {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 44px;
  padding: 0 12px 0 6px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition:
    background var(--dur-fast),
    box-shadow var(--dur-base),
    transform var(--dur-base) var(--ease-spring);
}

.topuser:hover {
  background: var(--surface-2);
  box-shadow: var(--shadow-sm);
  transform: translateY(-1px);
}

.topuser.is-on {
  background: var(--surface-2);
  box-shadow: 0 0 0 3px var(--brand-tint);
}

.topuser:focus-visible {
  outline: 2px solid var(--brand-strong);
  outline-offset: 2px;
}

.topuser-avatar {
  width: 32px;
  height: 32px;
  font-size: 12px;
}

.topuser-chev {
  color: var(--ink-muted);
  transition: transform var(--dur-base) var(--ease-spring);
}

.topuser.is-on .topuser-chev {
  transform: rotate(180deg);
}

/* Menú desplegable */
.usermenu-scrim {
  position: fixed;
  inset: 0;
  z-index: 40;
}

.usermenu {
  position: absolute;
  top: calc(100% + 10px);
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

.usermenu-hero {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px 16px 16px;
  background: linear-gradient(135deg, var(--brand-tint), color-mix(in srgb, var(--balance-tint) 70%, var(--surface)));
}

.usermenu-avatar {
  width: 52px;
  height: 52px;
  font-size: 17px;
  box-shadow: 0 0 0 3px var(--surface);
}

.usermenu-name {
  display: block;
  font-size: 16px;
}

.usermenu-mail {
  display: block;
}

.usermenu-plan {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 10px 10px 2px;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  background: var(--surface-2);
}

.usermenu-body {
  padding: 4px 8px 8px;
}

.usermenu-item {
  width: 100%;
  border: 0;
  background: transparent;
  color: var(--ink);
  text-align: left;
  animation: pop-in var(--dur-base) var(--ease-out) both;
  animation-delay: calc(var(--i, 0) * 30ms);
}

.usermenu-item:focus-visible {
  outline: 2px solid var(--brand-strong);
  outline-offset: -2px;
}

.usermenu-ico {
  color: var(--ink-muted);
}

.usermenu-sub {
  display: block;
  margin-top: 1px;
  font-size: 12px;
  font-weight: 500;
  color: var(--ink-muted);
}

.usermenu-item.danger {
  color: var(--expense);
}

.usermenu-sep {
  height: 1px;
  margin: 6px 4px;
  background: var(--line);
}

@media (max-width: 1100px) {
  .topuser-name {
    display: none;
  }

  .topuser {
    padding-right: 8px;
  }

  .buscar {
    width: auto;
  }

  .buscar-texto,
  .buscar .kbd {
    display: none;
  }
}

/* Móvil (S24): saludo + título pequeño, búsqueda y notificaciones como íconos y solo el avatar.
   La navegación pasa a la barra inferior, así que se oculta el botón del menú lateral */
@media (max-width: 720px) {
  .abrir-menu,
  .solo-escritorio,
  .topuser-chev {
    display: none;
  }

  .solo-movil {
    display: block;
  }

  .barra-titulo .crumb {
    font-size: 12px;
    line-height: 16px;
  }

  .tema .barra-superior .barra-titulo .t-h1 {
    font-size: 20px;
    line-height: 26px;
  }

  /* tema.css oculta en móvil los botones de texto de la barra; la búsqueda se queda como ícono */
  .tema .barra-superior > .btn.buscar {
    display: inline-flex;
    width: 42px;
    padding: 0;
    justify-content: center;
  }

  .topuser {
    height: auto;
    padding: 0;
    border: 0;
    background: transparent;
  }

  .topuser:hover {
    background: transparent;
    box-shadow: none;
  }

  .topuser-avatar {
    width: 40px;
    height: 40px;
    font-size: 13px;
    box-shadow:
      0 0 0 2px var(--surface),
      0 0 0 3px var(--line);
  }

  .usermenu {
    width: min(320px, calc(100vw - 32px));
  }
}
</style>
