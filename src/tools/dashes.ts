import { readdirSync, readFileSync, statSync } from "node:fs"
import path from "node:path"

import type { JobResultType } from "../runner/run-jobs.ts"

const DASH_PATTERN = /[—–]/gu

const SCANNED_TREES = [
    { extensions: [".json"], recursive: false, root: "src/i18n/messages" },
    { extensions: [".ts", ".mdx"], recursive: true, root: "src/content" },
]

function collectFiles(root: string, recursive: boolean, extensions: string[]): string[] {
    if (!statSync(root, { throwIfNoEntry: false })) {
        return []
    }

    return readdirSync(root, { recursive, withFileTypes: true })
        .filter((entry) => {
            return entry.isFile() && extensions.includes(path.extname(entry.name))
        })
        .map((entry) => {
            return path.relative(process.cwd(), path.join(entry.parentPath, entry.name))
        })
        .sort((left, right) => {
            return left.localeCompare(right)
        })
}

function findDashes(): string[] {
    const hits: string[] = []

    for (const tree of SCANNED_TREES) {
        for (const file of collectFiles(tree.root, tree.recursive, tree.extensions)) {
            readFileSync(file, "utf8")
                .split("\n")
                .forEach((line, index) => {
                    if (DASH_PATTERN.test(line)) {
                        hits.push(`${file}:${index + 1}: ${line.trim()}`)
                    }

                    DASH_PATTERN.lastIndex = 0
                })
        }
    }

    return hits
}

/** Looks for em and en dashes in messages and content */
export function checkDashes(): JobResultType {
    const hits = findDashes()

    if (hits.length === 0) {
        return { ok: true, output: "" }
    }

    return {
        ok: false,
        output: `${hits.join("\n")}\n${hits.length} em or en dashes found; use a comma, a colon, parentheses or a word\n`,
    }
}
