import { createLintConfig } from "../../rules/index.js"
import { loadConfig } from "../load-config.js"

const root = process.cwd()

const config = await createLintConfig(await loadConfig(root))

export default config
