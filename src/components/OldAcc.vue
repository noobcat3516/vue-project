<template>
    <div class="mainAccounts">
        <div>
            <input type="text" :value="account.mark">
        </div>
        <div>
            <select v-model="selected" >
                <option v-for="type in typeStore.types" :value="type.id">
                    {{ type.name }}
                </option>
            </select>
        </div>
        <div>
            <input :value="account.login">
        </div>
        <div v-if="selected != 2">
            <input :value="account.password">
        </div>
        <div>
            <button @click="removeAccount(account.id)"></button>
        </div>
    </div>
</template>

<script setup lang="ts">

import { ref } from 'vue';
import { useAccStore } from '@/stores/accStore.ts'
import { useTypeStore } from '@/stores/typeStore';

const accStore = useAccStore()
const typeStore = useTypeStore()

const props = defineProps({
    account: {
        type: Object,
        requared: true,
        default: () => {}
    }
})

function removeAccount(id: number) {
  accStore.deleteAccount(id)
}

const selected = ref(1)
</script>
