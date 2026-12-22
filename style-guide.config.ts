import { defineConfig } from "./src/index.js"

export default defineConfig({
    ignores: ["dist", "src/types.d.ts", "**/fixtures/**"],
    overrides: [
        {
            files: ["src/runner/**"],
            rules: { "n/no-process-env": "off", "sonarjs/no-os-command-from-path": "off" },
        },
    ],
    rules: {
        "dvukovic/no-restricted-dependencies": "off",
    },
    spelling: {
        ignorePaths: ["src/tools/spelling-words.txt"],
        ignoreWords: ["atrule", "bunfig", "bunfig", "musl", "oven", "jscpd"],
    },
    unused: {
        entry: ["src/runner/configs/*.js"],
        ignore: ["src/custom-rules/no-unused-selectors/fixtures/**/*"],
        ignoreDependencies: ["jscpd", "semver", "@types/semver"],
    },
    use: ["node", "vitest"],
})
