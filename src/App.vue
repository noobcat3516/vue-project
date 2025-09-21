<template>
  <div class="mainContainer">
    <div class="addContainer">
      <div>Учетные записи</div>
      <button></button>
    </div>
    <div class="changeContainer">
      <OldAcc v-for="account in accountStore.account" :key="account.id" :account="account"></OldAcc>
    </div>
  </div>
</template>

<script setup lang="ts">

import OldAcc from './components/OldAcc.vue';
import { useAccStore } from './stores/accStore';

const accountStore = useAccStore()
</script>

<style scoped></style>
