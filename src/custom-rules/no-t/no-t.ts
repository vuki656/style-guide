import type { TSESLint, TSESTree } from "@typescript-eslint/utils"

type OptionsType = [{ prefix?: string }?]

export const noT: TSESLint.RuleModule<"forbidden" | "prefix", OptionsType> = {
    create(context) {
        const [{ prefix = "" } = {}] = context.options

        return {
            "TSTypeParameter > Identifier[name=/^.{2,}$/]"(node: TSESTree.Identifier) {
                if (prefix && !node.name.startsWith(prefix)) {
                    context.report({
                        data: { name: node.name, prefix },
                        messageId: "prefix",
                        node,
                    })
                }
            },
            "TSTypeParameter > Identifier[name=/^.$/]"(node: TSESTree.Identifier) {
                context.report({
                    data: { name: node.name },
                    messageId: "forbidden",
                    node,
                })
            },
        }
    },
    meta: {
        docs: {
            description: "Forbids single-character type parameters.",
        },
        messages: {
            forbidden: `Single-character type parameters are forbidden. Choose a more descriptive name for "{{name}}"`,
            prefix: `Type parameter "{{name}}" does not have prefix "{{prefix}}"`,
        },
        schema: [
            {
                additionalProperties: false,
                properties: {
                    prefix: { type: "string" },
                },
                type: "object",
            },
        ],
        type: "problem",
    },
}
