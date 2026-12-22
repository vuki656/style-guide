import tseslint from "typescript-eslint"

import { createEslint, getErrors } from "../test-helpers.ts"

const RULE_ID = "dvukovic/no-t"

const eslint = createEslint({ parser: tseslint.parser, ruleId: RULE_ID })

describe("dvukovic/no-t", () => {
    test("detects single-character type parameter", async () => {
        const code = `function foo<T>(arg: T): T { return arg }\n`

        const results = await eslint.lintText(code, { filePath: "test.ts" })

        const errors = getErrors(results, RULE_ID)

        expect(errors?.length).toBe(1)
    })

    test("detects multiple single-character type parameters", async () => {
        const code = `type Entry<K, V> = { key: K; value: V }\n`

        const results = await eslint.lintText(code, { filePath: "test.ts" })

        const errors = getErrors(results, RULE_ID)

        expect(errors?.length).toBe(2)
    })

    test("allows descriptive type parameters", async () => {
        const code = `function foo<Element>(arg: Element): Element { return arg }\n`

        const results = await eslint.lintText(code, { filePath: "test.ts" })

        const errors = getErrors(results, RULE_ID)

        expect(errors?.length).toBe(0)
    })

    test("allows descriptive type parameters in type alias", async () => {
        const code = `type Entry<Key, Value> = { key: Key; value: Value }\n`

        const results = await eslint.lintText(code, { filePath: "test.ts" })

        const errors = getErrors(results, RULE_ID)

        expect(errors?.length).toBe(0)
    })

    test("detects single-character in interface", async () => {
        const code = `interface Container<T> { value: T }\n`

        const results = await eslint.lintText(code, { filePath: "test.ts" })

        const errors = getErrors(results, RULE_ID)

        expect(errors?.length).toBe(1)
    })

    test("detects single-character in class", async () => {
        const code = `class Box<T> { constructor(public value: T) {} }\n`

        const results = await eslint.lintText(code, { filePath: "test.ts" })

        const errors = getErrors(results, RULE_ID)

        expect(errors?.length).toBe(1)
    })
})
