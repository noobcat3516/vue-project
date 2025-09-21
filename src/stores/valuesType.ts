export interface MarkItem {
  text: string
}

export interface Account {
  id: number
  mark: MarkItem[]
  typeId: number
  login: string
  password: string | null
}

export interface AccountType {
  id: number
  name: string
}
