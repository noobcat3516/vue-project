import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useTypeStore } from './typeStore'
import type { Account, MarkItem } from './valuesType'

export const useAccStore = defineStore('accStore', () => {
  const typeStore = useTypeStore()

  const account = ref<Account[]>(
    localStorage.getItem('account')
    ? JSON.parse(localStorage.getItem('account')!).map((acc: any) => ({
        ...acc,
        mark: Array.isArray(acc.mark)
          ? acc.mark
          : acc.mark.split(';').map((m: string) => ({ text: m.trim() }))
      }))
      : [
          { id: 1, mark: [{ text: 'mark' }], typeId: typeStore.types[0].id, login: 'login', password: 'hahah' },
          { id: 2, mark: [{ text: 'aa' }], typeId: typeStore.types[1].id, login: 'login', password: null }
        ]
  )

  function saveToLocalStorage() {
    localStorage.setItem('account', JSON.stringify(account.value))
  }

  type NewAccountInput = {
    login: string
    password: string | null
    typeId: number
    markString: string
  }

  function addAccount(newAcc: NewAccountInput) {
    const marks: MarkItem[] = newAcc.markString
      .split(';')
      .map((m: string) => ({ text: m.trim() }))

    const accountToAdd: Account = {
      ...newAcc,
      id: Date.now(),
      mark: marks
    }
    delete (accountToAdd as any).markString

    account.value.push(accountToAdd)
    saveToLocalStorage()
  }

  function deleteAccount(id: number) {
    account.value = account.value.filter(acc => acc.id !== id)
    saveToLocalStorage()
  }

  function updateAccount(updated: Account) {
    const index = account.value.findIndex(acc => acc.id === updated.id)
    if (index !== -1) {
      account.value[index] = { ...updated }
      saveToLocalStorage()
    }
  }

  return {
    account,
    addAccount,
    deleteAccount,
    updateAccount
  }
})
