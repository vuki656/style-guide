import plugin from "@vitest/eslint-plugin"
import type { Rule } from "eslint"

function withoutFix(rule: Rule.RuleModule): Rule.RuleModule {
    return {
        ...rule,
        create: (context) => {
            const contextWithoutFix: Rule.RuleContext = Object.create(context, {
                report: {
                    value: (descriptor: Rule.ReportDescriptor) => {
                        context.report({ ...descriptor, fix: null })
                    },
                },
            })

            return rule.create(contextWithoutFix)
        },
        meta: { ...rule.meta, fixable: undefined },
    }
}

const preferCalledWith = plugin.rules["prefer-called-with"]

if (!preferCalledWith) {
    throw new Error("@vitest/eslint-plugin has no prefer-called-with rule")
}

export const vitestPlugin = {
    ...plugin,
    rules: { ...plugin.rules, "prefer-called-with": withoutFix(preferCalledWith) },
}
