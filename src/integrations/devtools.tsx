import { TanStackDevtools } from '@tanstack/react-devtools'
import TanStackQueryDevtools from './tanstack-query/devtools'
import TanStackRouterDevtools from './tanstack-router/devtools'

export default function DevTools() {
    return (
        <TanStackDevtools
            config={{
                position: 'bottom-right',
            }}
            plugins={[
                TanStackRouterDevtools,
                TanStackQueryDevtools]
            }
        />
    )
}
