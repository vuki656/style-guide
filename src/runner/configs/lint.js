import { createLintConfig } from "../../rules/index.js"
import { loadConfig } from "../load-config.js"
import { gitIgnoredPatterns } from "../paths.js"

const root = process.cwd()

const { ignores = [], ...rest } = await loadConfig(root)

const config = await createLintConfig({
    ...rest,
    ignores: [...gitIgnoredPatterns(root), ...ignores],
})

export default config
