import { TSESLint } from "@typescript-eslint/utils"

import { customRules } from "./index.ts"

type EslintSetupType = {
    fix?: boolean
    options?: Record<string, unknown>
    parser?: TSESLint.FlatConfig.Parser
    ruleId: string
}

export function createEslint(setup: EslintSetupType): TSESLint.ESLint {
    const { fix = false, options, parser, ruleId } = setup

    return new TSESLint.ESLint({
        fix,
        overrideConfig: [
            {
                files: ["**/*.js", "**/*.jsx", "**/*.ts", "**/*.tsx"],
                languageOptions: parser ? { parser } : {},
                plugins: { dvukovic: customRules },
                rules: { [ruleId]: options ? ["error", options] : "error" },
            },
        ],
        overrideConfigFile: true,
    })
}

export function getErrors(
    results: TSESLint.ESLint.LintResult[],
    ruleId: string,
): TSESLint.ESLint.LintMessage[] | undefined {
    return results[0]?.messages.filter((message) => {
        return message.ruleId === ruleId
    })
}

export function getFixedOutput(results: TSESLint.ESLint.LintResult[]): string | undefined {
    return results[0]?.output
}
