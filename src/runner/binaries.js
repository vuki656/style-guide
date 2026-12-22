import { existsSync, readFileSync } from "node:fs"
import path from "node:path"

const MUSL_LOADERS = ["/lib/ld-musl-x86_64.so.1", "/lib/ld-musl-aarch64.so.1"]

function isMusl() {
    return MUSL_LOADERS.some((loader) => {
        return existsSync(loader)
    })
}

function parentFolders(folder) {
    const parent = path.dirname(folder)

    return parent === folder ? [folder] : [folder, ...parentFolders(parent)]
}

function findPackage(name) {
    const folder = parentFolders(import.meta.dirname)
        .map((parent) => {
            return path.join(parent, "node_modules", name)
        })
        .find((candidate) => {
            return existsSync(path.join(candidate, "package.json"))
        })

    if (!folder) {
        throw new Error(`${name} is not installed`)
    }

    return folder
}

export function findBinary(packageName, binaryName = packageName) {
    const folder = findPackage(packageName)
    const { bin } = JSON.parse(readFileSync(path.join(folder, "package.json"), "utf8"))

    return path.join(folder, typeof bin === "string" ? bin : bin[binaryName])
}

export function findBun() {
    const architecture = process.arch === "arm64" ? "aarch64" : process.arch
    const suffix = isMusl() ? "-musl" : ""
    const executable = process.platform === "win32" ? "bun.exe" : "bun"
    const platformPackage = findPackage(`@oven/bun-${process.platform}-${architecture}${suffix}`)

    const candidates = [
        path.join(platformPackage, "bin", executable),
        path.join(findPackage("bun"), "bin/bun.exe"),
    ]

    const binary = candidates.find((candidate) => {
        return existsSync(candidate)
    })

    if (!binary) {
        throw new Error("bun is installed without its program")
    }

    return binary
}
