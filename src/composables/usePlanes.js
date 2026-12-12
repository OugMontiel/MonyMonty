import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export function usePlanes() {
  async function obtenerPlanes(divisa) {
    try {
      const params = divisa ? {divisa} : undefined;
      const response = await axios.get(`${API_URL}plan`, {
        params,
        withCredentials: true,
      });

      return {
        success: true,
        data: Array.isArray(response.data?.data) ? response.data.data : [],
      };
    } catch (error) {
      return {
        success: false,
        data: [],
        error: error.response?.data?.message || "No pudimos cargar los planes disponibles.",
      };
    }
  }

  return {
    obtenerPlanes,
  };
}
