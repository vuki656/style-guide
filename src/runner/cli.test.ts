import { spawnSync } from "node:child_process"
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { homedir, tmpdir } from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

const CLI = fileURLToPath(new URL("cli.ts", import.meta.url))

const FILES = {
    "package.json": `{ "name": "sample", "type": "module" }\n`,
    "src/sample.css": ".box {\n    color: #ffffff;;\n}\n",
    "src/sample.ts":
        "export function isSame(first: number, second: number) {\n  return first == second\n}\n",
    "style-guide.config.ts": `export default { checks: ["lint", "format", "css", "spelling"], rules: { "package-json/require-license": "off" } }\n`,
    "tsconfig.json": `{ "compilerOptions": { "strict": true }, "include": ["src"] }\n`,
}

describe("style-guide command", () => {
    let folder: string

    function run(...args: string[]) {
        return spawnSync(process.execPath, [CLI, ...args], {
            cwd: folder,
            encoding: "utf8",
            env: { ...process.env, STYLE_GUIDE_MEMORY_LIMITED: "1" },
        })
    }

    beforeEach(() => {
        folder = mkdtempSync(path.join(tmpdir(), "style-guide-cli-"))
        mkdirSync(path.join(folder, "src"))

        for (const [file, content] of Object.entries(FILES)) {
            writeFileSync(path.join(folder, file), content)
        }
    })

    afterEach(() => {
        rmSync(folder, { force: true, recursive: true })
    })

    test("reports each kind of problem on a named file", { timeout: 30_000 }, () => {
        const { status, stdout } = run("check", "src/sample.ts")

        expect(status).toBe(1)
        expect(stdout).toMatch(/FAIL {2}lint/u)
        expect(stdout).toContain("eqeqeq")
        expect(stdout).toMatch(/FAIL {2}format/u)
        expect(stdout).toMatch(/ok {4}spelling/u)
        expect(stdout).not.toContain("css")
    })

    test("fixes formatting", { timeout: 30_000 }, () => {
        run("fix", "--only", "format", "src/sample.ts")

        expect(readFileSync(path.join(folder, "src/sample.ts"), "utf8")).toContain(
            "\n    return first == second\n",
        )
    })

    test("checks types without running the project's own check script", { timeout: 30_000 }, () => {
        const manifest = { name: "sample", scripts: { check: `node ${CLI} check` }, type: "module" }

        writeFileSync(path.join(folder, "package.json"), JSON.stringify(manifest))
        writeFileSync(path.join(folder, "src/sample.ts"), 'export const count: number = "one"\n')

        const { status, stdout } = run("check", "--only", "types")

        expect(status).toBe(1)
        expect(stdout).toContain("TS2322")
    })

    test("leaves files alone that git ignores", { timeout: 30_000 }, () => {
        mkdirSync(path.join(folder, "copies/[id]"), { recursive: true })
        writeFileSync(path.join(folder, "copies/[id]/copy.ts"), FILES["src/sample.ts"])
        writeFileSync(path.join(folder, ".gitignore"), "\\[id\\]\n")
        spawnSync("git", ["init", "--quiet"], { cwd: folder })

        const { stdout } = run("check", "--only", "lint")

        expect(stdout).toContain("src/sample.ts")
        expect(stdout).not.toContain("copy.ts")
    })

    test("runs without a memory limit when there is no user session", { timeout: 30_000 }, () => {
        const { status, stderr, stdout } = spawnSync(
            process.execPath,
            [CLI, "check", "--only", "spelling", "src/sample.ts"],
            { cwd: folder, encoding: "utf8", env: { HOME: homedir(), PATH: process.env.PATH } },
        )

        expect(stderr).toBe("")
        expect(stdout).toMatch(/ok {4}spelling/u)
        expect(status).toBe(0)
    })

    test("exits with 2 when it cannot run", () => {
        expect(run("lint").status).toBe(2)
        expect(run("check", "src/missing.ts")).toMatchObject({
            status: 2,
            stderr: "No such file: src/missing.ts\n",
        })
    })
})
