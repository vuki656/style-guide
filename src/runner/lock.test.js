import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import path from "node:path"

import { takeLock } from "./lock.js"

const DEAD_PID = "4194305"

describe("takeLock", () => {
    let folder
    let lockPath

    beforeEach(() => {
        folder = mkdtempSync(path.join(tmpdir(), "style-guide-lock-"))
        lockPath = path.join(folder, "lock")
    })

    afterEach(() => {
        rmSync(folder, { force: true, recursive: true })
    })

    test("makes a second run wait for the first", async () => {
        const release = await takeLock(lockPath)
        const order = []
        const second = takeLock(lockPath).then((releaseSecond) => {
            order.push("second")
            releaseSecond()

            return null
        })

        order.push("first")
        release()
        await second

        expect(order).toStrictEqual(["first", "second"])
    })

    test("takes over the lock of a run that died", async () => {
        mkdirSync(lockPath)
        writeFileSync(path.join(lockPath, "pid"), DEAD_PID)

        const release = await takeLock(lockPath)

        release()

        expect(existsSync(lockPath)).toBe(false)
    })
})
