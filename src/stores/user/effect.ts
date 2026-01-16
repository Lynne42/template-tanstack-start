import { Effect } from '@tanstack/react-store'
import { userStore } from './store'

export const persistSessionEffect = new Effect({
    deps: [userStore],
    fn: () => {
        localStorage.setItem(
            'session',
            JSON.stringify(userStore.state),
        )
    },
})
