# @dvukovic/style-guide

One command and one config file for linting, formatting, CSS, spelling, unused code and copied code.

## Setup

```bash
yarn add -D @dvukovic/style-guide
```

It brings its own Bun, Stylelint, cspell, Knip and jscpd. Create `style-guide.config.ts`:

```ts
import { defineConfig } from "@dvukovic/style-guide"

export default defineConfig({
    use: ["next", "vitest"],
    ignores: ["storybook-static"],
    rules: { "max-lines": "off" },
    spelling: { language: "en,hr", ignoreWords: ["acme"] },
})
```

And add the scripts to `package.json`:

```json
{
    "scripts": {
        "lint": "style-guide check",
        "lint:fix": "style-guide fix"
    }
}
```

## Command

```bash
style-guide check                    # report problems
style-guide fix                      # fix what can be fixed, report the rest
style-guide fix src/a.ts src/ui      # only these files, with the checks that work on single files
style-guide check --only lint,css    # only these checks
```

It exits with 1 when a check fails and with 2 when it cannot run.

Checks run at the same time. With `fix`, linting and CSS go first, then formatting, then the rest.
On Linux with systemd a run may use at most 30% of the memory, and full runs wait for each other.

## Checks

| Name         | What it does                                           | Runs by default |
| ------------ | ------------------------------------------------------ | --------------- |
| `lint`       | `bun lint`, type-aware rules included                  | yes             |
| `format`     | `bun fmt`                                              | yes             |
| `css`        | Stylelint                                              | yes             |
| `spelling`   | cspell                                                 | yes             |
| `unused`     | Knip                                                   | yes             |
| `types`      | `bun check`, with `tsconfig`                           | no              |
| `duplicates` | jscpd on `src`                                         | no              |
| `dashes`     | em and en dashes in `src/i18n/messages`, `src/content` | no              |

Set `checks` to choose others. `--only` can name any of them, so a project can have
`"typecheck": "style-guide check --only types"`.

## Config

| Key             | What it holds                                                                   |
| --------------- | ------------------------------------------------------------------------------- |
| `use`           | Rule sets for what the project is built with, see below                         |
| `checks`        | Checks to run                                                                   |
| `commands`      | The project's own commands, `{ name: "command" }` or `{ name: { check, fix } }` |
| `ignores`       | Files the linter leaves alone                                                   |
| `formatIgnores` | Files the formatter leaves alone, on top of `.gitignore` and `.prettierignore`  |
| `rules`         | Rules for every file, they win over the shared ones                             |
| `overrides`     | Rules for some files, they win over `rules`                                     |
| `lint`          | Extra flat config entries                                                       |
| `tsconfig`      | The tsconfig the type-aware rules read, `./tsconfig.json` by default            |
| `css`           | Stylelint settings                                                              |
| `spelling`      | cspell settings                                                                 |
| `unused`        | Knip settings                                                                   |

Entries for `use`: `react`, `next` (with `react`), `next-intl`, `node`, `vitest`, `jest`,
`playwright`, `storybook`, `tanstack-query`, `typescript-strict` and `no-barrels`. TypeScript and
package.json rules are always on. An entry takes options as a pair:

```ts
use: ["next", ["playwright", { files: ["**/*.spec.ts"] }]]
```

A rule's options are replaced, not merged. `RESTRICTED_SYNTAX` and `NO_BARREL_PATTERNS` are exported
so a project can spread them into its own options.

In a monorepo, each workspace with code has its own config. The root can hold one that runs only
`spelling` and `unused`.

## Project structure

`@dvukovic/style-guide/structure` checks folders and file contents with
[eslint-plugin-project-structure](https://github.com/Igorkowalski94/eslint-plugin-project-structure):

```ts
import { folderStructure, projectStructure } from "@dvukovic/style-guide/structure"

export default defineConfig({
    lint: projectStructure({
        folderStructure: folderStructure({
            ignorePatterns: ["src/__generated__/**"],
            src: [{ name: "content", children: [{ ruleId: "functionFolder" }] }],
        }),
    }),
})
```

`folderStructure()` takes extra children per container: `root`, `src`, `shared`, `constants`,
`modules` and `ui`. In a monorepo, pass `projectRoot` (for example `"apps/web"`) to
`projectStructure()`.

## Lighthouse CI

Create `lighthouserc.cjs`:

```js
const { core } = require("@dvukovic/style-guide/lighthouse")

module.exports = core()
```

URLs come from `SEO_LH_URLS`, and `SEO_LH_INP=1` adds the interaction assertion. Both can be passed
as `core({ inp, urls })` instead.

## License

MIT
