import {
    ALL_JS_TS_FILES,
    NODE_FILES,
    PLAYWRIGHT_FILES,
    REACT_FILES,
    SCRIPT_FILES,
    STORY_FILES,
    TEST_FILES,
    TS_FILES,
} from "./file-patterns.js"
import { nextIntl } from "./next-intl.js"
import { NO_BARREL_PATTERNS } from "./no-barrels.js"

const BROWSER_RULES = { "dvukovic/no-instanceof-error": "off" }

const TYPESCRIPT_FILES = [...TS_FILES, "**/*.tsx"]

async function react({ files = REACT_FILES }) {
    const [{ default: reactPlugin }, { default: hooksPlugin }, { reactRules }] = await Promise.all([
        import("eslint-plugin-react"),
        import("eslint-plugin-react-hooks"),
        import("./react.js"),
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

async function next({ files = ALL_JS_TS_FILES }) {
    const [reactConfigs, { default: nextPlugin }, { nextRules }] = await Promise.all([
        react({}),
        import("@next/eslint-plugin-next"),
        import("./next.js"),
    ])

    return [
        ...reactConfigs,
        { plugins: { "@next/next": nextPlugin } },
        { files, rules: { ...BROWSER_RULES, ...nextRules } },
    ]
}

async function node({ files = NODE_FILES }) {
    const [{ default: nodePlugin }, { default: securityPlugin }, { nodeRules }] = await Promise.all(
        [import("eslint-plugin-n"), import("eslint-plugin-security-node"), import("./node.js")],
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

async function vitest({ files = TEST_FILES }) {
    const [{ vitestPlugin }, { vitestRules }] = await Promise.all([
        import("./vitest-plugin.js"),
        import("./vitest.js"),
    ])

    return [
        { plugins: { "@vitest": vitestPlugin } },
        { files, rules: { ...vitestRules, "unicorn/prefer-https": "off" } },
    ]
}

async function jest({ files = TEST_FILES }) {
    const [{ default: jestPlugin }, { jestRules }] = await Promise.all([
        import("eslint-plugin-jest"),
        import("./jest.js"),
    ])

    return [{ plugins: { jest: jestPlugin } }, { files, rules: jestRules }]
}

async function playwright({ files = PLAYWRIGHT_FILES }) {
    const [{ default: playwrightPlugin }, { playwrightRules }] = await Promise.all([
        import("eslint-plugin-playwright"),
        import("./playwright.js"),
    ])

    return [
        { plugins: { playwright: playwrightPlugin } },
        {
            files,
            rules: { ...playwrightRules, "no-await-in-loop": "off", "no-empty-pattern": "off" },
        },
    ]
}

async function storybook({ files = STORY_FILES }) {
    const [reactConfigs, { default: storybookPlugin }, { storybookRules }] = await Promise.all([
        react({}),
        import("eslint-plugin-storybook"),
        import("./storybook.js"),
    ])

    return [
        reactConfigs[0],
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

async function tanstackQuery({ files = ALL_JS_TS_FILES }) {
    const [{ default: queryPlugin }, { tanstackQueryRules }] = await Promise.all([
        import("@tanstack/eslint-plugin-query"),
        import("./tanstack-query.js"),
    ])

    return [{ plugins: { "@tanstack/query": queryPlugin } }, { files, rules: tanstackQueryRules }]
}

async function typescriptStrict({ files = TYPESCRIPT_FILES }) {
    const { typescriptStrictRules } = await import("./typescript-strict.js")

    return [{ files, rules: typescriptStrictRules }]
}

function noBarrels({ files = ALL_JS_TS_FILES }) {
    return [
        { files, rules: { "no-restricted-imports": ["error", { patterns: NO_BARREL_PATTERNS }] } },
    ]
}

export const TOPICS = {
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
