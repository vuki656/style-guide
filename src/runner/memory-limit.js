import { spawnSync } from "node:child_process"
import { existsSync } from "node:fs"

const LIMITED_FLAG = "STYLE_GUIDE_MEMORY_LIMITED"

const MEMORY_LIMIT = "30%"

function canLimit() {
    return (
        process.platform === "linux" &&
        process.env[LIMITED_FLAG] !== "1" &&
        existsSync(`/run/user/${process.getuid()}/systemd/private`) &&
        existsSync("/usr/bin/systemd-run")
    )
}

/**
 * Runs this same command again inside a memory limit, where systemd can set one
 *
 * @returns {number | null} The exit code of that run, or null when this process should do the work
 */
export function runWithMemoryLimit() {
    if (!canLimit()) {
        return null
    }

    const { error, status } = spawnSync(
        "/usr/bin/systemd-run",
        [
            "--user",
            "--scope",
            "--quiet",
            "--collect",
            `--property=MemoryMax=${MEMORY_LIMIT}`,
            "--property=MemorySwapMax=0",
            process.execPath,
            ...process.execArgv,
            ...process.argv.slice(1),
        ],
        { env: { ...process.env, [LIMITED_FLAG]: "1" }, stdio: "inherit" },
    )

    return error ? null : (status ?? 1)
}
