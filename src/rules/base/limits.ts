import type { TSESLint } from "@typescript-eslint/utils"

export const limitsRules: TSESLint.FlatConfig.Rules = {
    "max-classes-per-file": ["error", 1],
    "max-depth": ["error", 4],
    "max-lines": ["error", 1200],
    "no-lonely-if": "error",
    "sonarjs/max-switch-cases": "error",
    "sonarjs/nested-control-flow": "error",
    "sonarjs/no-all-duplicated-branches": "error",
    "sonarjs/no-collapsible-if": "error",
    "sonarjs/no-duplicated-branches": "error",
    "sonarjs/no-identical-functions": "error",
    "sonarjs/no-nested-assignment": "error",
    "sonarjs/no-nested-conditional": "error",
    "sonarjs/no-nested-incdec": "error",
    "sonarjs/no-nested-switch": "error",
    "sonarjs/no-nested-template-literals": "error",
    "unicorn/no-unnecessary-nested-ternary": "error",
}
