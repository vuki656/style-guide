import { createRequire } from "node:module"
import path from "node:path"
import { fileURLToPath } from "node:url"

import type { FileSettings } from "cspell"

import type { StyleGuideConfigType } from "../types.ts"

const WORDS_PATH = fileURLToPath(new URL("spelling-words.txt", import.meta.url))

const IGNORED_PATHS = ["TODO.md", "tsconfig.tsbuildinfo", "CHANGELOG.md"]

function resolveFromProject(specifier: string, root: string): string {
    if (path.isAbsolute(specifier) || specifier.startsWith(".")) {
        return path.resolve(root, specifier)
    }

    return createRequire(path.join(root, "package.json")).resolve(specifier)
}

export function createSpellingConfig(
    { spelling = {} }: StyleGuideConfigType,
    root: string,
): FileSettings {
    const { dictionaries = [], dictionaryDefinitions = [], ignorePaths = [], ...rest } = spelling

    return {
        cache: { useCache: false },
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
