import type { TSESLint } from "@typescript-eslint/utils"

export const importsRules: TSESLint.FlatConfig.Rules = {
    "import-x/default": "error",
    "import-x/export": "error",
    "import-x/no-absolute-path": "error",
    "import-x/no-duplicates": "error",
    "import-x/no-dynamic-require": "error",
    "import-x/no-empty-named-blocks": "error",
    "import-x/no-extraneous-dependencies": [
        "error",
        {
            whitelist: ["typescript-eslint"],
        },
    ],
    "import-x/no-mutable-exports": "error",
    "import-x/no-named-as-default": "error",
    "import-x/no-named-as-default-member": "error",
    "import-x/no-named-default": "error",
    "import-x/no-relative-packages": "error",
    "import-x/no-self-import": "error",
    "import-x/no-useless-path-segments": "error",
    "unicorn/no-anonymous-default-export": "error",
    "unicorn/prefer-import-meta-properties": "error",
    "unicorn/prefer-node-protocol": "error",
}
