import type { TSESLint } from "@typescript-eslint/utils"

import { destructurePropsInBody } from "./destructure-props-in-body/destructure-props-in-body.ts"
import { documentTodos } from "./document-todos/document-todos.ts"
import { nextjsExportName } from "./nextjs-export-name/nextjs-export-name.ts"
import { noCommentedOutCode } from "./no-commented-out-code/no-commented-out-code.ts"
import { noCrossModuleImports } from "./no-cross-module-imports/no-cross-module-imports.ts"
import { noInlinePropTypes } from "./no-inline-prop-types/no-inline-prop-types.ts"
import { noInstanceofError } from "./no-instanceof-error/no-instanceof-error.ts"
import { noRestrictedDependencies } from "./no-restricted-dependencies/no-restricted-dependencies.ts"
import { noT } from "./no-t/no-t.ts"
import { noTypesInTsx } from "./no-types-in-tsx/no-types-in-tsx.ts"
import { requireProperties } from "./require-properties/require-properties.ts"
import { validEnginesNode } from "./valid-engines-node/valid-engines-node.ts"

export const customRules = {
    rules: {
        "destructure-props-in-body": destructurePropsInBody,
        "document-todos": documentTodos,
        "nextjs-export-name": nextjsExportName,
        "no-commented-out-code": noCommentedOutCode,
        "no-cross-module-imports": noCrossModuleImports,
        "no-inline-prop-types": noInlinePropTypes,
        "no-instanceof-error": noInstanceofError,
        "no-restricted-dependencies": noRestrictedDependencies,
        "no-t": noT,
        "no-types-in-tsx": noTypesInTsx,
        "require-properties": requireProperties,
        "valid-engines-node": validEnginesNode,
    },
} satisfies TSESLint.FlatConfig.Plugin
