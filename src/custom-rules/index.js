import { destructurePropsInBody } from "./destructure-props-in-body/destructure-props-in-body.js"
import { documentTodos } from "./document-todos/document-todos.js"
import { nextjsExportName } from "./nextjs-export-name/nextjs-export-name.js"
import { noCommentedOutCode } from "./no-commented-out-code/no-commented-out-code.js"
import { noCrossModuleImports } from "./no-cross-module-imports/no-cross-module-imports.js"
import { noInlinePropTypes } from "./no-inline-prop-types/no-inline-prop-types.js"
import { noInstanceofError } from "./no-instanceof-error/no-instanceof-error.js"
import { noRestrictedDependencies } from "./no-restricted-dependencies/no-restricted-dependencies.js"
import { noT } from "./no-t/no-t.js"
import { noTypesInTsx } from "./no-types-in-tsx/no-types-in-tsx.js"
import { requireProperties } from "./require-properties/require-properties.js"
import { validEnginesNode } from "./valid-engines-node/valid-engines-node.js"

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
}
