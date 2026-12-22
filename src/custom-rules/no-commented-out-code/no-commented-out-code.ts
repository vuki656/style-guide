import { parseForESLint } from "@typescript-eslint/parser"
import type { TSESLint, TSESTree } from "@typescript-eslint/utils"

import {
    hasEmptyBody,
    hasExpressionBody,
    hasLabeledStatementBody,
    isRegionComment,
    toBlocks,
    wrapContent,
} from "./no-commented-out-code.utils.ts"

export const noCommentedOutCode: TSESLint.RuleModule<"forbidden"> = {
    create(context) {
        const sourceCode = context.sourceCode
        const parserOptions = { ...context.languageOptions.parserOptions, project: undefined }

        function tryParse(content: string): TSESTree.Program | null {
            try {
                return parseForESLint(content, parserOptions).ast
            } catch {
                return null
            }
        }

        return {
            Program() {
                const comments = sourceCode.getAllComments()
                const blocks = toBlocks(comments)

                for (const block of blocks) {
                    const { content, loc } = block

                    if (isRegionComment(content)) {
                        continue
                    }

                    const ast = tryParse(content)

                    if (ast) {
                        if (
                            !hasEmptyBody(ast) &&
                            !hasExpressionBody(ast) &&
                            !hasLabeledStatementBody(ast)
                        ) {
                            context.report({
                                loc,
                                messageId: "forbidden",
                            })
                        }

                        continue
                    }

                    const index = sourceCode.getIndexFromLoc(loc.start)
                    const node = sourceCode.getNodeByRangeIndex(index)
                    const wrappedContent = wrapContent(content, node)

                    if (wrappedContent && tryParse(wrappedContent)) {
                        context.report({
                            loc,
                            messageId: "forbidden",
                        })
                    }
                }
            },
        }
    },
    meta: {
        docs: {
            description: "Forbids commented-out code.",
        },
        messages: {
            forbidden: "Commented-out code is forbidden.",
        },
        schema: [],
        type: "problem",
    },
}
