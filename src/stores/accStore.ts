import { defineStore } from 'pinia'
import { useTypeStore } from './typeStore'
import type { Account } from './valuesType'

export const useAccStore = defineStore('accStore', {
  state: () => {
    const typeStore = useTypeStore()
    return {
      account: [
        {
          id: 1,
          mark: 'mark',
          typeId: typeStore.types[0].id,
          login: 'login',
          password: 'hahah'
        },
        {
          id: 2,
          mark: 'aa',
          typeId: typeStore.types[1].id,
          login: 'login',
          password: null
        }
      ] as Account[]
    }
  },
  actions: {
    addAccount(account: Omit<Account, 'id'>) {
      const newAccount: Account = {
        ...account,
        id: Date.now()
      }
      this.account.push(newAccount)
    },
    deleteAccount(id: number) {
      this.account = this.account.filter(acc => acc.id !== id)
    }
  }
})
