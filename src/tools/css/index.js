import { createRequire } from "node:module"
import path from "node:path"

import noUnusedSelectors from "../../custom-rules/no-unused-selectors/no-unused-selectors.js"
import { cssRules } from "./rules.js"

function fromRoot(globs, root) {
    return [globs ?? []].flat().map((glob) => {
        return path.resolve(root, glob)
    })
}

function resolvePlugin(plugin, root) {
    return typeof plugin === "string"
        ? createRequire(path.join(root, "package.json")).resolve(plugin)
        : plugin
}

/**
 * Stylelint config for a project
 *
 * @param {import("../../types.js").StyleGuideConfig} config - The project's config
 * @param {string} root - The project's folder
 * @returns {import("stylelint").Config} Stylelint config
 */
export function createCssConfig({ css = {} }, root) {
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
            ...plugins.map((plugin) => {
                return resolvePlugin(plugin, root)
            }),
        ],
        rules: { ...cssRules, "dvukovic/no-unused-selectors": true, ...rules },
    }
}
