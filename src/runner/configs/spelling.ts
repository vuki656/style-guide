import { createSpellingConfig } from "../../tools/spelling.ts"
import { loadConfig } from "../load-config.ts"

const root = process.cwd()

const config = createSpellingConfig(await loadConfig(root), root)

export default config
