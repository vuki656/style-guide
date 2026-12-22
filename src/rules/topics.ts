import type { TSESLint } from "@typescript-eslint/utils"

import type { FilesOptionType, NextIntlOptionsType, TopicType } from "../types.ts"
import {
    ALL_JS_TS_FILES,
    NODE_FILES,
    PLAYWRIGHT_FILES,
    REACT_FILES,
    SCRIPT_FILES,
    STORY_FILES,
    TEST_FILES,
    TS_FILES,
} from "./file-patterns.ts"
import { nextIntl } from "./next-intl.ts"
import { NO_BARREL_PATTERNS } from "./no-barrels.ts"

type ConfigArrayType = TSESLint.FlatConfig.ConfigArray

type TopicLoaderType = (options: NextIntlOptionsType) => ConfigArrayType | Promise<ConfigArrayType>

const BROWSER_RULES: TSESLint.FlatConfig.Rules = { "dvukovic/no-instanceof-error": "off" }

const TYPESCRIPT_FILES = [...TS_FILES, "**/*.tsx"]

async function react({ files = REACT_FILES }: FilesOptionType): Promise<ConfigArrayType> {
    const [{ default: reactPlugin }, { default: hooksPlugin }, { reactRules }] = await Promise.all([
        import("eslint-plugin-react"),
        import("eslint-plugin-react-hooks"),
        import("./react.ts"),
    ])

    return [
        { plugins: { react: reactPlugin, "react-hooks": hooksPlugin } },
        {
            files,
            rules: { ...BROWSER_RULES, ...reactRules },
            settings: { react: { version: "detect" } },
        },
    ]
}

async function next({ files = ALL_JS_TS_FILES }: FilesOptionType): Promise<ConfigArrayType> {
    const [reactConfigs, { default: nextPlugin }, { nextRules }] = await Promise.all([
        react({}),
        import("@next/eslint-plugin-next"),
        import("./next.ts"),
    ])

    return [
        ...reactConfigs,
        { plugins: { "@next/next": nextPlugin } },
        { files, rules: { ...BROWSER_RULES, ...nextRules } },
    ]
}

async function node({ files = NODE_FILES }: FilesOptionType): Promise<ConfigArrayType> {
    const [{ default: nodePlugin }, { default: securityPlugin }, { nodeRules }] = await Promise.all(
        [import("eslint-plugin-n"), import("eslint-plugin-security-node"), import("./node.ts")],
    )

    return [
        { plugins: { n: nodePlugin, "security-node": securityPlugin } },
        { files, rules: { "baseline-js/use-baseline": "off", ...nodeRules } },
        {
            files: SCRIPT_FILES,
            rules: {
                "n/no-process-env": "off",
                "no-console": "off",
                "security-node/detect-crlf": "off",
                "unicorn/no-process-exit": "off",
            },
        },
    ]
}

async function vitest({ files = TEST_FILES }: FilesOptionType): Promise<ConfigArrayType> {
    const [{ vitestPlugin }, { vitestRules }] = await Promise.all([
        import("./vitest-plugin.ts"),
        import("./vitest.ts"),
    ])

    return [
        { plugins: { "@vitest": vitestPlugin } },
        { files, rules: { ...vitestRules, "unicorn/prefer-https": "off" } },
    ]
}

async function jest({ files = TEST_FILES }: FilesOptionType): Promise<ConfigArrayType> {
    const [{ default: jestPlugin }, { jestRules }] = await Promise.all([
        import("eslint-plugin-jest"),
        import("./jest.ts"),
    ])

    return [{ plugins: { jest: jestPlugin } }, { files, rules: jestRules }]
}

async function playwright({ files = PLAYWRIGHT_FILES }: FilesOptionType): Promise<ConfigArrayType> {
    const [{ default: playwrightPlugin }, { playwrightRules }] = await Promise.all([
        import("eslint-plugin-playwright"),
        import("./playwright.ts"),
    ])

    return [
        { plugins: { playwright: playwrightPlugin } },
        {
            files,
            rules: { ...playwrightRules, "no-await-in-loop": "off", "no-empty-pattern": "off" },
        },
    ]
}

async function storybook({ files = STORY_FILES }: FilesOptionType): Promise<ConfigArrayType> {
    const [reactConfigs, { default: storybookPlugin }, { storybookRules }] = await Promise.all([
        react({}),
        import("eslint-plugin-storybook"),
        import("./storybook.ts"),
    ])

    return [
        ...reactConfigs.slice(0, 1),
        { plugins: { storybook: storybookPlugin } },
        {
            files,
            rules: {
                ...storybookRules,
                "no-console": "off",
                "react-hooks/rules-of-hooks": "off",
                "react/no-array-index-key": "off",
                "react/no-multi-comp": "off",
                "unicorn/consistent-function-scoping": "off",
            },
        },
    ]
}

async function tanstackQuery({
    files = ALL_JS_TS_FILES,
}: FilesOptionType): Promise<ConfigArrayType> {
    const [{ default: queryPlugin }, { tanstackQueryRules }] = await Promise.all([
        import("@tanstack/eslint-plugin-query"),
        import("./tanstack-query.ts"),
    ])

    return [{ plugins: { "@tanstack/query": queryPlugin } }, { files, rules: tanstackQueryRules }]
}

async function typescriptStrict({
    files = TYPESCRIPT_FILES,
}: FilesOptionType): Promise<ConfigArrayType> {
    const { typescriptStrictRules } = await import("./typescript-strict.ts")

    return [{ files, rules: typescriptStrictRules }]
}

function noBarrels({ files = ALL_JS_TS_FILES }: FilesOptionType): ConfigArrayType {
    return [
        { files, rules: { "no-restricted-imports": ["error", { patterns: NO_BARREL_PATTERNS }] } },
    ]
}

export const TOPICS: Record<TopicType, TopicLoaderType> = {
    jest,
    next,
    "next-intl": nextIntl,
    "no-barrels": noBarrels,
    node,
    playwright,
    react,
    storybook,
    "tanstack-query": tanstackQuery,
    "typescript-strict": typescriptStrict,
    vitest,
}

export function isTopicName(name: string): name is TopicType {
    return Object.hasOwn(TOPICS, name)
}
