import type { FileSettings } from "cspell"
import type { Linter } from "eslint"
import type { KnipConfig } from "knip"
import type { Config as StylelintConfig } from "stylelint"

type FilesOptionType = { files?: string[] }

type NextIntlOptionsType = {
    additionalFiles?: string[]
    additionalPaths?: { importNames?: string[]; message: string; name: string }[]
    alias?: string
    files?: string[]
    globalErrorFiles?: string[]
    patterns?: { message: string; regex: string }[]
}

export type TopicType =
    | "jest"
    | "next"
    | "next-intl"
    | "no-barrels"
    | "node"
    | "playwright"
    | "react"
    | "storybook"
    | "tanstack-query"
    | "typescript-strict"
    | "vitest"

export type CommandType = string | { check: string; fix?: string }

export type CheckType =
    "css" | "dashes" | "duplicates" | "format" | "lint" | "spelling" | "types" | "unused"

export type StyleGuideConfig = {
    /** Checks to run. Default: css, format, lint, spelling, unused */
    checks?: CheckType[]
    /** The project's own commands to run next to the checks, by name */
    commands?: Record<string, CommandType>
    /** Stylelint settings merged over the shared ones */
    css?: StylelintConfig
    /** Files the formatter leaves alone, on top of .gitignore and .prettierignore */
    formatIgnores?: string[]
    /** Files the linter leaves alone */
    ignores?: string[]
    /** Extra flat config entries, such as the ones from `structure()` */
    lint?: Linter.Config[]
    /** Rules for some files only. They win over `rules` */
    overrides?: { files: string[]; ignores?: string[]; rules: Linter.RulesRecord }[]
    /** Rules for every file. They win over the shared ones */
    rules?: Linter.RulesRecord
    /** Spelling settings merged over the shared ones */
    spelling?: FileSettings
    /** The tsconfig the type-aware rules read. Default: ./tsconfig.json */
    tsconfig?: string
    /** Unused code settings merged over the shared ones */
    unused?: KnipConfig
    /** Rule sets for what the project is built with */
    use?: (TopicType | ["next-intl", NextIntlOptionsType] | [TopicType, FilesOptionType])[]
}
