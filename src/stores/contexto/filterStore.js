import {defineStore} from "pinia";

import {rangoDelPeriodo, rangoDesdeFechas, periodoDeRango} from "@/features/dashBoard/logic/filtrosTablero.js";
import {PERIODO_TABLERO_DEFECTO} from "@/features/dashBoard/logic/dashBoardConstants.js";

// ─── Defaults ────────────────────────────────────────────────────────────────
// La API recibe fechas JS: la conversión desde Luxon ocurre solo aquí
const rangeOf = (periodo) => rangoDelPeriodo(periodo).map((fecha) => fecha.toJSDate());
const defaultRange = () => rangeOf(PERIODO_TABLERO_DEFECTO);

const defaultState = () => ({
  periodo: PERIODO_TABLERO_DEFECTO,
  dateRange: defaultRange(),
  cuentas: [],
  monedas: [],
  categorias: [],
});

// ─── Transform ──────────────────────────────────────────────────────────────
const transformQuery = (state) => {
  const q = {
    fechaInicio: state.fechaInicio,
    fechaFin: state.fechaFin,
  };

  // Solo incluye los filtros opcionales si tienen elementos
  if (state.cuentas.length) q.cuentas = [...state.cuentas];
  if (state.monedas.length) q.monedas = [...state.monedas];
  if (state.categorias.length) q.categorias = [...state.categorias];

  return q;
};

// ─── Store ──────────────────────────────────────────────────────────────────
export const useDashboardFilters = defineStore("filter", {
  state: () => defaultState(),
  getters: {
    fechaInicio: (state) => state.dateRange?.[0] ?? null,
    fechaFin: (state) => state.dateRange?.[1] ?? null,
    /**
     * Query reactivo listo para enviar a la API.
     * Se recalcula automáticamente cada vez que cambia cualquier filtro.
     */
    query: (state) => transformQuery(state),
  },

  actions: {
    setDateRange(range) {
      this.dateRange = range ?? defaultRange();
    },

    /** Semana, mes o año en curso: actualiza el rango de fechas que se envía a la API */
    setPeriodo(periodo) {
      this.periodo = periodo;
      this.dateRange = rangeOf(periodo);
    },

    /**
     * Rango completo elegido en el DatePicker (fechas JS). Semana, Mes o Año quedan marcados solo si el
     * rango coincide con el periodo en curso; si no, ninguno. Sin las dos fechas no cambia nada.
     */
    setRango(inicioJS, finJS) {
      const rango = rangoDesdeFechas(inicioJS, finJS);
      if (!rango) return;
      this.periodo = periodoDeRango(rango);
      this.dateRange = rango.map((fecha) => fecha.toJSDate());
    },

    /** Quita los filtros de cuentas y categorías, sin cambiar el periodo */
    clearSeleccion() {
      this.$patch({cuentas: [], categorias: []});
    },

    clearDates() {
      this.dateRange = defaultRange();
    },
    setCuentas(accounts = []) {
      this.cuentas = [...accounts];
    },
    setMonedas(currencies = []) {
      this.monedas = [...currencies];
    },
    setCategorias(categories = []) {
      this.categorias = [...categories];
    },

    /** Resetea todos los filtros a sus valores por defecto */
    resetAllFilters() {
      this.$patch(defaultState());
    },
  },
});
