import { createCssConfig } from "../../tools/css/index.js"
import { loadConfig } from "../load-config.js"

const root = process.cwd()

const config = createCssConfig(await loadConfig(root), root)

export default config
