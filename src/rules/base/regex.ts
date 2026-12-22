import type { TSESLint } from "@typescript-eslint/utils"

export const regexRules: TSESLint.FlatConfig.Rules = {
    "no-control-regex": "error",
    "no-empty-character-class": "error",
    "no-invalid-regexp": "error",
    "no-misleading-character-class": "error",
    "no-regex-spaces": "error",
    "no-useless-backreference": "error",
    "sonarjs/anchor-precedence": "error",
    "sonarjs/duplicates-in-character-class": "error",
    "sonarjs/no-empty-after-reluctant": "error",
    "sonarjs/no-empty-alternatives": "error",
    "sonarjs/no-empty-group": "error",
    "sonarjs/regex-complexity": "error",
    "sonarjs/stateful-regex": "error",
    "sonarjs/super-linear-regex": "error",
    "sonarjs/unicode-aware-regex": "error",
    "unicorn/prefer-regexp-test": "error",
}
