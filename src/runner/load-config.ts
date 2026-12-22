import { existsSync } from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"

import type { StyleGuideConfigType } from "../types.ts"

const CONFIG_FILE = "style-guide.config.ts"

export async function loadConfig(root: string): Promise<StyleGuideConfigType> {
    const file = path.join(root, CONFIG_FILE)

    if (!existsSync(file)) {
        throw new Error(`No ${CONFIG_FILE} in ${root}`)
    }

    const { default: config }: { default?: StyleGuideConfigType } = await import(
        pathToFileURL(file).href
    )

    if (!config) {
        throw new Error(`${CONFIG_FILE} has no default export`)
    }

    return config
}
