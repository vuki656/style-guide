import path from "node:path"

import stylelint from "stylelint"

import { createCssConfig } from "./index.js"

async function findRules(code, css, file = "src/sample.css") {
    const root = process.cwd()
    const { results } = await stylelint.lint({
        code,
        codeFilename: path.join(root, file),
        config: createCssConfig({ css }, root),
    })

    return results.flatMap(({ warnings }) => {
        return warnings.map(({ rule }) => {
            return rule
        })
    })
}

describe("createCssConfig", () => {
    test("catches invalid values and leaves the order of properties alone", async () => {
        const rules = await findRules("a { width: 1px; color: #zzzzzz; }")

        expect(rules).toContain("color-no-invalid-hex")
        expect(rules.join(" ")).not.toContain("order")
    })

    test("reads override files from the project's folder", async () => {
        const css = {
            overrides: [{ files: ["src/variables.css"], rules: { "color-no-hex": null } }],
            rules: { "color-no-hex": true },
        }
        const code = "a { color: #ffffff; }"

        await expect(findRules(code, css)).resolves.toStrictEqual(["color-no-hex"])
        await expect(findRules(code, css, "src/variables.css")).resolves.toStrictEqual([])
    })
})
