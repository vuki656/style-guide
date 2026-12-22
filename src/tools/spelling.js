import { createRequire } from "node:module"
import path from "node:path"
import { fileURLToPath } from "node:url"

const WORDS_PATH = fileURLToPath(new URL("spelling-words.txt", import.meta.url))

const IGNORED_PATHS = ["TODO.md", "tsconfig.tsbuildinfo", "CHANGELOG.md"]

function resolveFromProject(specifier, root) {
    if (path.isAbsolute(specifier) || specifier.startsWith(".")) {
        return path.resolve(root, specifier)
    }

    return createRequire(path.join(root, "package.json")).resolve(specifier)
}

/**
 * Cspell config for a project
 *
 * @param {import("../types.js").StyleGuideConfig} config - The project's config
 * @param {string} root - The project's folder
 * @returns {import("cspell").FileSettings} Cspell config
 */
export function createSpellingConfig({ spelling = {} }, root) {
    const { dictionaries = [], dictionaryDefinitions = [], ignorePaths = [], ...rest } = spelling

    return {
        cache: {
            cacheLocation: path.join(root, "node_modules/.cache/cspell"),
            useCache: true,
        },
        caseSensitive: false,
        globRoot: root,
        useGitignore: true,
        ...rest,
        dictionaries: ["shared", ...dictionaries],
        dictionaryDefinitions: [
            { name: "shared", path: WORDS_PATH },
            ...dictionaryDefinitions.map((definition) => {
                return definition.path
                    ? { ...definition, path: path.resolve(root, definition.path) }
                    : definition
            }),
        ],
        ignorePaths: [...IGNORED_PATHS, ...ignorePaths],
        import: [rest.import ?? []].flat().map((specifier) => {
            return resolveFromProject(specifier, root)
        }),
    }
}
