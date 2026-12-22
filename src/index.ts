import type { StyleGuideConfigType } from "./types.ts"

/** Types a project's style-guide.config.ts */
export function defineConfig(config: StyleGuideConfigType): StyleGuideConfigType {
    return config
}

export { NO_BARREL_PATTERNS } from "./rules/no-barrels.ts"
export { RESTRICTED_SYNTAX } from "./rules/restricted-syntax.ts"
