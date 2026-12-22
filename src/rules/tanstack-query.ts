import type { TSESLint } from "@typescript-eslint/utils"

export const tanstackQueryRules: TSESLint.FlatConfig.Rules = {
    "@tanstack/query/exhaustive-deps": "error",
    "@tanstack/query/no-rest-destructuring": "error",
    "@tanstack/query/prefer-query-options": "error",
    "@tanstack/query/stable-query-client": "error",
}
