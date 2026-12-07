import {watch, onBeforeUnmount} from "vue";

// Modales abiertos en toda la app: el fondo se libera solo cuando se cierra el último,
// aunque uno se cierre y otro se abra en el mismo instante
let modalesAbiertos = 0;

function aplicarBloqueo() {
  document.body.style.overflow = modalesAbiertos > 0 ? "hidden" : "";
}

/** Bloquea el scroll de la página mientras `visible` sea verdadero. */
export function useBloqueoScroll(visible) {
  let bloqueado = false;

  function bloquear() {
    if (bloqueado) return;
    bloqueado = true;
    modalesAbiertos += 1;
    aplicarBloqueo();
  }

  function liberar() {
    if (!bloqueado) return;
    bloqueado = false;
    modalesAbiertos -= 1;
    aplicarBloqueo();
  }

  watch(visible, (abierto) => (abierto ? bloquear() : liberar()), {immediate: true});
  onBeforeUnmount(liberar);
}
