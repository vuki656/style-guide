import { RESTRICTED_SYNTAX } from "../restricted-syntax.js"
import { bugsRules } from "./bugs.js"
import { commentsRules } from "./comments.js"
import { consistencyRules } from "./consistency.js"
import { importsRules } from "./imports.js"
import { limitsRules } from "./limits.js"
import { promisesRules } from "./promises.js"
import { regexRules } from "./regex.js"
import { securityRules } from "./security.js"
import { testsRules } from "./tests.js"

/** @type {import("eslint").Linter.RulesRecord} */
export const baseRules = {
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
