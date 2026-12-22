import { defineConfig } from "./src/index.ts"

export default defineConfig({
    ignores: ["dist", "**/fixtures/**"],
    overrides: [
        {
            files: ["src/runner/**"],
            rules: {
                "n/hashbang": ["error", { additionalExecutables: ["src/runner/cli.ts"] }],
                "n/no-process-env": "off",
                "sonarjs/no-os-command-from-path": "off",
            },
        },
    ],
    rules: {
        "dvukovic/no-restricted-dependencies": "off",
    },
    spelling: {
        ignorePaths: ["src/tools/spelling-words.txt"],
        ignoreWords: ["atrule", "bunfig", "musl", "oven", "jscpd"],
    },
    checks: ["format", "lint", "spelling", "types", "unused"],
    unused: {
        entry: [
            "src/index.ts",
            "src/rules/structure.ts",
            "src/tools/lighthouse.cjs",
            "src/runner/configs/*.ts",
        ],
        ignoreBinaries: ["dist/runner/cli.js"],
        ignoreUnresolved: ["bun-types/test-globals"],
        ignore: ["src/custom-rules/no-unused-selectors/fixtures/**/*"],
        ignoreDependencies: ["jscpd", "semver", "@types/semver"],
    },
    use: ["node", "vitest"],
})
