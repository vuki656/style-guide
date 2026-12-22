import type { TSESLint } from "@typescript-eslint/utils"
import * as jsoncParser from "jsonc-eslint-parser"

import type { StyleGuideConfigType } from "../types.ts"
import { baseRules } from "./base/index.ts"
import { javascriptOnlyRules } from "./base/javascript-only.ts"
import { ALL_JS_TS_FILES, JS_FILES, TS_FILES } from "./file-patterns.ts"
import { packageJsonRules } from "./package-json.ts"
import { BASE_PLUGINS, typescriptParser } from "./plugins.ts"
import { isTopicName, TOPICS } from "./topics.ts"
import { typescriptRules } from "./typescript.ts"

type TopicEntryType = NonNullable<StyleGuideConfigType["use"]>[number]

const DEFAULT_IGNORES = [
    "node_modules",
    "*.js",
    "*.ts",
    "*.cjs",
    "*.mjs",
    ".next",
    "**/__generated__/**",
    "**/*.d.json.ts",
]

const PACKAGE_JSON_RULES = new Set(
    Object.keys(packageJsonRules).filter((name) => {
        return name.startsWith("dvukovic/")
    }),
)

function isPackageJsonRule(name: string): boolean {
    return name.startsWith("package-json/") || PACKAGE_JSON_RULES.has(name)
}

function pickRules(
    rules: TSESLint.FlatConfig.Rules,
    predicate: (name: string) => boolean,
): TSESLint.FlatConfig.Rules {
    return Object.fromEntries(
        Object.entries(rules).filter(([name]) => {
            return predicate(name)
        }),
    )
}

async function loadTopic(entry: TopicEntryType): Promise<TSESLint.FlatConfig.ConfigArray> {
    const [name, options = {}] = Array.isArray(entry) ? entry : [entry]

    if (!isTopicName(name)) {
        throw new Error(
            `Unknown entry "${name}" in "use". Known: ${Object.keys(TOPICS).sort().join(", ")}`,
        )
    }

    return TOPICS[name](options)
}

/** Lint config for a project, in the flat config format */
export async function createLintConfig(
    config: StyleGuideConfigType,
): Promise<TSESLint.FlatConfig.ConfigArray> {
    const {
        ignores = [],
        lint = [],
        overrides = [],
        rules = {},
        tsconfig = "./tsconfig.json",
        use = [],
    } = config

    const topics = await Promise.all(
        use.map((entry) => {
            return loadTopic(entry)
        }),
    )

    return [
        { ignores: [...DEFAULT_IGNORES, ...ignores] },
        { linterOptions: { reportUnusedDisableDirectives: "error" }, plugins: BASE_PLUGINS },
        {
            files: ALL_JS_TS_FILES,
            languageOptions: {
                parser: typescriptParser,
                parserOptions: { ecmaVersion: 2024, project: tsconfig },
            },
            rules: baseRules,
        },
        { files: JS_FILES, rules: javascriptOnlyRules },
        { files: [...TS_FILES, "**/*.tsx"], rules: typescriptRules },
        {
            files: ["**/package.json"],
            languageOptions: { parser: jsoncParser },
            rules: packageJsonRules,
        },
        ...topics.flat(),
        {
            files: ALL_JS_TS_FILES,
            rules: pickRules(rules, (name) => {
                return !isPackageJsonRule(name)
            }),
        },
        { files: ["**/package.json"], rules: pickRules(rules, isPackageJsonRule) },
        ...overrides,
        ...lint,
    ]
}
