import {createRouter, createWebHistory} from "vue-router";
import {useAuthStore} from "../stores/autenticacion/authStore";

import login from "../features/auth/views/LoginView.vue";
import crearCuentaNueva from "../features/auth/views/CrearCuentaView.vue";
import recuperarCuentaCliente from "../features/auth/views/RecuperarCuentaView.vue";
import CambioDeClave from "../features/auth/views/CambioDeClave.vue";

// layaut
import elTablero from "../features/dashBoard/views/elTablero.vue";

//rutas base
import Dashboard from "../features/dashBoard/views/Dashboard.vue";
import SeccionEnConstruccion from "../features/dashBoard/views/SeccionEnConstruccion.vue";

import {SIDEBAR_SECTIONS} from "../features/dashBoard/logic/dashBoardConstants.js";

// Secciones del menú lateral que aún no tienen vista propia
const seccionesEnConstruccion = SIDEBAR_SECTIONS.flatMap((section) => section.items)
  .filter((item) => item.path !== "/tablero")
  .map((item) => ({
    path: item.path,
    name: item.id,
    component: SeccionEnConstruccion,
    meta: {title: item.title},
  }));

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    /**
     *  Rutas públicas
     *
     * */
    {
      path: "/",
      name: "Login",
      component: login,
      meta: {requiresAuth: false},
    },
    {
      path: "/crearCuenta",
      name: "CrearCuenta",
      component: crearCuentaNueva,
      meta: {requiresAuth: false},
    },
    {
      path: "/recuperarCuenta",
      name: "RecuperarCuenta",
      component: recuperarCuentaCliente,
      meta: {requiresAuth: false},
    },
    {
      path: "/resetPassword",
      name: "resetPassword",
      component: CambioDeClave,
      meta: {requiresAuth: false},
    },

    // Ruta 404
    {
      path: "/:pathMatch(.*)*",
      name: "NotFound",
      redirect: "/",
      meta: {requiresAuth: false},
    },

    /**
     *  Rutas protegidas
     *
     * */
    // Vistas de inicio: El tablero
    {
      path: "/tablero",
      name: "HomeTablero",
      component: elTablero,
      meta: {requiresAuth: true},
      children: [
        {
          path: "",
          name: "DashboardView",
          component: Dashboard,
        },
        ...seccionesEnConstruccion,
      ],
    },
  ],
});

// Guard de navegación optimizado
router.beforeEach(async (to, from) => {
  const authStore = useAuthStore();

  // Verificar si la ruta necesita autenticación (por defeczto sí)
  const requiresAuth = to.meta.requiresAuth !== false;

  if (requiresAuth && !authStore.isAuthenticated) {
    return {name: "Login"};
  }

  if (to.name === "Login" && authStore.isAuthenticated) {
    return {name: "HomeTablero"};
  }
});

export default router;
