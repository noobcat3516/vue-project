<template>
    <div class="mainAccounts">
        <div>
            <input type="text" :value="account.mark">
        </div>
        <div>
            <select :id="account.type"></select>
        </div>
        <div>
            <input :value="account.login">
        </div>
        <div>
            <input :value="account.password">
        </div>
        <div>
            <button></button>
        </div>
    </div>
</template>

<script setup lang="ts">
const props = defineProps({
    account: {
        type: Object,
        requared: true,
        default: () => {}
    }
})
</script>
