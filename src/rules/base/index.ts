import type { TSESLint } from "@typescript-eslint/utils"

import { RESTRICTED_SYNTAX } from "../restricted-syntax.ts"
import { bugsRules } from "./bugs.ts"
import { commentsRules } from "./comments.ts"
import { consistencyRules } from "./consistency.ts"
import { importsRules } from "./imports.ts"
import { limitsRules } from "./limits.ts"
import { promisesRules } from "./promises.ts"
import { regexRules } from "./regex.ts"
import { securityRules } from "./security.ts"
import { testsRules } from "./tests.ts"

export const baseRules: TSESLint.FlatConfig.Rules = {
    ...bugsRules,
    ...commentsRules,
    ...consistencyRules,
    ...importsRules,
    ...limitsRules,
    ...promisesRules,
    ...regexRules,
    ...securityRules,
    ...testsRules,
    "no-restricted-syntax": ["error", ...RESTRICTED_SYNTAX],
}
