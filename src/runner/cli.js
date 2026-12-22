#!/usr/bin/env node

import { parseArgs } from "node:util"

import { planJobs } from "./checks.js"
import { loadConfig } from "./load-config.js"
import { takeLock } from "./lock.js"
import { runWithMemoryLimit } from "./memory-limit.js"
import { assertPathsExist } from "./paths.js"
import { RUNNING_FLAG, runStages } from "./run-jobs.js"

const USAGE = `Usage: style-guide <check|fix> [--only <check,check>] [files or folders]

  check   report problems
  fix     fix what can be fixed, report the rest

With files or folders, only the checks that work on single files run.
`

const USAGE_ERROR_CODE = 2

async function main() {
    const { positionals, values } = parseArgs({
        allowPositionals: true,
        options: { help: { short: "h", type: "boolean" }, only: { type: "string" } },
    })
    const [command, ...files] = positionals

    if (values.help) {
        process.stdout.write(USAGE)

        return 0
    }

    if (command !== "check" && command !== "fix") {
        process.stderr.write(USAGE)

        return USAGE_ERROR_CODE
    }

    if (process.env[RUNNING_FLAG] === "1") {
        throw new Error("style-guide was started by one of its own checks")
    }

    const root = process.cwd()
    const paths = files.length > 0 ? files : undefined

    assertPathsExist(files)

    const stages = planJobs({
        config: await loadConfig(root),
        fix: command === "fix",
        only: values.only?.split(","),
        paths,
    })

    const limitedStatus = runWithMemoryLimit()

    if (limitedStatus !== null) {
        return limitedStatus
    }

    if (!paths) {
        await takeLock()
    }

    return runStages(stages, root)
}

try {
    process.exitCode = await main()
} catch (error) {
    process.stderr.write(`${error.message}\n`)
    process.exitCode = USAGE_ERROR_CODE
}
