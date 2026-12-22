# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this
repository.

## Project Overview

This is `@dvukovic/style-guide`, a personal style guide package: one `style-guide` command and one
`style-guide.config.ts` per project for linting, formatting, CSS, spelling, unused code and copied
code. Published to npm and consumed by other projects.

## Commands

```bash
bun run check       # Every check, on this repo itself
bun run fix         # Fix what can be fixed, report the rest
bun run test        # Tests
bun run build       # Type declarations (dist/)
bun run release     # Publish a new version (release-it)
```

Bun installs the packages. `bunfig.toml` holds back package versions younger than 3 days.

The source is TypeScript that Node and Bun run as is: only erasable syntax, and relative imports end in
`.ts`. The published package holds the compiled `dist/`, since Node does not run TypeScript from
`node_modules`.

## Architecture

- `src/rules/` - Lint rules by topic. `base/` applies to every file and is split by what the rules
  are for (bugs, limits, security, consistency and so on). `topics.ts` maps each `use` entry to its
  plugins, files and rules. `index.ts` puts a project's lint config together.
- `src/custom-rules/` - Our own rules, one folder each with its test.
- `src/tools/` - Settings for the other tools, each a function from the project's config to the
  tool's config.
- `src/runner/` - The command. `cli.ts` reads the arguments, `checks.ts` plans the jobs,
  `run-jobs.ts` runs them, `lock.ts` keeps full runs apart, `memory-limit.ts` caps memory.
  `configs/` holds the files the tools load: each reads the project's `style-guide.config.ts` from
  the working directory.

Plugins of a topic load only when the project uses it.

## Choosing rules

- A rule stays if breaking it could cause a bug, a messy structure, or two ways of doing the same
  thing across files. Rules that only change how code looks stay out. (2026-12-22)
- Bun gives rules written in JavaScript almost no type information. A plugin rule that needs types
  either reports nothing or reports falsely, so it stays out; typescript-eslint's rules are built
  into Bun and do work. (2026-12-22)

## Testing

Tests run with `bun test`, using its global `describe`, `test` and `expect`. `src/rules/rules.test.ts` checks that every rule named exists
in its plugin.

## Release Process

Uses release-it with GitHub Actions. On push to master, CI runs lint + test, then release job
publishes to npm with provenance.

## Coding Style

- No code comments in source files

## Naming Other Projects

- Never name a project, repo, client or company that uses this package anywhere: commit messages,
  code, tests, docs, changelog or release notes. Describe the change itself ("barrel import layers
  match a feature-folder layout"), not who asked for it. (2026-11-28: owner; the package is
  public and earlier commits named the projects that use it)
