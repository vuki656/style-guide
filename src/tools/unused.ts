import type { KnipConfiguration } from "knip"

import type { StyleGuideConfigType } from "../types.ts"

export function createUnusedConfig({ unused = {} }: StyleGuideConfigType): KnipConfiguration {
    const { ignoreDependencies = [], ignoreFiles = [], ...rest } = unused

    return {
        ...rest,
        ignoreDependencies: ["@dvukovic/style-guide", ...ignoreDependencies],
        ignoreFiles: ["style-guide.config.ts", ...ignoreFiles],
    }
}
