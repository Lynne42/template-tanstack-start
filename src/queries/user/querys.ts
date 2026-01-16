import { createServerFn } from "@tanstack/react-start";
import { getUsersApi } from '@/services/user'


export const getUsers = createServerFn({
  method: 'GET',
}).handler(async () => {
    return getUsersApi()
})