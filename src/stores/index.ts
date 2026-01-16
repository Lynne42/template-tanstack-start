import { isLoggedIn, persistSessionEffect } from './user'

export function mountStores() {
  const unmounts = [
    isLoggedIn.mount(),
    persistSessionEffect.mount(),
  ]
  return () => unmounts.forEach(fn => fn())
}
