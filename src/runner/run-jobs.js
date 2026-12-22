import { spawn } from "node:child_process"

const FAILURE_CODE = 1

export const RUNNING_FLAG = "STYLE_GUIDE_RUNNING"

function runProcess({ args, command, shell = false }, root) {
    return new Promise((resolve) => {
        const chunks = []
        const child = spawn(command, args, {
            cwd: root,
            env: {
                ...process.env,
                [RUNNING_FLAG]: "1",
                ...(process.stdout.isTTY ? { FORCE_COLOR: "1" } : {}),
            },
            shell,
            stdio: ["ignore", "pipe", "pipe"],
        })

        const collect = (chunk) => {
            chunks.push(chunk)
        }

        child.stdout.on("data", collect)
        child.stderr.on("data", collect)
        child.on("error", (error) => {
            resolve({ ok: false, output: `${error.message}\n` })
        })
        child.on("close", (code, signal) => {
            const output = Buffer.concat(chunks).toString("utf8")

            resolve({
                ok: code === 0,
                output: signal ? `${output}Stopped by ${signal}\n` : output,
            })
        })
    })
}

async function runJob(job, root) {
    const startedAt = performance.now()
    const { ok, output } = await (job.run ? job.run() : runProcess(job, root))
    const seconds = ((performance.now() - startedAt) / 1000).toFixed(1)

    process.stdout.write(`${ok ? "ok  " : "FAIL"}  ${job.name}  ${seconds}s\n`)

    if (!ok) {
        process.stdout.write(`${output.trimEnd()}\n\n`)
    }

    return ok
}

/**
 * Runs the stages one after the other, and the jobs of a stage at the same time
 *
 * @param {object[][]} stages - Jobs per stage
 * @param {string} root - The project's folder
 * @returns {Promise<number>} Exit code
 */
export async function runStages(stages, root) {
    const results = []

    for (const stage of stages) {
        results.push(
            // eslint-disable-next-line no-await-in-loop -- a stage starts when the one before it is done
            ...(await Promise.all(
                stage.map((job) => {
                    return runJob(job, root)
                }),
            )),
        )
    }

    return results.every(Boolean) ? 0 : FAILURE_CODE
}
