import * as jsoncParser from "jsonc-eslint-parser"

import { baseRules } from "./base/index.js"
import { javascriptOnlyRules } from "./base/javascript-only.js"
import { ALL_JS_TS_FILES, JS_FILES, TS_FILES } from "./file-patterns.js"
import { packageJsonRules } from "./package-json.js"
import { BASE_PLUGINS, typescriptParser } from "./plugins.js"
import { TOPICS } from "./topics.js"
import { typescriptRules } from "./typescript.js"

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

function isPackageJsonRule(name) {
    return name.startsWith("package-json/") || PACKAGE_JSON_RULES.has(name)
}

function pickRules(rules, predicate) {
    return Object.fromEntries(
        Object.entries(rules).filter(([name]) => {
            return predicate(name)
        }),
    )
}

function loadTopic(entry) {
    const [name, options] = Array.isArray(entry) ? entry : [entry, {}]
    const topic = TOPICS[name]

    if (!topic) {
        throw new Error(
            `Unknown entry "${name}" in "use". Known: ${Object.keys(TOPICS).sort().join(", ")}`,
        )
    }

    return topic(options ?? {})
}

/**
 * Lint config for a project, in the flat config format
 *
 * @param {import("../types.js").StyleGuideConfig} config - The project's config
 * @returns {Promise<import("eslint").Linter.Config[]>} Flat config
 */
export async function createLintConfig(config) {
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
