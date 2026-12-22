import { createLintConfig } from "../../rules/index.ts"
import { loadConfig } from "../load-config.ts"
import { gitIgnoredPatterns } from "../paths.ts"

const root = process.cwd()

const { ignores = [], ...rest } = await loadConfig(root)

const config = await createLintConfig({
    ...rest,
    ignores: [...gitIgnoredPatterns(root), ...ignores],
})

export default config
