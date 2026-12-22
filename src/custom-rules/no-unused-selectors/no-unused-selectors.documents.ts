import fs from "node:fs"
import path from "node:path"

import type { ResolvedDocumentType, TemplateVariablesType } from "./no-unused-selectors.types.ts"

export const DEFAULT_DOCUMENT_TEMPLATES = [
    "{cssDirectory}/{cssBaseName}.variants.ts",
    "{cssDirectory}/{cssBaseName}.variants.tsx",
    "{cssDirectory}/{cssBaseName}.columns.ts",
    "{cssDirectory}/{cssBaseName}.columns.tsx",
    "{cssDirectory}/{cssBaseName}.tsx",
    "{cssDirectory}/{cssBaseName}.jsx",
    "{cssDirectory}/{cssDirectoryName}.tsx",
    "{cssDirectory}/{cssDirectoryName}.jsx",
    "{cssDirectory}/index.tsx",
    "{cssDirectory}/index.jsx",
]

function resolveTemplateVariables(cssPath: string): TemplateVariablesType {
    const parsed = path.parse(cssPath)
    const cssDirectory = parsed.dir
    const cssName = parsed.name
    const cssBaseName = cssName.replace(/\.module$/, "")
    const cssDirectoryName = path.basename(cssDirectory)

    return { cssBaseName, cssDirectory, cssDirectoryName, cssName }
}

export function resolveDocumentPaths(cssPath: string, templates: string[]): string[] {
    const variables = resolveTemplateVariables(cssPath)

    return templates.map((template) => {
        return template
            .replaceAll("{cssDirectory}", () => {
                return variables.cssDirectory
            })
            .replaceAll("{cssName}", () => {
                return variables.cssName
            })
            .replaceAll("{cssBaseName}", () => {
                return variables.cssBaseName
            })
            .replaceAll("{cssDirectoryName}", () => {
                return variables.cssDirectoryName
            })
    })
}

export function resolveAllDocuments(documentPaths: string[]): ResolvedDocumentType[] {
    const documents: ResolvedDocumentType[] = []

    for (const documentPath of documentPaths) {
        try {
            const content = fs.readFileSync(documentPath, "utf8")

            documents.push({ content, path: documentPath })
        } catch {
            // File doesn't exist, skip
        }
    }

    return documents
}
