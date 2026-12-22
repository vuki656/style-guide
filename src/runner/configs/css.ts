import { createCssConfig } from "../../tools/css/index.ts"
import { loadConfig } from "../load-config.ts"

const root = process.cwd()

const config = createCssConfig(await loadConfig(root), root)

export default config
