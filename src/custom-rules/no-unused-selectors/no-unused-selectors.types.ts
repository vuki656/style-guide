import type TypeScript from "typescript"

export type TypeScriptModuleType = typeof TypeScript

export type TemplateVariablesType = {
    cssBaseName: string
    cssDirectory: string
    cssDirectoryName: string
    cssName: string
}

export type ResolvedDocumentType = {
    content: string
    path: string
}

export type SecondaryOptionsType = {
    documents?: string[]
}

export type SimpleSelectorType = {
    type: "class" | "id"
    value: string
}

export type ReferenceContextType = {
    cssModuleIdentifiers: Set<string>
    references: Set<string>
    ts: TypeScriptModuleType
    utilityFunctionIdentifiers: Set<string>
}
