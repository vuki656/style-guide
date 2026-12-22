/**
 * Types a project's style-guide.config.ts
 *
 * @param {import("./types.js").StyleGuideConfig} config - The project's config
 * @returns {import("./types.js").StyleGuideConfig} The same config
 */
export function defineConfig(config) {
    return config
}

export { NO_BARREL_PATTERNS } from "./rules/no-barrels.js"
export { RESTRICTED_SYNTAX } from "./rules/restricted-syntax.js"
