import type { TSESLint } from "@typescript-eslint/utils"

export const promisesRules: TSESLint.FlatConfig.Rules = {
    "no-async-promise-executor": "error",
    "no-await-in-loop": "error",
    "no-promise-executor-return": "error",
    "promise/catch-or-return": "error",
    "promise/no-callback-in-promise": "error",
    "promise/no-multiple-resolved": "error",
    "promise/no-nesting": "error",
    "promise/no-new-statics": "error",
    "promise/no-promise-in-callback": "error",
    "promise/no-return-in-finally": "error",
    "promise/no-return-wrap": "error",
    "promise/valid-params": "error",
    "require-atomic-updates": "error",
    "unicorn/no-await-in-promise-methods": "error",
    "unicorn/no-single-promise-in-promise-methods": "error",
    "unicorn/no-thenable": "error",
    "unicorn/no-unnecessary-await": "error",
    "unicorn/no-useless-promise-resolve-reject": "error",
    "unicorn/prefer-abort-signal-any": "error",
    "unicorn/prefer-abort-signal-timeout": "error",
}
