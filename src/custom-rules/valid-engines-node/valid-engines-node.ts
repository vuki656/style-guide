import type { TSESLint } from "@typescript-eslint/utils"
import type { AST } from "jsonc-eslint-parser"

type OptionsType = [{ versions?: string[] }?]

const DEFAULT_ALLOWED_VERSIONS = ["24", "26"]

/** Handles formats like ">=20", ">=20.0.0", "^20", "20.x" and "20". */
function extractMajorVersion(engineValue: string): string | null {
    const match = /(\d+)/.exec(engineValue)

    return match?.[1] ?? null
}

export const validEnginesNode: TSESLint.RuleModule<"invalidVersion", OptionsType> = {
    create(context) {
        const options = context.options[0] ?? {}
        const allowedVersions = options.versions ?? DEFAULT_ALLOWED_VERSIONS

        return {
            JSONProperty(node: AST.JSONProperty) {
                if (node.key.type !== "JSONLiteral" || node.key.value !== "engines") {
                    return
                }

                if (node.value.type !== "JSONObjectExpression") {
                    return
                }

                const nodeEngine = node.value.properties.find((prop) => {
                    return prop.key.type === "JSONLiteral" && prop.key.value === "node"
                })

                if (!nodeEngine) {
                    return
                }

                if (nodeEngine.value.type !== "JSONLiteral") {
                    return
                }

                const engineValue = nodeEngine.value.value

                if (typeof engineValue !== "string") {
                    return
                }

                const majorVersion = extractMajorVersion(engineValue)

                if (!majorVersion || !allowedVersions.includes(majorVersion)) {
                    context.report({
                        data: {
                            allowed: allowedVersions.join(", "),
                            value: engineValue,
                        },
                        loc: nodeEngine.value.loc,
                        messageId: "invalidVersion",
                    })
                }
            },
        }
    },
    meta: {
        docs: {
            description: "Restrict engines.node to specific LTS versions.",
        },
        messages: {
            invalidVersion: `Node engine "{{value}}" is not allowed. Use one of the LTS versions: {{allowed}}.`,
        },
        schema: [
            {
                additionalProperties: false,
                properties: {
                    versions: {
                        description: "List of allowed major Node.js versions",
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
