import type { TSESLint } from "@typescript-eslint/utils"
import type { AST } from "jsonc-eslint-parser"

type OptionsType = [{ properties?: string[] }?]

function getPropertyPath(node: AST.JSONProperty): string {
    const parts: string[] = []
    let current: AST.JSONNode = node

    while (current.type === "JSONProperty") {
        if (current.key.type === "JSONLiteral" && typeof current.key.value === "string") {
            parts.unshift(current.key.value)
        }

        current = current.parent.parent
    }

    return parts.join(".")
}

export const requireProperties: TSESLint.RuleModule<"missingProperty", OptionsType> = {
    create(context) {
        const options = context.options[0] ?? {}
        const properties = options.properties ?? []

        if (properties.length === 0) {
            return {}
        }

        const foundPaths = new Set<string>()

        return {
            JSONProperty(node: AST.JSONProperty) {
                const path = getPropertyPath(node)

                if (path) {
                    foundPaths.add(path)
                }
            },

            "JSONExpressionStatement:exit"(node: AST.JSONExpressionStatement) {
                for (const property of properties) {
                    if (!foundPaths.has(property)) {
                        context.report({
                            data: { property },
                            loc: node.loc,
                            messageId: "missingProperty",
                        })
                    }
                }
            },
        }
    },
    meta: {
        docs: {
            description: "Require specified properties in package.json",
        },
        messages: {
            missingProperty: `Missing required property "{{property}}" in package.json.`,
        },
        schema: [
            {
                additionalProperties: false,
                properties: {
                    properties: {
                        description: "List of required property paths (supports dot notation)",
                        items: { type: "string" },
                        type: "array",
                    },
                },
                type: "object",
            },
        ],
        type: "problem",
    },
}
