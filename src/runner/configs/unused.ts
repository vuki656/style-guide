import type { KnipConfiguration } from "knip"

import { createUnusedConfig } from "../../tools/unused.ts"
import { loadConfig } from "../load-config.ts"

const root = process.cwd()

const config: KnipConfiguration = createUnusedConfig(await loadConfig(root))

export default config
