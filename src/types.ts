import type { TSESLint } from "@typescript-eslint/utils"
import type { FileSettings } from "cspell"
import type { KnipConfiguration } from "knip"
import type { Config as StylelintConfig } from "stylelint"

export type FilesOptionType = { files?: string[] }

export type RestrictedPathType = { importNames?: string[]; message: string; name: string }

export type RestrictedPatternType = { message: string; regex: string }

export type NextIntlOptionsType = {
    additionalFiles?: string[]
    additionalPaths?: RestrictedPathType[]
    alias?: string
    files?: string[]
    globalErrorFiles?: string[]
    patterns?: RestrictedPatternType[]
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

type CommandType = string | { check: string; fix?: string }

export type CheckType =
    "css" | "dashes" | "duplicates" | "format" | "lint" | "spelling" | "types" | "unused"

export type StyleGuideConfigType = {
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
    lint?: TSESLint.FlatConfig.ConfigArray
    /** Rules for some files only. They win over `rules` */
    overrides?: { files: string[]; ignores?: string[]; rules: TSESLint.FlatConfig.Rules }[]
    /** Rules for every file. They win over the shared ones */
    rules?: TSESLint.FlatConfig.Rules
    /** Spelling settings merged over the shared ones */
    spelling?: FileSettings
    /** The tsconfig the type-aware rules read. Default: ./tsconfig.json */
    tsconfig?: string
    /** Unused code settings merged over the shared ones */
    unused?: KnipConfiguration
    /** Rule sets for what the project is built with */
    use?: (TopicType | ["next-intl", NextIntlOptionsType] | [TopicType, FilesOptionType])[]
}
