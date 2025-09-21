<template>
  <div class="mainContainer">
    <div class="addContainer">
      <div>Учетные записи</div>
      <button class="addButton" @click="addAccountFromInput">+</button>
    </div>
    <div class="hint">
      <span>Для указания нескольких меток для одной пары логи/пароль используйте разделитель ;</span>
    </div>
    <div class="changeContainer">
      <div v-for="acc in accStore.account" :key="acc.id" class="mainAccounts">
        <div>
          <input v-model="markInput[acc.id]">
        </div>
        <div>
          <select v-model="acc.typeId" @change="onChange(acc)">
            <option v-for="type in typeStore.types" :key="type.id" :value="type.id">
              {{ type.name }}
            </option>
          </select>
        </div>
        <div>
          <input v-model="acc.login" @input="onChange(acc)" @blur="onFieldBlur(acc, 'login')"
    :class="{ error: errors[acc.id]?.login }"/>
        </div>
        <div v-if="acc.typeId !== 2">
          <input type="password" v-model="acc.password" @input="onChange(acc)" @blur="onFieldBlur(acc, 'password')"
    :class="{ error: errors[acc.id]?.password }"/>
        </div>
        <div>
          <button class="deleteButton" @click="deleteAccount(acc.id)">🗑️</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useAccStore } from './stores/accStore'
import { useTypeStore } from './stores/typeStore'
import type { Account } from '@/stores/valuesType'

const accStore = useAccStore()
const typeStore = useTypeStore()

const newMark = ref('')
const newLogin = ref('')
const newPassword = ref<string | null>(null)
const newTypeId = ref<number>(typeStore.types[0].id)

const markInput = reactive<Record<number, string>>({})

const errors = reactive<Record<number, { mark?: boolean; login?: boolean; password?: boolean }>>({})


accStore.account.forEach(acc => {
  markInput[acc.id] = acc.mark.map(m => m.text).join(';')
})

function addAccountFromInput() {
  if (newLogin.value) return
  accStore.addAccount({
    markString: newMark.value,
    login: newLogin.value,
    password: newPassword.value,
    typeId: newTypeId.value
  })
  newMark.value = ''
  newLogin.value = ''
  newPassword.value = null
  newTypeId.value = typeStore.types[0].id
}

function validateAccount(acc: Account) {
  const err = {
    mark: markInput[acc.id]?.trim() === '',
    login: !acc.login?.trim(),
    password: acc.typeId !== 2 ? !acc.password?.trim() : false
  }
  errors[acc.id] = err
  return !err.mark && !err.login && !err.password
}


function onMarkBlur(acc: Account) {
  if (validateAccount(acc)) {
    acc.mark = markInput[acc.id].split(';').map(m => ({ text: m.trim() }))
    accStore.updateAccount(acc)
  }
}

function onFieldBlur(acc: Account, field: 'login' | 'password') {
  if (validateAccount(acc)) {
    accStore.updateAccount(acc)
  }
}

function onMarkChange(acc: Account) {
  acc.mark = markInput[acc.id].split(';').map(m => ({ text: m.trim() }))
  accStore.updateAccount(acc)
}

function onChange(acc: Account) {
  accStore.updateAccount(acc)
}

function deleteAccount(id: number) {
  accStore.deleteAccount(id)
  delete markInput[id]
}

</script>