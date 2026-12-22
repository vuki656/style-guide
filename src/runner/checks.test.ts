import type { StyleGuideConfigType } from "../types.ts"
import { planJobs } from "./checks.ts"

type OptionsType = Parameters<typeof planJobs>[0]

function firstProcess(options: OptionsType) {
    const job = planJobs(options)[0]?.[0]

    return job && "command" in job ? job : undefined
}

function namesPerStage(options: Partial<OptionsType>): string[][] {
    return planJobs({ config: {}, fix: false, ...options }).map((stage) => {
        return stage.map(({ name }) => {
            return name
        })
    })
}

describe("planJobs", () => {
    test("runs every default check that has files at once", () => {
        expect(namesPerStage({})).toStrictEqual([["lint", "format", "spelling", "unused"]])
    })

    test("fixes lint, then formats, then reports the rest", () => {
        expect(namesPerStage({ fix: true })).toStrictEqual([
            ["lint"],
            ["format"],
            ["spelling", "unused"],
        ])
    })

    test("runs only the checks that fit the named files", () => {
        expect(namesPerStage({ paths: ["src/index.ts"] })).toStrictEqual([
            ["lint", "format", "spelling"],
        ])
    })

    test("runs the project's own commands with their fix variant", () => {
        const config: StyleGuideConfigType = {
            checks: [],
            commands: { pins: { check: "verify", fix: "repair" } },
        }

        expect(firstProcess({ config, fix: false })?.command).toBe("verify")
        expect(firstProcess({ config, fix: true })?.command).toBe("repair")
    })

    test("runs a named check the project does not run by default", () => {
        expect(namesPerStage({ only: ["types"] })).toStrictEqual([["types"]])
        expect(
            firstProcess({
                config: { tsconfig: "tsconfig.lint.json" },
                fix: false,
                only: ["types"],
            })?.args,
        ).toStrictEqual(["check", "--no-script", "--project", "tsconfig.lint.json"])
    })

    test("narrows to the named checks", () => {
        expect(namesPerStage({ only: ["format"] })).toStrictEqual([["format"]])
    })

    test("rejects names it does not know", () => {
        const config: StyleGuideConfigType = JSON.parse('{ "checks": ["eslint"] }')

        expect(() => {
            return namesPerStage({ only: ["stylelint"] })
        }).toThrow("Unknown check: stylelint")
        expect(() => {
            return namesPerStage({ config })
        }).toThrow("Unknown check: eslint")
    })
})
