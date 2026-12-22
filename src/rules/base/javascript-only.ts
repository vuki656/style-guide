import type { TSESLint } from "@typescript-eslint/utils"

export const javascriptOnlyRules: TSESLint.FlatConfig.Rules = {
    "default-param-last": "error",
    "dot-notation": "error",
    "max-params": ["error", 3],
    "no-array-constructor": "error",
    "no-empty-function": [
        "error",
        {
            allow: ["functions"],
        },
    ],
    "no-implied-eval": "error",
    "no-loop-func": "error",
    "no-shadow": "error",
    "no-unused-expressions": "error",
    "no-unused-vars": "error",
    "no-use-before-define": "error",
    "no-useless-constructor": "error",
    "prefer-promise-reject-errors": "error",
    "require-await": "error",
}
