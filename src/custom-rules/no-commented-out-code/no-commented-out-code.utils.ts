import type { TSESTree } from "@typescript-eslint/utils"

type CommentType = {
    loc: TSESTree.SourceLocation
    type: string
    value: string
}

type CommentBlockType = {
    content: string
    loc: TSESTree.SourceLocation
}

function isExpressionOrIdentifierOrLiteral(node: TSESTree.Node): boolean {
    if (node.type === "Identifier") {
        return true
    }

    if (node.type === "Literal") {
        return true
    }

    if (node.type === "BinaryExpression") {
        return (
            isExpressionOrIdentifierOrLiteral(node.left) &&
            isExpressionOrIdentifierOrLiteral(node.right)
        )
    }

    return false
}

export function hasEmptyBody(program: TSESTree.Program): boolean {
    return program.body.length === 0
}

export function hasExpressionBody(program: TSESTree.Program): boolean {
    return program.body.every((statement) => {
        return (
            statement.type === "ExpressionStatement" &&
            isExpressionOrIdentifierOrLiteral(statement.expression)
        )
    })
}

export function hasLabeledStatementBody(program: TSESTree.Program): boolean {
    return program.body.length === 1 && program.body[0]?.type === "LabeledStatement"
}

export function isRegionComment(content: string): boolean {
    return /^\s*#(end)?region/.test(content)
}

export function toBlocks(comments: CommentType[]): CommentBlockType[] {
    const blocks: CommentBlockType[] = []
    let prevLine: CommentType | undefined

    for (const comment of comments) {
        if (comment.type === "Block") {
            blocks.push({
                content: comment.value.replace(/^[^\S\n]*\*/, "").replaceAll(/\n[^\S\n]*\*/g, "\n"),
                loc: { ...comment.loc },
            })
            prevLine = undefined
        } else if (comment.type === "Line") {
            const previousBlock = blocks.at(-1)

            if (previousBlock && prevLine?.loc.start.line === comment.loc.start.line - 1) {
                previousBlock.content = `${previousBlock.content}\n${comment.value}`
                previousBlock.loc.end = comment.loc.end
            } else {
                blocks.push({
                    content: comment.value,
                    loc: { ...comment.loc },
                })
            }

            prevLine = comment
        } else {
            prevLine = undefined
        }
    }

    return blocks
}

export function wrapContent(content: string, node: TSESTree.Node | null): string | null {
    switch (node?.type) {
        case "ArrayExpression": {
            return `let wrapper = [${content}]`
        }

        case "ClassBody": {
            return `class Wrapper { ${content} }`
        }

        case "ImportDeclaration": {
            return `import { ${content} } from "wrapper"`
        }

        case "ObjectExpression": {
            return `let wrapper = { ${content} }`
        }

        case "FunctionDeclaration": {
            return `function wrapper(${content}) {}`
        }

        case "SwitchStatement": {
            return `switch (wrapper) { ${content} }`
        }

        case "TSInterfaceBody": {
            return `interface Wrapper { ${content} }`
        }

        case "TSTypeLiteral": {
            return `type Wrapper = { ${content} }`
        }

        default: {
            return null
        }
    }
}
