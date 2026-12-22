import { createRequire } from "node:module"

import type TypeScript from "typescript"

import type { ReferenceContextType, TypeScriptModuleType } from "./no-unused-selectors.types.ts"

const require = createRequire(import.meta.url)

let typescriptModule: TypeScriptModuleType | null = null

function getTypeScript(): TypeScriptModuleType | null {
    if (typescriptModule) {
        return typescriptModule
    }

    try {
        typescriptModule = require("typescript")
    } catch {
        return null
    }

    return typescriptModule
}

const UTILITY_LIBRARY_IMPORTS = new Set(["class-variance-authority", "classnames", "clsx"])

const UTILITY_FUNCTION_NAMES = new Set(["cn", "classnames", "clsx", "cva", "cx"])

function addClassReference(references: Set<string>, name: string): void {
    references.add(`.${name}`)
}

function addClassReferencesFromString(references: Set<string>, text: string): void {
    const classNames = text.split(/\s+/).filter(Boolean)

    for (const className of classNames) {
        addClassReference(references, className)
    }
}

function collectCssModuleImports(node: TypeScript.Node, context: ReferenceContextType): void {
    const { ts } = context

    if (!ts.isImportDeclaration(node)) {
        return
    }

    const moduleSpecifier = node.moduleSpecifier

    if (!ts.isStringLiteral(moduleSpecifier)) {
        return
    }

    if (!moduleSpecifier.text.endsWith(".module.css")) {
        return
    }

    const importClause = node.importClause

    if (!importClause?.name) {
        return
    }

    context.cssModuleIdentifiers.add(importClause.name.text)
}

function collectUtilityImports(node: TypeScript.Node, context: ReferenceContextType): void {
    const { ts } = context

    if (!ts.isImportDeclaration(node)) {
        return
    }

    const moduleSpecifier = node.moduleSpecifier

    if (!ts.isStringLiteral(moduleSpecifier)) {
        return
    }

    const source = moduleSpecifier.text
    const isKnownLibrary = UTILITY_LIBRARY_IMPORTS.has(source)
    const importClause = node.importClause

    if (!importClause) {
        return
    }

    if (isKnownLibrary && importClause.name) {
        context.utilityFunctionIdentifiers.add(importClause.name.text)
    }

    const namedBindings = importClause.namedBindings

    if (!namedBindings || !ts.isNamedImports(namedBindings)) {
        return
    }

    for (const specifier of namedBindings.elements) {
        const localName = specifier.name.text
        const importedName = specifier.propertyName?.text ?? localName

        if (isKnownLibrary && UTILITY_FUNCTION_NAMES.has(importedName)) {
            context.utilityFunctionIdentifiers.add(localName)
        }

        if (!isKnownLibrary && UTILITY_FUNCTION_NAMES.has(localName)) {
            context.utilityFunctionIdentifiers.add(localName)
        }
    }
}

function collectPropertyAccessReferences(
    node: TypeScript.Node,
    context: ReferenceContextType,
): void {
    const { ts } = context

    if (!ts.isPropertyAccessExpression(node)) {
        return
    }

    const expression = node.expression

    if (!ts.isIdentifier(expression)) {
        return
    }

    if (!context.cssModuleIdentifiers.has(expression.text)) {
        return
    }

    addClassReference(context.references, node.name.text)
}

function collectBracketAccessReferences(
    node: TypeScript.Node,
    context: ReferenceContextType,
): void {
    const { ts } = context

    if (!ts.isElementAccessExpression(node)) {
        return
    }

    const expression = node.expression

    if (!ts.isIdentifier(expression)) {
        return
    }

    if (!context.cssModuleIdentifiers.has(expression.text)) {
        return
    }

    const argument = node.argumentExpression

    if (!ts.isStringLiteral(argument)) {
        return
    }

    addClassReference(context.references, argument.text)
}

function collectClassNameAttributes(node: TypeScript.Node, context: ReferenceContextType): void {
    const { ts } = context

    if (!ts.isJsxAttribute(node)) {
        return
    }

    if (!ts.isIdentifier(node.name) || node.name.text !== "className") {
        return
    }

    const initializer = node.initializer

    if (!initializer || !ts.isStringLiteral(initializer)) {
        return
    }

    addClassReferencesFromString(context.references, initializer.text)
}

function collectIdAttributes(node: TypeScript.Node, context: ReferenceContextType): void {
    const { ts } = context

    if (!ts.isJsxAttribute(node)) {
        return
    }

    if (!ts.isIdentifier(node.name) || node.name.text !== "id") {
        return
    }

    const initializer = node.initializer

    if (!initializer || !ts.isStringLiteral(initializer)) {
        return
    }

    context.references.add(`#${initializer.text}`)
}

function collectPropertyKeyReferences(
    key: TypeScript.PropertyName,
    context: ReferenceContextType,
): void {
    const { ts } = context

    if (ts.isStringLiteral(key)) {
        addClassReferencesFromString(context.references, key.text)
    }

    if (ts.isIdentifier(key)) {
        addClassReference(context.references, key.text)
    }
}

function extractStringLiteralsFromNodes(
    nodes: readonly TypeScript.Node[],
    context: ReferenceContextType,
): void {
    const { ts } = context

    for (const node of nodes) {
        if (ts.isStringLiteral(node)) {
            addClassReferencesFromString(context.references, node.text)

            continue
        }

        if (ts.isObjectLiteralExpression(node)) {
            const assignments = node.properties.filter((property) => {
                return ts.isPropertyAssignment(property)
            })

            for (const property of assignments) {
                collectPropertyKeyReferences(property.name, context)
                extractStringLiteralsFromNodes([property.initializer], context)
            }

            continue
        }

        if (ts.isArrayLiteralExpression(node)) {
            extractStringLiteralsFromNodes(node.elements, context)

            continue
        }

        if (ts.isCallExpression(node)) {
            extractStringLiteralsFromNodes(node.arguments, context)

            continue
        }

        if (ts.isConditionalExpression(node)) {
            extractStringLiteralsFromNodes([node.whenTrue, node.whenFalse], context)

            continue
        }

        if (ts.isTemplateExpression(node)) {
            const spanExpressions = node.templateSpans.map((span) => {
                return span.expression
            })

            extractStringLiteralsFromNodes(spanExpressions, context)
        }
    }
}

function collectUtilityCallReferences(node: TypeScript.Node, context: ReferenceContextType): void {
    const { ts } = context

    if (!ts.isCallExpression(node)) {
        return
    }

    const callee = node.expression
    const functionName = ts.isIdentifier(callee) ? callee.text : null

    if (!functionName || !context.utilityFunctionIdentifiers.has(functionName)) {
        return
    }

    extractStringLiteralsFromNodes(node.arguments, context)
}

export function extractClassReferences(sourceContent: string, filePath: string): Set<string> {
    const ts = getTypeScript()

    if (!ts) {
        return new Set()
    }

    const sourceFile = ts.createSourceFile(
        filePath,
        sourceContent,
        ts.ScriptTarget.Latest,
        true,
        filePath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
    )

    const context: ReferenceContextType = {
        cssModuleIdentifiers: new Set(),
        references: new Set(),
        ts,
        utilityFunctionIdentifiers: new Set(),
    }

    ts.forEachChild(sourceFile, function visit(node) {
        collectCssModuleImports(node, context)
        collectUtilityImports(node, context)
        collectPropertyAccessReferences(node, context)
        collectBracketAccessReferences(node, context)
        collectClassNameAttributes(node, context)
        collectIdAttributes(node, context)
        collectUtilityCallReferences(node, context)

        ts.forEachChild(node, visit)
    })

    return context.references
}
