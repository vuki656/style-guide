import { createRequire } from "node:module"
import path from "node:path"

import type { Config, Plugin } from "stylelint"

import noUnusedSelectors from "../../custom-rules/no-unused-selectors/no-unused-selectors.ts"
import type { StyleGuideConfigType } from "../../types.ts"
import { cssRules } from "./rules.ts"

function fromRoot(globs: string | string[] | undefined, root: string): string[] {
    return [globs ?? []].flat().map((glob) => {
        return path.resolve(root, glob)
    })
}

function resolvePlugin(plugin: string | Plugin, root: string): string | Plugin {
    return typeof plugin === "string"
        ? createRequire(path.join(root, "package.json")).resolve(plugin)
        : plugin
}

export function createCssConfig({ css = {} }: StyleGuideConfigType, root: string): Config {
    const { ignoreFiles, overrides = [], plugins = [], rules, ...rest } = css

    return {
        allowEmptyInput: true,
        defaultSeverity: "error",
        reportDescriptionlessDisables: true,
        reportInvalidScopeDisables: true,
        reportNeedlessDisables: true,
        reportUnscopedDisables: true,
        ...rest,
        ignoreFiles: fromRoot(ignoreFiles, root),
        overrides: overrides.map((override) => {
            return { ...override, files: fromRoot(override.files, root) }
        }),
        plugins: [
            noUnusedSelectors,
            ...[plugins].flat().map((plugin) => {
                return resolvePlugin(plugin, root)
            }),
        ],
        rules: { ...cssRules, "dvukovic/no-unused-selectors": true, ...rules },
    }
}
