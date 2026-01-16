import { createFileRoute } from '@tanstack/react-router'
import { userKeys, getUsers } from '@/queries/user'

export const Route = createFileRoute('/user/')({
    component: RouteComponent,
    loader: async ({ context }) => {
        const qc = context.queryClient
        const userData = await qc.ensureQueryData({
            queryKey: userKeys.lists(),
            queryFn: () => {
                return getUsers()
            },
        })
        return {
            userData,
        }
    },
})

function RouteComponent() {
    const { userData } = Route.useLoaderData()
    return (
        <div className='grid grid-cols-2 gap-2'>
            { userData?.map((item) => (
                <div key={item.id} 
                    className='border border-solid border-gray-200 p-2'>
                    {item.name}
                </div>
            ))}
        </div>
    )
}
