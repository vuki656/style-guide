import path from "node:path"

import type { TSESLint } from "@typescript-eslint/utils"

const SPECIAL_FILES = new Map([
    ["page", "Page"],
    ["layout", "Layout"],
    ["loading", "Loading"],
    ["error", "ErrorBoundary"],
    ["not-found", "NotFound"],
    ["template", "Template"],
    ["default", "Default"],
    ["global-error", "GlobalError"],
])

function getExpectedName(filename: string): string | null {
    const basename = path.basename(filename)
    const nameWithoutExtension = basename.replace(/\.[^.]+$/, "")

    return SPECIAL_FILES.get(nameWithoutExtension) ?? null
}

export const nextjsExportName: TSESLint.RuleModule<"anonymous" | "mismatch"> = {
    create(context) {
        const expectedName = getExpectedName(context.filename)

        if (!expectedName) {
            return {}
        }

        return {
            ExportDefaultDeclaration(node) {
                const declaration = node.declaration

                if (
                    declaration.type === "FunctionDeclaration" ||
                    declaration.type === "ClassDeclaration"
                ) {
                    const { id } = declaration

                    if (!id) {
                        context.report({
                            data: { expectedName },
                            messageId: "anonymous",
                            node,
                        })

                        return
                    }

                    if (id.name !== expectedName) {
                        context.report({
                            data: {
                                actualName: id.name,
                                expectedName,
                            },
                            fix(fixer) {
                                return fixer.replaceText(id, expectedName)
                            },
                            messageId: "mismatch",
                            node,
                        })
                    }

                    return
                }

                if (declaration.type === "Identifier") {
                    const scope = context.sourceCode.getScope(node)
                    const variable = scope.set.get(declaration.name)

                    if (!variable) {
                        return
                    }

                    const definition = variable.defs[0]

                    if (!definition) {
                        return
                    }

                    if (declaration.name !== expectedName) {
                        context.report({
                            data: {
                                actualName: declaration.name,
                                expectedName,
                            },
                            fix(fixer) {
                                const fixes = [fixer.replaceText(definition.name, expectedName)]

                                const unreplacedReferences = variable.references.filter(
                                    (reference) => {
                                        return (
                                            reference.identifier.range[0] !==
                                            definition.name.range[0]
                                        )
                                    },
                                )

                                for (const reference of unreplacedReferences) {
                                    fixes.push(
                                        fixer.replaceText(reference.identifier, expectedName),
                                    )
                                }

                                return fixes
                            },
                            messageId: "mismatch",
                            node,
                        })
                    }
                }
            },
        }
    },
    meta: {
        docs: {
            description:
                "Enforces that default exports in Next.js special files match the expected PascalCase name derived from the filename.",
        },
        fixable: "code",
        messages: {
            anonymous:
                "Default export in this file must be a named function. Expected name: `{{ expectedName }}`.",
            mismatch:
                "Default export `{{ actualName }}` does not match the expected name `{{ expectedName }}` for this file.",
        },
        schema: [],
        type: "problem",
    },
}
