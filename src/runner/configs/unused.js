import { createUnusedConfig } from "../../tools/unused.js"
import { loadConfig } from "../load-config.js"

const root = process.cwd()

const config = createUnusedConfig(await loadConfig(root))

export default config
