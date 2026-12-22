import selectorParser from "postcss-selector-parser"

import type { SimpleSelectorType } from "./no-unused-selectors.types.ts"

const NON_STRUCTURAL_PSEUDO_CLASSES = new Set([
    "active",
    "any-link",
    "autofill",
    "checked",
    "default",
    "defined",
    "disabled",
    "enabled",
    "focus",
    "focus-visible",
    "focus-within",
    "fullscreen",
    "hover",
    "in-range",
    "indeterminate",
    "invalid",
    "link",
    "modal",
    "optional",
    "out-of-range",
    "placeholder-shown",
    "read-only",
    "read-write",
    "required",
    "target",
    "valid",
    "visited",
])

const NON_STRUCTURAL_PSEUDO_ELEMENTS = new Set([
    "after",
    "backdrop",
    "before",
    "cue",
    "file-selector-button",
    "first-letter",
    "first-line",
    "marker",
    "placeholder",
    "selection",
])

function isSimpleSelector(selectorRoot: selectorParser.Root): boolean {
    for (const selector of selectorRoot.nodes) {
        const significantNodes = selector.nodes.filter((node) => {
            return node.type !== "comment" && node.type !== "combinator"
        })

        if (significantNodes.length !== 1) {
            return false
        }
    }

    return true
}

function stripNonStructuralPseudos(selectorRoot: selectorParser.Root): selectorParser.Root {
    selectorRoot.walk((node) => {
        if (node.type !== "pseudo") {
            return
        }

        const pseudoName = node.value.replace(/^::?/, "")

        if (node.value.startsWith("::")) {
            if (NON_STRUCTURAL_PSEUDO_ELEMENTS.has(pseudoName)) {
                node.remove()
            }

            return
        }

        if (NON_STRUCTURAL_PSEUDO_CLASSES.has(pseudoName)) {
            node.remove()
        }
    })

    return selectorRoot
}

function findSimpleSelector(selectorRoot: selectorParser.Root): SimpleSelectorType | null {
    const stripped = stripNonStructuralPseudos(selectorRoot)

    if (!isSimpleSelector(stripped)) {
        return null
    }

    const significantNode = stripped.nodes[0]?.nodes.find((node) => {
        return node.type !== "comment" && node.type !== "combinator"
    })

    if (significantNode?.type === "class") {
        return { type: "class", value: `.${significantNode.value}` }
    }

    if (significantNode?.type === "id") {
        return { type: "id", value: `#${significantNode.value}` }
    }

    return null
}

export function extractSimpleSelector(resolvedSelector: string): SimpleSelectorType | null {
    try {
        return selectorParser(findSimpleSelector).transformSync(resolvedSelector)
    } catch {
        return null
    }
}
