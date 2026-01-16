import { Store } from '@tanstack/react-store'

export interface UserState {
  userId: string | null
  token: string | null
}

export const userStore = new Store<UserState>({
  userId: null,
  token: null,
})
