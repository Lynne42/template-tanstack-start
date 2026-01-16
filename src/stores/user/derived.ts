import { Derived } from '@tanstack/react-store'
import { userStore } from './store'

export const isLoggedIn = new Derived({
    deps: [userStore],
    fn: () => !!userStore.state.token,
})