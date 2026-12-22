import type { TSESLint } from "@typescript-eslint/utils"

export const reactRules: TSESLint.FlatConfig.Rules = {
    "no-restricted-syntax": [
        "error",
        {
            message: "Use union types or const objects instead of enums.",
            selector: "TSEnumDeclaration",
        },
        {
            message:
                "Use explicit named exports and export type declarations instead of wildcard re-exports.",
            selector: "ExportAllDeclaration",
        },
        {
            message:
                "Component files hold components only. Put helpers in the colocated .utils.ts, or in shared/utils if reusable.",
            selector:
                "Program > VariableDeclaration > VariableDeclarator[id.name=/^[a-z]/][init.type=/^(ArrowFunctionExpression|FunctionExpression)$/]",
        },
    ],
    "react/boolean-prop-naming": "error",
    "react/button-has-type": "error",
    "react/checked-requires-onchange-or-readonly": "error",
    "react/destructuring-assignment": "error",
    "react/display-name": "error",
    "react/forward-ref-uses-ref": "error",
    "react/function-component-definition": [
        "error",
        {
            namedComponents: "arrow-function",
            unnamedComponents: "arrow-function",
        },
    ],
    "react/hook-use-state": "error",
    "react/iframe-missing-sandbox": "error",
    "react/jsx-filename-extension": [
        "error",
        {
            allow: "as-needed",
            extensions: [".tsx", ".jsx"],
        },
    ],
    "react/jsx-key": "error",
    "react/jsx-no-comment-textnodes": "error",
    "react/jsx-no-constructed-context-values": "error",
    "react/jsx-no-leaked-render": ["error", { validStrategies: ["ternary"] }],
    "react/jsx-no-script-url": "error",
    "react/jsx-no-target-blank": "error",
    "react/jsx-no-useless-fragment": "error",
    "react/jsx-pascal-case": "error",
    "react/jsx-props-no-spread-multi": "error",
    "react/no-array-index-key": "error",
    "react/no-children-prop": [
        "error",
        {
            allowFunctions: true,
        },
    ],
    "react/no-danger": "error",
    "react/no-deprecated": "error",
    "react/no-invalid-html-attribute": "error",
    "react/no-multi-comp": "error",
    "react/no-namespace": "error",
    "react/no-object-type-as-default-prop": "error",
    "react/no-unknown-property": [
        "error",
        {
            ignore: ["global", "jsx"],
        },
    ],
    "react/prefer-read-only-props": "error",
    "react/style-prop-object": "error",
    "react/void-dom-elements-no-children": "error",
    "react-hooks/config": "error",
    "react-hooks/error-boundaries": "error",
    "react-hooks/gating": "error",
    "react-hooks/globals": "error",
    "react-hooks/immutability": "error",
    "react-hooks/incompatible-library": "error",
    "react-hooks/preserve-manual-memoization": "error",
    "react-hooks/purity": "error",
    "react-hooks/refs": "error",
    "react-hooks/rules-of-hooks": "error",
    "react-hooks/set-state-in-effect": "error",
    "react-hooks/set-state-in-render": "error",
    "react-hooks/static-components": "error",
    "react-hooks/unsupported-syntax": "error",
    "react-hooks/use-memo": "error",
}
