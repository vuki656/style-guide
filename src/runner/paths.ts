import { spawnSync } from "node:child_process"
import { existsSync, statSync } from "node:fs"
import path from "node:path"

const LINT_EXTENSIONS = new Set([".cjs", ".cts", ".js", ".jsx", ".mjs", ".mts", ".ts", ".tsx"])

export function assertPathsExist(paths: string[]): void {
    const missing = paths.filter((file) => {
        return !existsSync(file)
    })

    if (missing.length > 0) {
        throw new Error(`No such file: ${missing.join(", ")}`)
    }
}

function isFolder(file: string): boolean {
    return statSync(file).isDirectory()
}

export function lintPaths(paths: string[]): string[] {
    return paths.filter((file) => {
        return (
            isFolder(file) ||
            LINT_EXTENSIONS.has(path.extname(file)) ||
            path.basename(file) === "package.json"
        )
    })
}

export function cssPaths(paths: string[]): string[] {
    return paths
        .filter((file) => {
            return isFolder(file) || path.extname(file) === ".css"
        })
        .map((file) => {
            return isFolder(file) ? path.join(file, "**/*.css") : file
        })
}

export function spellingPaths(paths: string[]): string[] {
    return paths.map((file) => {
        return isFolder(file) ? path.join(file, "**") : file
    })
}

function listFiles(root: string, args: string[]): string[] | null {
    const { status, stdout } = spawnSync("git", ["ls-files", "-z", ...args], {
        cwd: root,
        encoding: "utf8",
        maxBuffer: Infinity,
    })

    return status === 0 ? stdout.split("\0").filter(Boolean) : null
}

/** Every CSS file git does not ignore, or a glob outside a git repo */
export function allCssPaths(root: string): string[] {
    const files = listFiles(root, [
        "--cached",
        "--others",
        "--exclude-standard",
        "--deduplicate",
        "*.css",
    ])

    return (
        files?.filter((file) => {
            return existsSync(path.join(root, file))
        }) ?? ["**/*.css"]
    )
}

/** What git ignores, as patterns for the linter, which does not read .gitignore itself */
export function gitIgnoredPatterns(root: string): string[] {
    const ignored = listFiles(root, ["--others", "--ignored", "--exclude-standard", "--directory"])

    return (ignored ?? [])
        .filter((file) => {
            return file !== "./"
        })
        .map((file) => {
            return file.replaceAll(/[!()*?[\\\]{}]/gu, String.raw`\$&`)
        })
}
