<script setup>
import {Icon} from "@iconify/vue";

import {dataDashBoardStore} from "../../../stores/contexto/dataDashBoardStore";
import {TABLERO_ERROR_COPY} from "../logic/dashBoardConstants.js";

// Stores
const storeData = dataDashBoardStore();
</script>

<template>
  <!-- Al reintentar, fetchAll limpia el error y el aviso se oculta hasta que llegue el resultado -->
  <div v-if="storeData.error" class="tema" data-theme="light">
    <div class="banner expense" role="alert">
      <Icon icon="ion:alert-circle-outline" :width="20" :height="20" aria-hidden="true" />
      <span class="grow">{{ storeData.error }}</span>
      <button type="button" class="btn" @click="storeData.fetchAll()">{{ TABLERO_ERROR_COPY.REINTENTAR }}</button>
    </div>
  </div>
</template>
