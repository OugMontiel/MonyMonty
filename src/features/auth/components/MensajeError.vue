<script setup>
/**
 * Mensaje de error bajo un campo del formulario. No pinta nada si no hay texto.
 * Cada vez que cambia `resalto` (un nuevo intento fallido) el mensaje se vuelve a montar
 * y repite la sacudida de .err, para que se note por qué no se puede avanzar.
 */
import {Icon} from "@iconify/vue";

defineProps({
  texto: {type: String, default: ""},
  resalto: {type: Number, default: 0},
});
</script>

<template>
  <span v-if="texto" :key="resalto" class="err" role="alert">
    <Icon icon="ion:alert-circle-outline" :width="14" :height="14" />{{ texto }}
  </span>
</template>
