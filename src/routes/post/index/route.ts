import { createFileRoute } from '@tanstack/react-router'
import { postKeys, getPosts } from '@/queries/post'

import RouteComponent from './page';

export const Route = createFileRoute('/post/')({
    component: RouteComponent,
    loader: async ({ context, location }) => {
        const qc = context.queryClient
        const userId = location.search?.userId;
        await qc.ensureQueryData({
            queryKey: postKeys.list({ userId: userId }),
            queryFn: () => {
                return getPosts({
                    data: { userId: userId }
                })
            },
        })
    },
})

