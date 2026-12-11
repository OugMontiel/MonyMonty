import {defineStore} from "pinia";
import {dataMovimientos, datosDe} from "@/features/dashBoard/logic/movimientos";
import {useLoadingStore} from "./loadingStore";
import {useDashboardFilters} from "./filterStore";
import {filtroPeriodoAnterior} from "@/features/dashBoard/logic/kpisTablero";
import {TABLERO_ERROR_COPY} from "@/features/dashBoard/logic/dashBoardConstants";

// ─── Defaults ────────────────────────────────────────────────────────────────
const defaultState = () => ({
  error: null,
  dataDashBoard: {
    cards: {},
    cardsAnterior: {},
    gastoSinCategorias: null,
    rankingCategorias: [],
    listaMovimientos: [],
    listaTransacciones: [],
  },
  pagination: {
    listaMovimientos: {
      totalData: 0,
      page: 1,
      limit: 4,
    },
    listaTransacciones: {
      totalData: 0,
      page: 1,
      limit: 4,
    },
  },
});

export const dataDashBoardStore = defineStore("dataDashBoardStore", {
  // ── State ──────────────────────────────────────────────────────
  state: () => defaultState(),

  // ── Getters ────────────────────────────────────────────────────
  getters: {
    hasRankingCategorias: (state) => (state.dataDashBoard?.rankingCategorias?.length ?? 0) > 0,
  },

  // ── Actions ────────────────────────────────────────────────────
  actions: {
    /**
     * Carga los totales de las tarjetas del periodo actual, el periodo anterior y el gasto sin categorías.
     */
    async fetchCards() {
      const loadingStore = useLoadingStore();
      const filterStore = useDashboardFilters();
      const {cars} = dataMovimientos();

      const anterior = filtroPeriodoAnterior(filterStore.fechaInicio, filterStore.fechaFin);
      const conCategorias = (filterStore.categorias?.length ?? 0) > 0;

      loadingStore.start("dashboardCards");
      try {
        const [actual, previo, sinCategorias] = await Promise.allSettled([
          cars(),
          anterior ? cars(anterior) : null,
          conCategorias ? cars({categorias: undefined}) : null,
        ]);
        if (actual.status === "rejected") throw actual.reason;

        this.dataDashBoard.cards = datosDe(actual) ?? {};
        this.dataDashBoard.cardsAnterior = datosDe(previo) ?? {};
        this.dataDashBoard.gastoSinCategorias = datosDe(sinCategorias)?.totalEgresado ?? null;
      } catch {
        this.error = TABLERO_ERROR_COPY.CARGA;
      } finally {
        loadingStore.stop("dashboardCards");
      }
    },

    /**
     * Carga el ranking de categorías según los filtros activos del tablero.
     */
    async fetchRankingCategorias() {
      const loadingStore = useLoadingStore();
      const {rankingCategorias} = dataMovimientos();

      loadingStore.start("categorias");
      try {
        const data = await rankingCategorias();
        this.dataDashBoard.rankingCategorias = data?.data?.data ?? [];
      } catch {
        this.error = TABLERO_ERROR_COPY.CARGA;
      } finally {
        loadingStore.stop("categorias");
      }
    },

    /**
     * Carga la página actual de movimientos estándar del tablero.
     */
    async fetchListaMovimientos() {
      const loadingStore = useLoadingStore();
      const {getAllMovimientos} = dataMovimientos();

      loadingStore.start("dashboardMovimientos");
      try {
        const data = await getAllMovimientos(this.pagination.listaMovimientos.page, this.pagination.listaMovimientos.limit, {
          tipo: "STANDARD",
        });
        this.dataDashBoard.listaMovimientos = data?.data?.data?.data ?? [];
        this.pagination.listaMovimientos.totalData = data?.data?.data?.total ?? 0;
      } catch {
        this.error = TABLERO_ERROR_COPY.CARGA;
      } finally {
        loadingStore.stop("dashboardMovimientos");
      }
    },

    /**
     * Carga la página actual de transferencias del tablero.
     */
    async fetchListaTransacciones() {
      const loadingStore = useLoadingStore();
      const {getAllMovimientos} = dataMovimientos();

      loadingStore.start("dashboardTransferencias");
      try {
        const data = await getAllMovimientos(this.pagination.listaTransacciones.page, this.pagination.listaTransacciones.limit, {
          tipo: "TRANSFERENCIA",
        });
        this.dataDashBoard.listaTransacciones = data?.data?.data?.data ?? [];
        this.pagination.listaTransacciones.totalData = data?.data?.data?.total ?? 0;
      } catch {
        this.error = TABLERO_ERROR_COPY.CARGA;
      } finally {
        loadingStore.stop("dashboardTransferencias");
      }
    },

    /**
     * Limpia el error previo y recarga en paralelo todas las secciones del tablero.
     */
    async fetchAll() {
      this.error = null;
      await Promise.all([this.fetchCards(), this.fetchRankingCategorias(), this.fetchListaMovimientos(), this.fetchListaTransacciones()]);
    },

    setPaginationListaMovimientos({page, limit}) {
      this.pagination.listaMovimientos.page = page;
      this.pagination.listaMovimientos.limit = limit;
    },

    setPaginationListaTransacciones({page, limit}) {
      this.pagination.listaTransacciones.page = page;
      this.pagination.listaTransacciones.limit = limit;
    },
  },
});
