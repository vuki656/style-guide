import type { TSESLint } from "@typescript-eslint/utils"

export const testsRules: TSESLint.FlatConfig.Rules = {
    "sonarjs/assertions-in-tests": "error",
    "sonarjs/inverted-assertion-arguments": "error",
    "sonarjs/no-code-after-done": "error",
    "sonarjs/no-empty-test-file": "error",
    "sonarjs/no-empty-test-title": "error",
    "sonarjs/no-incomplete-assertions": "error",
    "sonarjs/no-same-argument-assert": "error",
    "sonarjs/stable-tests": "error",
    "sonarjs/test-check-exception": "error",
}
