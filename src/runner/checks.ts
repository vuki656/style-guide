import path from "node:path"
import { fileURLToPath } from "node:url"

import type { CheckType, StyleGuideConfigType } from "../types.ts"
import { checkDashes } from "../tools/dashes.ts"
import { DUPLICATES_ARGUMENTS } from "../tools/duplicates.ts"
import { findBinary, findBun } from "./binaries.ts"
import { allCssPaths, cssPaths, lintPaths, spellingPaths } from "./paths.ts"
import type { JobType, WorkType } from "./run-jobs.ts"

type PlanOptionsType = {
    config: StyleGuideConfigType
    fix: boolean
    only?: string[]
    paths?: string[]
}

type PlannerType = (options: PlanOptionsType) => WorkType | null

const DEFAULT_CHECKS: CheckType[] = ["lint", "format", "css", "spelling", "unused"]

function configPath(name: string): string {
    return fileURLToPath(
        new URL(`configs/${name}${path.extname(import.meta.url)}`, import.meta.url),
    )
}

function nodeCommand(binary: string, args: string[]): WorkType {
    return { args: [binary, ...args], command: process.execPath }
}

function lint({ fix, paths }: PlanOptionsType): WorkType | null {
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

function format({ config, fix, paths }: PlanOptionsType): WorkType {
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

function css({ fix, paths }: PlanOptionsType): WorkType | null {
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

function spelling({ paths }: PlanOptionsType): WorkType {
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

function unused({ paths }: PlanOptionsType): WorkType | null {
    return paths
        ? null
        : nodeCommand(findBinary("knip"), ["--config", configPath("unused"), "--cache"])
}

function duplicates({ paths }: PlanOptionsType): WorkType | null {
    return paths ? null : nodeCommand(findBinary("jscpd"), [...DUPLICATES_ARGUMENTS, "."])
}

function dashes({ paths }: PlanOptionsType): WorkType | null {
    return paths ? null : { run: checkDashes }
}

function types({ config, paths }: PlanOptionsType): WorkType | null {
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

const CHECKS: Record<CheckType, PlannerType> = {
    css,
    dashes,
    duplicates,
    format,
    lint,
    spelling,
    types,
    unused,
}

const FIXING_STAGES: Partial<Record<CheckType, number>> = { css: 0, format: 1, lint: 0 }

const LAST_STAGE = 2

function isCheckName(name: string): name is CheckType {
    return Object.hasOwn(CHECKS, name)
}

function projectCommands({ config, fix, paths }: PlanOptionsType): JobType[] {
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

/** The jobs of one run, in stages that run one after the other */
export function planJobs(options: PlanOptionsType): JobType[][] {
    const { config, fix, only } = options
    const configured = config.checks ?? DEFAULT_CHECKS
    const commandNames = Object.keys(config.commands ?? {})
    const names: string[] = only
        ? only.filter((name) => {
              return !commandNames.includes(name)
          })
        : configured
    const unknown = names.filter((name) => {
        return !isCheckName(name)
    })

    if (unknown.length > 0) {
        throw new Error(
            `Unknown check: ${unknown.join(", ")}. Known: ${[...Object.keys(CHECKS), ...commandNames].join(", ")}`,
        )
    }

    const checkNames = names.filter((name) => {
        return isCheckName(name)
    })

    const checks = checkNames.flatMap((name) => {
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
