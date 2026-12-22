import { spawn } from "node:child_process"

export type JobResultType = { ok: boolean; output: string }

type ProcessType = { args: string[]; command: string; shell?: boolean }

type TaskType = { run: () => JobResultType }

export type WorkType = ProcessType | TaskType

export type JobType = WorkType & { name: string; stage: number }

const FAILURE_CODE = 1

export const RUNNING_FLAG = "STYLE_GUIDE_RUNNING"

function runProcess(
    { args, command, shell = false }: ProcessType,
    root: string,
): Promise<JobResultType> {
    return new Promise((resolve) => {
        const chunks: Buffer[] = []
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

        const collect = (chunk: Buffer) => {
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

async function runJob(job: JobType, root: string): Promise<boolean> {
    const startedAt = performance.now()
    const { ok, output } = await ("run" in job ? job.run() : runProcess(job, root))
    const seconds = ((performance.now() - startedAt) / 1000).toFixed(1)

    process.stdout.write(`${ok ? "ok  " : "FAIL"}  ${job.name}  ${seconds}s\n`)

    if (!ok) {
        process.stdout.write(`${output.trimEnd()}\n\n`)
    }

    return ok
}

/** Runs the stages one after the other, and the jobs of a stage at the same time */
export async function runStages(stages: JobType[][], root: string): Promise<number> {
    const results: boolean[] = []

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
