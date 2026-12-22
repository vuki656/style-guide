import type { TSESLint } from "@typescript-eslint/utils"
import {
    createFolderStructure,
    type FileCompositionConfig,
    type FolderStructureConfig,
} from "eslint-plugin-project-structure"

import {
    FILE_COMPOSITION,
    FOLDER_RULES,
    projectStructureParser,
    projectStructurePlugin,
} from "./structure-data.ts"

type FolderType = Extract<FolderStructureConfig["structure"], unknown[]>[number]

type FolderStructureOptionsType = {
    constants?: FolderType[]
    ignorePatterns?: string[]
    modules?: FolderType[]
    root?: FolderType[]
    shared?: FolderType[]
    src?: FolderType[]
    ui?: FolderType[]
}

type ProjectStructureOptionsType = {
    fileComposition?: FileCompositionConfig | false
    fileCompositionFiles?: string[]
    folderStructure?: FolderStructureConfig
    projectRoot?: string
}

/** Folder structure for the shared tree, extended per container */
export function folderStructure(config: FolderStructureOptionsType = {}): FolderStructureConfig {
    const {
        constants = [],
        ignorePatterns = [],
        modules = [],
        root = [],
        shared = [],
        src: source = [],
        ui = [],
    } = config

    return createFolderStructure({
        ignorePatterns,
        longPathsInfo: false,
        rules: { ...FOLDER_RULES },
        structure: [
            { name: "*" },
            { children: [], name: "*" },
            ...root,
            { children: [{ name: "{camelCase}.ts" }], name: "scripts" },
            {
                children: [
                    { name: "README.md" },
                    { name: "fixtures.ts" },
                    { name: "{camelCase}.setup.ts" },
                    { children: [{ name: "{PascalCase}.ts" }], name: "(components|pages)" },
                    { children: [{ name: "{camelCase}.ts" }], name: "(data|helpers)" },
                ],
                name: "e2e",
            },
            {
                children: [
                    { name: "(proxy|instrumentation|instrumentation-client).ts" },
                    { children: [], name: "app" },
                    ...source,
                    {
                        children: [
                            { name: "env.ts" },
                            { ruleId: "functionLayer" },
                            { ruleId: "componentLayer" },
                            { children: [{ ruleId: "hookFolder" }], name: "hooks" },
                            {
                                children: [{ name: "{camelCase}.ts" }, ...constants],
                                name: "constants",
                            },
                            { children: [{ name: "{camelCase}.ts" }], name: "types" },
                            { children: [{ name: "{camelCase}.schema.ts" }], name: "schemas" },
                            { children: [{ name: "{camelCase}(.test)?.ts" }], name: "validations" },
                            { children: [{ ruleId: "utilDomain" }], name: "utils" },
                            ...shared,
                        ],
                        name: "shared",
                    },
                    {
                        children: [{ ruleId: "componentLayer" }, ...modules],
                        name: "modules",
                    },
                    {
                        children: [
                            { children: [{ ruleId: "componentLayer" }], name: "_client" },
                            { ruleId: "componentLayer" },
                            { ruleId: "functionLayer" },
                            ...ui,
                        ],
                        name: "ui",
                    },
                ],
                name: "src",
            },
        ],
    })
}

export function projectStructure(
    config: ProjectStructureOptionsType = {},
): TSESLint.FlatConfig.ConfigArray {
    const {
        fileComposition = FILE_COMPOSITION,
        fileCompositionFiles = ["src/**/*.{ts,tsx}"],
        folderStructure: structure,
        projectRoot,
    } = config

    const configs: TSESLint.FlatConfig.ConfigArray = []

    if (structure) {
        configs.push({
            files: ["**"],
            languageOptions: { parser: projectStructureParser },
            plugins: { "project-structure": projectStructurePlugin },
            rules: {
                "project-structure/folder-structure": [
                    "error",
                    projectRoot ? { ...structure, projectRoot } : structure,
                ],
            },
        })
    }

    if (fileComposition) {
        configs.push({
            files: fileCompositionFiles,
            plugins: { "project-structure": projectStructurePlugin },
            rules: {
                "project-structure/file-composition": [
                    "error",
                    projectRoot ? { ...fileComposition, projectRoot } : fileComposition,
                ],
            },
        })
    }

    return configs
}

export {
    COMPONENT_SUFFIXES,
    FILE_COMPOSITION,
    FILE_RULES,
    FOLDER_RULES,
    FUNCTION_SUFFIXES,
} from "./structure-data.ts"
