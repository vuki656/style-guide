import { existsSync } from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"

const CONFIG_FILE = "style-guide.config.ts"

/**
 * Reads the project's style-guide.config.ts
 *
 * @param {string} root - The project's folder
 * @returns {Promise<import("../types.js").StyleGuideConfig>} The project's config
 */
export async function loadConfig(root) {
    const file = path.join(root, CONFIG_FILE)

    if (!existsSync(file)) {
        throw new Error(`No ${CONFIG_FILE} in ${root}`)
    }

    const { default: config } = await import(pathToFileURL(file).href)

    if (!config) {
        throw new Error(`${CONFIG_FILE} has no default export`)
    }

    return config
}
