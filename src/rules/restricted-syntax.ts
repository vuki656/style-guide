type RestrictedSyntaxType = { message: string; selector: string }

export const RESTRICTED_SYNTAX: RestrictedSyntaxType[] = [
    {
        message: "Use union types or const objects instead of enums.",
        selector: "TSEnumDeclaration",
    },
    {
        message:
            "Use explicit named exports and export type declarations instead of wildcard re-exports.",
        selector: "ExportAllDeclaration",
    },
]
