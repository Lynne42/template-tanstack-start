import { useRouter } from '@tanstack/react-router'

export function useGoBack() {
  const router = useRouter()
  return () => router.history.back()
}
