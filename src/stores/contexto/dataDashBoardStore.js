import {defineStore} from "pinia";
import {dataMovimientos} from "@/features/dashBoard/logic/movimientos";
import {useLoadingStore} from "./loadingStore";
import {useDashboardFilters} from "./filterStore";
import {periodoDelRango, rangoAnterior} from "@/features/dashBoard/logic/kpisTablero";

// ─── Defaults ────────────────────────────────────────────────────────────────
const defaultState = () => ({
  dataDashBoard: {
    cards: [],
    // Mismos totales del periodo anterior, para la comparación de las tarjetas
    cardsAnterior: {},
    // Gasto del periodo sin el filtro de categorías: base del "peso" de una categoría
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
    hasRankingCategorias: (state) => state.dataDashBoard.rankingCategorias.length > 0,
  },

  // ── Actions ────────────────────────────────────────────────────
  actions: {
    async fetchCards() {
      const loadingStore = useLoadingStore();
      const filterStore = useDashboardFilters();
      const {cars} = dataMovimientos();

      // La API recibe fechas JS: la conversión desde Luxon ocurre aquí
      const [inicioPrevio, finPrevio] = rangoAnterior(periodoDelRango(filterStore.fechaInicio, filterStore.fechaFin));
      const anterior = {fechaInicio: inicioPrevio.toJSDate(), fechaFin: finPrevio.toJSDate()};
      const conCategorias = filterStore.categorias.length > 0;

      loadingStore.start("dashboardCards");
      try {
        const [actual, previo, sinCategorias] = await Promise.all([
          cars(),
          cars(anterior),
          conCategorias ? cars({categorias: undefined}) : null,
        ]);
        this.dataDashBoard.cards = actual.data.data;
        this.dataDashBoard.cardsAnterior = previo.data.data;
        this.dataDashBoard.gastoSinCategorias = sinCategorias?.data.data.totalEgresado ?? null;
      } finally {
        loadingStore.stop("dashboardCards");
      }
    },

    async fetchRankingCategorias() {
      const loadingStore = useLoadingStore();
      const {rankingCategorias} = dataMovimientos();

      loadingStore.start("categorias");
      const data = await rankingCategorias();
      this.dataDashBoard.rankingCategorias = data.data.data;
      loadingStore.stop("categorias");
    },

    async fetchListaMovimientos() {
      const loadingStore = useLoadingStore();
      const {getAllMovimientos} = dataMovimientos();

      loadingStore.start("dashboardMovimientos");
      const data = await getAllMovimientos(this.pagination.listaMovimientos.page, this.pagination.listaMovimientos.limit, {
        tipo: "STANDARD",
      });
      this.dataDashBoard.listaMovimientos = data.data.data.data;
      this.pagination.listaMovimientos.totalData = data.data.data.total;
      loadingStore.stop("dashboardMovimientos");
    },

    async fetchListaTransacciones() {
      const loadingStore = useLoadingStore();
      const {getAllMovimientos} = dataMovimientos();

      loadingStore.start("dashboardTransferencias");
      const data = await getAllMovimientos(this.pagination.listaTransacciones.page, this.pagination.listaTransacciones.limit, {
        tipo: "TRANSFERENCIA",
      });
      this.dataDashBoard.listaTransacciones = data.data.data.data;
      this.pagination.listaTransacciones.totalData = data.data.data.total;
      loadingStore.stop("dashboardTransferencias");
    },

    async fetchAll() {
      try {
        await Promise.all([this.fetchCards(), this.fetchRankingCategorias(), this.fetchListaMovimientos(), this.fetchListaTransacciones()]);
      } catch (err) {
        this.error = err.message ?? "Error al cargar movimientos";
      }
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
