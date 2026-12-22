import { existsSync, mkdirSync, mkdtempSync, rmSync, utimesSync } from "node:fs"
import { tmpdir } from "node:os"
import path from "node:path"

import { takeLock } from "./lock.ts"

const LAST_REFRESH = new Date(Date.now() - 60_000)

describe("takeLock", () => {
    let folder: string
    let lockPath: string

    beforeEach(() => {
        folder = mkdtempSync(path.join(tmpdir(), "style-guide-lock-"))
        lockPath = path.join(folder, "lock")
    })

    afterEach(() => {
        rmSync(folder, { force: true, recursive: true })
    })

    test("makes a second run wait for the first", async () => {
        const release = await takeLock(lockPath)
        const order: string[] = []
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
        utimesSync(lockPath, LAST_REFRESH, LAST_REFRESH)

        const release = await takeLock(lockPath)

        release()

        expect(existsSync(lockPath)).toBe(false)
    })
})
