import { createSpellingConfig } from "../../tools/spelling.js"
import { loadConfig } from "../load-config.js"

const root = process.cwd()

const config = createSpellingConfig(await loadConfig(root), root)

export default config
