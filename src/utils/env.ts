import { createIsomorphicFn } from '@tanstack/react-start'

export const getApiBase = createIsomorphicFn()
  .server(() => process.env.API_BASE)
  .client(() => import.meta.env.VITE_PUBLIC_API_BASE)

export const getApiKey = createIsomorphicFn()
  .server(() => process.env.API_KEY)
  .client(() => import.meta.env.VITE_PUBLIC_API_KEY)
  

export const getApiUrl = createIsomorphicFn()
  .server(() => process.env.API_BASE_URL)
  .client(() => process.env.NODE_ENV === 'development' ? '/api' : import.meta.env.VITE_PUBLIC_API_BASE_URL)