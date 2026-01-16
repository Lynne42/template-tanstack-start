import { createFileRoute } from '@tanstack/react-router'
import { postKeys, getPostById, getPostComments } from '@/queries/post'

import RouteComponent from './page';

export const Route = createFileRoute('/post/$postid')({
    component: RouteComponent,
    loader: async ({ params, context }) => {
        const postid = params.postid
        await context.queryClient.fetchQuery({
            queryKey: postKeys.detail(postid),
            queryFn: () => getPostById({
                data: {
                    postid
                }
            }),
        })
        await context.queryClient.fetchQuery({
            queryKey: postKeys.comment(postid),
            queryFn: () => getPostComments({
                data: {
                    postid
                }
            }),
        })
    },
})

