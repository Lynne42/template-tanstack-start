import { useMutation, useQueryClient } from "@tanstack/react-query"
import { deletePostApi } from '@/services/post'
import { postKeys } from './keys'

export function useDeletePostByIdMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id }: { id: number }) => deletePostApi(id),
    onSuccess: (_, variables) => {
      queryClient.removeQueries({
        queryKey: postKeys.detail(variables.id.toString()),
      })
      queryClient.removeQueries({
        queryKey: postKeys.comment(variables.id.toString()),
      })

      // 乐观更新
      // queryClient.setQueriesData(
      //   { queryKey: postKeys.lists() },
      //   (old: any[] | undefined) =>
      //     old?.filter(post => post.id !== variables.id)
      // )

      queryClient.invalidateQueries({
        queryKey: postKeys.lists(),
      })
    },
    onError: () => {

    },
  })
}