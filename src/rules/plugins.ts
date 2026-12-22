import commentsPlugin from "@eslint-community/eslint-plugin-eslint-comments"
import type { TSESLint } from "@typescript-eslint/utils"
import baselinePlugin from "eslint-plugin-baseline-js"
import importPlugin from "eslint-plugin-import-x"
import packageJsonPlugin from "eslint-plugin-package-json"
import promisePlugin from "eslint-plugin-promise"
import sonarPlugin from "eslint-plugin-sonarjs"
import unicornPlugin from "eslint-plugin-unicorn"
import tseslint from "typescript-eslint"

import { customRules } from "../custom-rules/index.ts"

export const BASE_PLUGINS: TSESLint.FlatConfig.Plugins = {
    "@eslint-community/eslint-comments": commentsPlugin,
    "@typescript-eslint": tseslint.plugin,
    "baseline-js": baselinePlugin,
    dvukovic: customRules,
    "import-x": importPlugin,
    "package-json": packageJsonPlugin,
    promise: promisePlugin,
    sonarjs: sonarPlugin,
    unicorn: unicornPlugin,
}

export { default as typescriptParser } from "@typescript-eslint/parser"
