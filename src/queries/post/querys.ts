import { createServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { postKeys } from "./keys";
import { getPostsApi, getPostByIdApi, getPostCommentsApi } from '@/services/post'

// 获取所有帖子
export const getPosts = createServerFn({
  method: 'GET',
}).handler(async ({ data }) => {
    return getPostsApi(data?.userId)
})


// 获取单个帖子
export const getPostById = createServerFn({
  method: 'GET',
}).handler(async ({ data }) => {
    return getPostByIdApi(data?.postid)
})


// 获取单个帖子的评论
export const getPostComments = createServerFn({
  method: 'GET',
}).handler(async ({ data }) => {
    return getPostCommentsApi(data?.postid)
})


export function usePostListQuery(filters: { userId?: string }) {
  return useQuery({
    queryKey: postKeys.list(filters),
    queryFn: () => getPosts({ data: filters }),
  })
}


export function usePostDetailQuery(postid: string) {
  return useQuery({
    queryKey: postKeys.detail(postid),
    queryFn: () => getPostById({ data: { postid } }),
    enabled: !!postid,
  })
}

export function usePostCommentsQuery(postid: string) {
  return useQuery({
    queryKey: postKeys.comment(postid),
    queryFn: () => getPostComments({ data: { postid } }),
    enabled: !!postid,
  })
}