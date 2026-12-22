import { planJobs } from "./checks.js"

function namesPerStage(options) {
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
        expect(namesPerStage({ paths: ["src/index.js"] })).toStrictEqual([
            ["lint", "format", "spelling"],
        ])
    })

    test("runs the project's own commands with their fix variant", () => {
        const config = { checks: [], commands: { pins: { check: "verify", fix: "repair" } } }

        expect(planJobs({ config, fix: false })[0][0].command).toBe("verify")
        expect(planJobs({ config, fix: true })[0][0].command).toBe("repair")
    })

    test("runs a named check the project does not run by default", () => {
        expect(namesPerStage({ only: ["types"] })).toStrictEqual([["types"]])
        expect(
            planJobs({
                config: { tsconfig: "tsconfig.lint.json" },
                fix: false,
                only: ["types"],
            })[0][0].args,
        ).toStrictEqual(["check", "--no-script", "--project", "tsconfig.lint.json"])
    })

    test("narrows to the named checks", () => {
        expect(namesPerStage({ only: ["format"] })).toStrictEqual([["format"]])
    })

    test("rejects names it does not know", () => {
        expect(() => {
            return namesPerStage({ only: ["stylelint"] })
        }).toThrow("Unknown check: stylelint")
        expect(() => {
            return namesPerStage({ config: { checks: ["eslint"] } })
        }).toThrow("Unknown check: eslint")
    })
})
