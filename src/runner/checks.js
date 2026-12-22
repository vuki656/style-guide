import { fileURLToPath } from "node:url"

import { checkDashes } from "../tools/dashes.js"
import { DUPLICATES_ARGUMENTS } from "../tools/duplicates.js"
import { findBinary, findBun } from "./binaries.js"
import { allCssPaths, cssPaths, lintPaths, spellingPaths } from "./paths.js"

const DEFAULT_CHECKS = ["lint", "format", "css", "spelling", "unused"]

function configPath(name) {
    return fileURLToPath(new URL(`configs/${name}.js`, import.meta.url))
}

function nodeCommand(binary, args) {
    return { args: [binary, ...args], command: process.execPath }
}

function lint({ fix, paths }) {
    const targets = paths ? lintPaths(paths) : ["."]

    if (targets.length === 0) {
        return null
    }

    return {
        args: [
            "lint",
            "--no-script",
            "--config",
            configPath("lint"),
            "--no-error-on-unmatched-pattern",
            ...(fix ? ["--fix"] : []),
            ...targets,
        ],
        command: findBun(),
    }
}

function format({ config, fix, paths }) {
    return {
        args: [
            "fmt",
            "--no-script",
            "--config",
            fileURLToPath(new URL("../tools/format.json", import.meta.url)),
            "--jsdoc",
            "--ignore-unknown",
            "--no-error-on-unmatched-pattern",
            "--log-level",
            "warn",
            ...(config.formatIgnores ?? []).flatMap((pattern) => {
                return ["--ignore-pattern", pattern]
            }),
            ...(fix ? [] : ["--check"]),
            ...(paths ?? ["."]),
        ],
        command: findBun(),
    }
}

function css({ fix, paths }) {
    const targets = paths ? cssPaths(paths) : allCssPaths(process.cwd())

    if (targets.length === 0) {
        return null
    }

    return nodeCommand(findBinary("stylelint"), [
        "--config",
        configPath("css"),
        "--ignore-path",
        ".gitignore",
        "--allow-empty-input",
        ...(fix ? ["--fix"] : []),
        ...targets,
    ])
}

function spelling({ paths }) {
    return nodeCommand(findBinary("cspell"), [
        "--config",
        configPath("spelling"),
        "--no-progress",
        "--no-summary",
        "--no-must-find-files",
        "--unique",
        ...(paths ? spellingPaths(paths) : ["**"]),
    ])
}

function unused({ paths }) {
    return paths
        ? null
        : nodeCommand(findBinary("knip"), ["--config", configPath("unused"), "--cache"])
}

function duplicates({ paths }) {
    return paths ? null : nodeCommand(findBinary("jscpd"), [...DUPLICATES_ARGUMENTS, "."])
}

function dashes({ paths }) {
    return paths ? null : { run: checkDashes }
}

function types({ config, paths }) {
    return paths
        ? null
        : {
              args: [
                  "check",
                  "--no-script",
                  ...(config.tsconfig ? ["--project", config.tsconfig] : []),
              ],
              command: findBun(),
          }
}

const CHECKS = { css, dashes, duplicates, format, lint, spelling, types, unused }

const FIXING_STAGES = { css: 0, format: 1, lint: 0 }

const LAST_STAGE = 2

function projectCommands({ config, fix, paths }) {
    if (paths) {
        return []
    }

    return Object.entries(config.commands ?? {}).map(([name, entry]) => {
        const { check, fix: fixCommand = check } =
            typeof entry === "string" ? { check: entry } : entry

        return {
            args: [],
            command: fix ? fixCommand : check,
            name,
            shell: true,
            stage: LAST_STAGE,
        }
    })
}

/**
 * The jobs of one run, in stages that run one after the other
 *
 * @param {{
 *     config: import("../types.js").StyleGuideConfig
 *     fix: boolean
 *     only?: string[]
 *     paths?: string[]
 * }} options
 *   - What to run
 *
 * @returns {object[][]} Jobs per stage
 */
export function planJobs(options) {
    const { config, fix, only } = options
    const configured = config.checks ?? DEFAULT_CHECKS
    const commandNames = Object.keys(config.commands ?? {})
    const names = only
        ? only.filter((name) => {
              return !commandNames.includes(name)
          })
        : configured
    const unknown = names.filter((name) => {
        return !CHECKS[name]
    })

    if (unknown.length > 0) {
        throw new Error(
            `Unknown check: ${unknown.join(", ")}. Known: ${[...Object.keys(CHECKS), ...commandNames].join(", ")}`,
        )
    }

    const checks = names.flatMap((name) => {
        const job = CHECKS[name](options)

        return job ? [{ ...job, name, stage: FIXING_STAGES[name] ?? LAST_STAGE }] : []
    })

    const commands = projectCommands(options).filter(({ name }) => {
        return !only || only.includes(name)
    })

    const jobs = [...checks, ...commands]

    if (!fix) {
        return [jobs]
    }

    return [0, 1, LAST_STAGE]
        .map((stage) => {
            return jobs.filter((job) => {
                return job.stage === stage
            })
        })
        .filter((stage) => {
            return stage.length > 0
        })
}
