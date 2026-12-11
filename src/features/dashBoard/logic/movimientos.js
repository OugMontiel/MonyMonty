import axios from "axios";
import {useDashboardFilters} from "@/stores/contexto/filterStore";

const API_URL = import.meta.env.VITE_API_URL;

export function dataMovimientos() {
  const filterStore = useDashboardFilters();

  const request = async (endpoint, payload = {}) => {
    // Merge params from store
    const body = {...filterStore.query, ...payload};

    // lógica aquí
    const res = await axios.post(`${API_URL}${endpoint}`, body, {
      withCredentials: true,
    });
    if (res.status === 200) {
      return {...res};
    }
  };
  const cars = () => request("movimiento/dashboard");
  const rankingCategorias = () => request("movimiento/ranking");
  const getAllMovimientos = (page = 1, limit = 10, filters = {}) => {
    const payload = {page, limit};
    if (filters.tipo) payload.tipo = filters.tipo;
    return request("movimiento/list", payload);
  };

  /**
   * Totales de otro rango de fechas, con el resto de filtros vigentes (gráfica de flujo).
   * @param {Date} fechaInicio Inicio del rango.
   * @param {Date} fechaFin Fin del rango.
   * @returns {Promise<object|undefined>} Respuesta de la API con `data.data.totalIngresado` y `data.data.totalEgresado`.
   */
  const totalesDelRango = (fechaInicio, fechaFin) => request("movimiento/dashboard", {fechaInicio, fechaFin});

  return {
    cars,
    totalesDelRango,
    rankingCategorias,
    getAllMovimientos,
  };
}
