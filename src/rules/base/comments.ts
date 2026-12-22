import type { TSESLint } from "@typescript-eslint/utils"

export const commentsRules: TSESLint.FlatConfig.Rules = {
    "@eslint-community/eslint-comments/no-aggregating-enable": "error",
    "@eslint-community/eslint-comments/no-duplicate-disable": "error",
    "@eslint-community/eslint-comments/no-unlimited-disable": "error",
    "@eslint-community/eslint-comments/no-unused-enable": "error",
    "@eslint-community/eslint-comments/require-description": "error",
    "dvukovic/document-todos": [
        "error",
        {
            url: "http",
        },
    ],
    "dvukovic/no-commented-out-code": "error",
    "sonarjs/comment-regex": "error",
    "unicorn/no-abusive-eslint-disable": "error",
}
