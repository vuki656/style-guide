import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir, userInfo } from "node:os"
import path from "node:path"
import { setTimeout as wait } from "node:timers/promises"

const POLL_MILLISECONDS = 500

const LOCK_PATH = path.join(tmpdir(), `style-guide-${userInfo().username}.lock`)

function isRunning(pid) {
    try {
        process.kill(pid, 0)

        return true
    } catch (error) {
        return error.code === "EPERM"
    }
}

function readOwner(lockPath) {
    try {
        return Number(readFileSync(path.join(lockPath, "pid"), "utf8"))
    } catch {
        return null
    }
}

function tryLock(lockPath) {
    try {
        mkdirSync(lockPath)
    } catch (error) {
        if (error.code === "EEXIST") {
            return false
        }

        throw error
    }

    writeFileSync(path.join(lockPath, "pid"), String(process.pid))

    return true
}

/**
 * Waits until no other full run is going, then holds the lock until the process ends
 *
 * @param {string} [lockPath] - Where the lock is
 * @returns {Promise<() => void>} Releases the lock
 */
export async function takeLock(lockPath = LOCK_PATH) {
    let isAnnounced = false
    let ownerlessPolls = 0

    while (!tryLock(lockPath)) {
        const owner = readOwner(lockPath)

        ownerlessPolls = owner ? 0 : ownerlessPolls + 1

        if ((owner && !isRunning(owner)) || ownerlessPolls > 4) {
            rmSync(lockPath, { force: true, recursive: true })

            continue
        }

        if (!isAnnounced) {
            isAnnounced = true
            process.stderr.write("Another full run is going, waiting for it to finish\n")
        }

        // eslint-disable-next-line no-await-in-loop -- polls until the lock is free
        await wait(POLL_MILLISECONDS)
    }

    const release = () => {
        if (readOwner(lockPath) === process.pid) {
            rmSync(lockPath, { force: true, recursive: true })
        }
    }

    process.once("exit", release)

    return release
}
