import { createLintConfig } from "./index.js"
import { TOPICS } from "./topics.js"

const CORE_PREFIX_MISSING = -1

const CUT_RULES = [
    "@stylistic/padding-line-between-statements",
    "perfectionist/sort-objects",
    "sonarjs/no-implicit-dependencies",
    "unicorn/numeric-separators-style",
    "unicorn/prefer-ternary",
]

function mergedRules(configs) {
    return Object.assign(
        {},
        ...configs.map(({ rules }) => {
            return rules ?? {}
        }),
    )
}

function findUnknownRules(configs) {
    const plugins = Object.assign(
        {},
        ...configs.map((config) => {
            return config.plugins ?? {}
        }),
    )

    return Object.keys(mergedRules(configs)).filter((id) => {
        const prefix = Object.keys(plugins)
            .filter((name) => {
                return id.startsWith(`${name}/`)
            })
            .sort((left, right) => {
                return right.length - left.length
            })[0]

        return prefix
            ? !plugins[prefix].rules[id.slice(prefix.length + 1)]
            : id.indexOf("/") !== CORE_PREFIX_MISSING
    })
}

describe("createLintConfig", () => {
    test("only names rules that exist in their plugin", async () => {
        const configs = await createLintConfig({ use: Object.keys(TOPICS) })

        expect(findUnknownRules(configs)).toStrictEqual([])
    })

    test("leaves the stylistic rules out", async () => {
        const rules = mergedRules(await createLintConfig({ use: Object.keys(TOPICS) }))

        expect(
            CUT_RULES.filter((id) => {
                return id in rules
            }),
        ).toStrictEqual([])
    })

    test("loads only the topics in use", async () => {
        const rules = mergedRules(await createLintConfig({}))

        expect(rules).toHaveProperty("eqeqeq")
        expect(rules).toHaveProperty("package-json/valid-name")
        expect(rules).not.toHaveProperty("react/jsx-key")
        expect(rules).not.toHaveProperty("jest/valid-expect")
    })

    test("puts project rules after the shared ones and overrides last", async () => {
        const override = { files: ["src/a.ts"], rules: { eqeqeq: "warn" } }
        const configs = await createLintConfig({
            overrides: [override],
            rules: { eqeqeq: "off", "package-json/require-license": "off" },
        })

        expect(configs.at(-1)).toBe(override)
        expect(configs.at(-2).rules).toStrictEqual({ "package-json/require-license": "off" })
        expect(configs.at(-3).rules).toStrictEqual({ eqeqeq: "off" })
    })

    test("passes options to a topic", async () => {
        const configs = await createLintConfig({ use: [["playwright", { files: ["e2e/*.ts"] }]] })

        expect(
            configs.some(({ files }) => {
                return files?.includes("e2e/*.ts")
            }),
        ).toBe(true)
    })

    test("names the known topics when one is misspelled", async () => {
        await expect(createLintConfig({ use: ["nextjs"] })).rejects.toThrow(
            /"nextjs".*Known: jest/u,
        )
    })
})
