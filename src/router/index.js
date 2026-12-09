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

// Lista blanca de secciones del menú lateral que se pueden renderizar: id del ítem → vista.
// Un ítem que no esté aquí no genera ruta (y el menú lo oculta). Cuando las secciones
// dependan del plan del cliente, este mapa se cruzará con la lista que entregue el backend.
const VISTAS_POR_SECCION = {
  movimientos: SeccionEnConstruccion,
  reportes: SeccionEnConstruccion,
  gastos: SeccionEnConstruccion,
  ingresos: SeccionEnConstruccion,
  cuentas: SeccionEnConstruccion,
  categorias: SeccionEnConstruccion,
};

const rutasDeSecciones = SIDEBAR_SECTIONS.flatMap((section) => section.items)
  .filter((item) => Object.hasOwn(VISTAS_POR_SECCION, item.id))
  .map((item) => ({
    path: item.path,
    name: item.id,
    component: VISTAS_POR_SECCION[item.id],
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
          // Mismo nombre que el id del ítem en SIDEBAR_SECTIONS para que el menú lo reconozca
          name: "tablero",
          component: Dashboard,
          meta: {
            crumb: "Resumen",
            title: "Mi estado actual",
          },
        },
        ...rutasDeSecciones,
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
