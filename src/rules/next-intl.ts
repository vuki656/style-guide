import type { TSESLint } from "@typescript-eslint/utils"

import type { NextIntlOptionsType, RestrictedPathType } from "../types.ts"
import { NO_BARREL_PATTERNS } from "./no-barrels.ts"

const DEFAULT_ALIAS = "@/i18n/navigation"

const DEFAULT_FILES = ["src/**/*.{ts,tsx}", "e2e/**/*.{ts,tsx}"]

const DEFAULT_GLOBAL_ERROR_FILES = ["**/global-error.tsx"]

/** Paths that force locale-aware navigation instead of the Next.js originals */
function nextIntlPaths(alias: string): RestrictedPathType[] {
    return [
        {
            message: `Use Link from ${alias}.`,
            name: "next/link",
        },
        {
            importNames: ["useRouter", "redirect", "permanentRedirect"],
            message: `Use locale-aware navigation from ${alias}.`,
            name: "next/navigation",
        },
    ]
}

/** Restricts `usePathname` everywhere except global errors */
function nextIntlPathnamePath(alias: string): RestrictedPathType {
    return {
        importNames: ["usePathname"],
        message: `Use usePathname from ${alias}; only global errors read raw locale prefixes.`,
        name: "next/navigation",
    }
}

export function nextIntl(config: NextIntlOptionsType = {}): TSESLint.FlatConfig.ConfigArray {
    const {
        additionalFiles,
        additionalPaths = [],
        alias = DEFAULT_ALIAS,
        files,
        globalErrorFiles = DEFAULT_GLOBAL_ERROR_FILES,
        patterns = NO_BARREL_PATTERNS,
    } = config

    const targetFiles = files ?? [...DEFAULT_FILES, ...(additionalFiles ?? [])]
    const paths = [...nextIntlPaths(alias), ...additionalPaths]

    return [
        {
            files: targetFiles,
            rules: {
                "no-restricted-imports": ["error", { paths, patterns }],
            },
        },
        {
            files: targetFiles,
            ignores: globalErrorFiles,
            rules: {
                "no-restricted-imports": [
                    "error",
                    { paths: [...paths, nextIntlPathnamePath(alias)], patterns },
                ],
            },
        },
    ]
}
