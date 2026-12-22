import { tmpdir, userInfo } from "node:os"
import path from "node:path"

import { lock, type LockOptions, unlockSync } from "proper-lockfile"

const POLL_MILLISECONDS = 500

const STALE_MILLISECONDS = 10_000

const LOCK_PATH = path.join(tmpdir(), `style-guide-${userInfo().username}-run.lock`)

function isTaken(error: unknown): boolean {
    return Error.isError(error) && "code" in error && error.code === "ELOCKED"
}

/** Waits until no other full run is going, then holds the lock until the process ends */
export async function takeLock(lockPath = LOCK_PATH): Promise<() => void> {
    let isHeld = true

    const options: LockOptions = {
        lockfilePath: lockPath,
        onCompromised: (error) => {
            isHeld = false
            process.stderr.write(`Lost the lock of this full run: ${error.message}\n`)
        },
        realpath: false,
        stale: STALE_MILLISECONDS,
    }

    try {
        await lock(lockPath, options)
    } catch (error) {
        if (!isTaken(error)) {
            throw error
        }

        process.stderr.write("Another full run is going, waiting for it to finish\n")
        await lock(lockPath, {
            ...options,
            retries: { factor: 1, forever: true, minTimeout: POLL_MILLISECONDS },
        })
    }

    const release = () => {
        if (isHeld) {
            isHeld = false
            unlockSync(lockPath, options)
        }
    }

    process.once("exit", release)

    return release
}
