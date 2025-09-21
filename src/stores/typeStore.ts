import { defineStore } from 'pinia'
import type { AccountType } from './valuesType'

export const useTypeStore = defineStore('typeStore', {
    state: () => ({
        types: [
        {
            id: 1,
            name: 'LDAP'
        },
        {
            id: 2,
            name: 'Локальная'
        },
        ] as AccountType[]
    })
})
