export interface Account {
  id: number
  mark: string
  typeId: number
  login: string
  password: string | null
}

export interface AccountType {
  id: number
  name: string
}
