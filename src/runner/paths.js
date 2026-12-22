import { spawnSync } from "node:child_process"
import { existsSync, statSync } from "node:fs"
import path from "node:path"

const LINT_EXTENSIONS = new Set([".cjs", ".cts", ".js", ".jsx", ".mjs", ".mts", ".ts", ".tsx"])

export function assertPathsExist(paths) {
    const missing = paths.filter((file) => {
        return !existsSync(file)
    })

    if (missing.length > 0) {
        throw new Error(`No such file: ${missing.join(", ")}`)
    }
}

function isFolder(file) {
    return statSync(file).isDirectory()
}

export function lintPaths(paths) {
    return paths.filter((file) => {
        return (
            isFolder(file) ||
            LINT_EXTENSIONS.has(path.extname(file)) ||
            path.basename(file) === "package.json"
        )
    })
}

export function cssPaths(paths) {
    return paths
        .filter((file) => {
            return isFolder(file) || path.extname(file) === ".css"
        })
        .map((file) => {
            return isFolder(file) ? path.join(file, "**/*.css") : file
        })
}

export function spellingPaths(paths) {
    return paths.map((file) => {
        return isFolder(file) ? path.join(file, "**") : file
    })
}

/**
 * Every CSS file git does not ignore, or a glob outside a git repo
 *
 * @param {string} root - The project's folder
 * @returns {string[]} Paths relative to the project's folder
 */
export function allCssPaths(root) {
    const { status, stdout } = spawnSync(
        "git",
        ["ls-files", "--cached", "--others", "--exclude-standard", "--deduplicate", "-z", "*.css"],
        { cwd: root, encoding: "utf8" },
    )

    if (status !== 0) {
        return ["**/*.css"]
    }

    return stdout.split("\0").filter((file) => {
        return file !== "" && existsSync(path.join(root, file))
    })
}
