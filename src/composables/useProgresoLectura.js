import {ref} from "vue";

/** Progreso de lectura (0 a 100) de un contenedor con scroll. */
export function useProgresoLectura(contenedor) {
  const progreso = ref(0);

  function actualizarProgreso() {
    const el = contenedor.value;
    if (!el) return;

    const recorrido = el.scrollHeight - el.clientHeight;
    // Si todo cabe sin scroll, ya se leyó completo
    progreso.value = recorrido <= 0 ? 100 : Math.min(100, Math.round((el.scrollTop / recorrido) * 100));
  }

  function reiniciarProgreso() {
    progreso.value = 0;
  }

  return {progreso, actualizarProgreso, reiniciarProgreso};
}
