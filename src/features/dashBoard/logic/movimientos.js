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
  // Ranking de todas las categorías: la dona las muestra todas y resalta las elegidas en el filtro
  const rankingTodasLasCategorias = () => {
    if (!filterStore.categorias.length) return rankingCategorias();
    return request("movimiento/ranking", {categorias: undefined});
  };

  return {
    cars,
    rankingCategorias,
    getAllMovimientos,
    rankingTodasLasCategorias,
  };
}
