import commentsPlugin from "@eslint-community/eslint-plugin-eslint-comments"
import baselinePlugin from "eslint-plugin-baseline-js"
import importPlugin from "eslint-plugin-import-x"
import packageJsonPlugin from "eslint-plugin-package-json"
import promisePlugin from "eslint-plugin-promise"
import sonarPlugin from "eslint-plugin-sonarjs"
import unicornPlugin from "eslint-plugin-unicorn"
import tseslint from "typescript-eslint"

import { customRules } from "../custom-rules/index.js"

export const BASE_PLUGINS = {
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
