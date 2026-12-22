import { spawnSync } from "node:child_process"
import { existsSync } from "node:fs"

const LIMITED_FLAG = "STYLE_GUIDE_MEMORY_LIMITED"

const MEMORY_LIMIT = "30%"

const SYSTEMD_RUN = "/usr/bin/systemd-run"

const SCOPE_ARGUMENTS = [
    "--user",
    "--scope",
    "--quiet",
    "--collect",
    `--property=MemoryMax=${MEMORY_LIMIT}`,
    "--property=MemorySwapMax=0",
]

function canLimit(): boolean {
    return (
        process.platform === "linux" &&
        process.env[LIMITED_FLAG] !== "1" &&
        existsSync(SYSTEMD_RUN) &&
        spawnSync(SYSTEMD_RUN, [...SCOPE_ARGUMENTS, "/usr/bin/true"], { stdio: "ignore" })
            .status === 0
    )
}

/** Runs this same command again inside a memory limit. Null when this process should do the work */
export function runWithMemoryLimit(): number | null {
    if (!canLimit()) {
        return null
    }

    const { error, status } = spawnSync(
        SYSTEMD_RUN,
        [...SCOPE_ARGUMENTS, process.execPath, ...process.execArgv, ...process.argv.slice(1)],
        { env: { ...process.env, [LIMITED_FLAG]: "1" }, stdio: "inherit" },
    )

    return error ? null : (status ?? 1)
}
