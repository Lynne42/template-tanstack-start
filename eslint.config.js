//  @ts-check

import { tanstackConfig } from '@tanstack/eslint-config'

export default [
    ...tanstackConfig,
    {
        "no-restricted-imports": [
            "error",
            {
                "paths": ["@chakra-ui/react"]
            }
        ]
    }
]
