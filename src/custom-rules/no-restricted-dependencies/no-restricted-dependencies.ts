import type { TSESLint } from "@typescript-eslint/utils"
import type { AST } from "jsonc-eslint-parser"

const DEPENDENCY_TYPES = [
    "dependencies",
    "devDependencies",
    "optionalDependencies",
    "peerDependencies",
] as const

type DependencyType = (typeof DEPENDENCY_TYPES)[number]

type OptionsType = [Partial<Record<DependencyType, string[]>>?]

function isDependencyType(name: string): name is DependencyType {
    return DEPENDENCY_TYPES.some((dependencyType) => {
        return dependencyType === name
    })
}

/** Supports exact names and patterns with a * wildcard. */
function matchesPattern(packageName: string, pattern: string): boolean {
    if (pattern.includes("*")) {
        const regexPattern = pattern.replaceAll("*", ".*").replaceAll("/", String.raw`\/`)
        // eslint-disable-next-line security-node/non-literal-reg-expr -- Pattern comes from trusted ESLint config
        const regex = new RegExp(`^${regexPattern}$`)

        return regex.test(packageName)
    }

    return packageName === pattern
}

export const noRestrictedDependencies: TSESLint.RuleModule<"restricted", OptionsType> = {
    create(context) {
        const options = context.options[0] ?? {}

        return {
            JSONProperty(node: AST.JSONProperty) {
                if (node.key.type !== "JSONLiteral" || typeof node.key.value !== "string") {
                    return
                }

                const propertyName = node.key.value

                if (!isDependencyType(propertyName)) {
                    return
                }

                if (node.value.type !== "JSONObjectExpression") {
                    return
                }

                const patterns = options[propertyName] ?? []

                if (patterns.length === 0) {
                    return
                }

                for (const dependency of node.value.properties) {
                    if (
                        dependency.key.type !== "JSONLiteral" ||
                        typeof dependency.key.value !== "string"
                    ) {
                        continue
                    }

                    const packageName = dependency.key.value

                    for (const pattern of patterns) {
                        if (matchesPattern(packageName, pattern)) {
                            context.report({
                                data: {
                                    dependencyType: propertyName,
                                    package: packageName,
                                    pattern,
                                },
                                loc: dependency.key.loc,
                                messageId: "restricted",
                            })
                            break
                        }
                    }
                }
            },
        }
    },
    meta: {
        docs: {
            description: "Disallow specified packages from being used as dependencies.",
        },
        messages: {
            restricted: `Package "{{package}}" is restricted (matched pattern: "{{pattern}}") in {{dependencyType}}.`,
        },
        schema: [
            {
                additionalProperties: false,
                properties: {
                    dependencies: {
                        description: "Restricted patterns in dependencies",
                        items: { type: "string" },
                        type: "array",
                    },
                    devDependencies: {
                        description: "Restricted patterns in devDependencies",
                        items: { type: "string" },
                        type: "array",
                    },
                    optionalDependencies: {
                        description: "Restricted patterns in optionalDependencies",
                        items: { type: "string" },
                        type: "array",
                    },
                    peerDependencies: {
                        description: "Restricted patterns in peerDependencies",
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
