# Changelog

All notable changes to this project will be documented in this file.


## [1.1.0](https://github.com/vuki656/style-guide/compare/v1.0.1...v1.1.0) (2026-12-22)

### Code Refactoring

* typescript source, compiled for npm, and a memory limit that never fails a run ([b6259ce](https://github.com/vuki656/style-guide/commit/b6259cedfd6d579ac53eb4dec4512f09005f3688))

## [1.0.1](https://github.com/vuki656/style-guide/compare/v1.0.0...v1.0.1) (2026-12-22)

### Bug Fixes

* spelling results follow changes to the project's word list ([2e604be](https://github.com/vuki656/style-guide/commit/2e604be87eba7628cbe7fbbcb52688b10075ff53))

## [1.0.0](https://github.com/vuki656/style-guide/compare/v0.42.0...v1.0.0) (2026-12-22)

### ⚠ BREAKING CHANGES

* projects use style-guide.config.ts and the style-guide check and fix commands instead of separate eslint, prettier, stylelint, cspell, knip and jscpd configs. Stylistic, duplicate, mobx, aws and turbo rules are gone, and so is the init command.

### Features

* no-unused-selectors also reads the component's columns file ([84b2e4f](https://github.com/vuki656/style-guide/commit/84b2e4f477cbf5c635102c0bca6fff59c049e9b9))
* one style-guide command and config file, on bun's linter and formatter ([e1b1d11](https://github.com/vuki656/style-guide/commit/e1b1d1197128de5b7e6410cd8967a40293bf2cf9))
* type check, and bun for installs, tests and ci ([99b8947](https://github.com/vuki656/style-guide/commit/99b8947747b5ea4a1de9279c6355ebd9642502fe))

### Bug Fixes

* the linter skips what git ignores ([6ee0866](https://github.com/vuki656/style-guide/commit/6ee0866fb766a5af44defe43e790a58a87e6f60e))

## [0.42.0](https://github.com/vuki656/style-guide/compare/v0.41.0...v0.42.0) (2026-12-03)

### Features

* turn off promise-function-async in ts files, its autofix wraps prisma statements in plain promises that run outside a transaction ([f0a0762](https://github.com/vuki656/style-guide/commit/f0a0762f3ddcb7022ae2a64898722d97e5ded074))

## [0.41.0](https://github.com/vuki656/style-guide/compare/v0.40.2...v0.41.0) (2026-11-25)

### Features

* check src/ui for inline prop types and types in tsx files by default ([69f91cb](https://github.com/vuki656/style-guide/commit/69f91cb20e82571bc4b0908f91cbc3444aabaebd))
* utils files export only camelCase functions ([e0230a9](https://github.com/vuki656/style-guide/commit/e0230a9c0fc0eb48453c7a94557a1b0fd9b9021c))

## [0.40.2](https://github.com/vuki656/style-guide/compare/v0.40.1...v0.40.2) (2026-11-23)

### Bug Fixes

* barrel import layers match the current izracuni and liber-website folders ([97d2f32](https://github.com/vuki656/style-guide/commit/97d2f329c6a54387619eed99f1d5996df587b8c0))
* report prefer-called-with without an autofix that writes an argument-less call ([18eb48d](https://github.com/vuki656/style-guide/commit/18eb48d0546b96eab962c5d82fffca7095228aa7))

## [0.40.1](https://github.com/vuki656/style-guide/compare/v0.40.0...v0.40.1) (2026-10-07)

### Bug Fixes

* use the default node versions in the package json config ([2ecb2fb](https://github.com/vuki656/style-guide/commit/2ecb2fbf81adf31bca6608d4bcfbc80ab8027ae7))

## [0.40.0](https://github.com/vuki656/style-guide/compare/v0.39.0...v0.40.0) (2026-10-07)

### Features

* allow node 26 in valid-engines-node ([9de8694](https://github.com/vuki656/style-guide/commit/9de8694afafbbd1c73b1fdeac7d26a5342b53271))

## [0.39.0](https://github.com/vuki656/style-guide/compare/v0.38.1...v0.39.0) (2026-10-02)

### Features

* allow e2e setup files, empty fixture patterns and three more playwright rules ([bfb9857](https://github.com/vuki656/style-guide/commit/bfb985738f3f24c562e931c272a4f45c90665f16))

## [0.38.1](https://github.com/vuki656/style-guide/compare/v0.38.0...v0.38.1) (2026-10-02)

### Bug Fixes

* allow Error.isError in node and instanceof Error in react and next ([c683b83](https://github.com/vuki656/style-guide/commit/c683b83a1b7f344f549e2617fe8731ec271f98a2))

## [0.38.0](https://github.com/vuki656/style-guide/compare/v0.37.3...v0.38.0) (2026-10-01)

### Features

* add projectRoot and hooks, variants and stories files to project structure ([f78df2b](https://github.com/vuki656/style-guide/commit/f78df2bde22200bd08eeced07f3dbcafc3e3a96b))

### Bug Fixes

* turn off promise-function-async for tsx ([a2460e3](https://github.com/vuki656/style-guide/commit/a2460e3f4a1bb7c05f3f633999419cd94767e8e7))

## [0.37.3](https://github.com/vuki656/style-guide/compare/v0.37.2...v0.37.3) (2026-09-28)

### Bug Fixes

* make number literal case match prettier ([f138c50](https://github.com/vuki656/style-guide/commit/f138c5006361d3a094a29d676fc0669681375fee))

## [0.37.2](https://github.com/vuki656/style-guide/compare/v0.37.1...v0.37.2) (2026-09-20)

### Bug Fixes

* lighthosue set throttling method to devtools ([74a612c](https://github.com/vuki656/style-guide/commit/74a612c9363a9cf1b8df4e9e20640e678e21a32a))

## [0.37.1](https://github.com/vuki656/style-guide/compare/v0.37.0...v0.37.1) (2026-09-20)

### Bug Fixes

* remove unsupported eslint rules ([16022cf](https://github.com/vuki656/style-guide/commit/16022cf710b54895648bb3ef13fb52d6b475fa5e))

## [0.37.0](https://github.com/vuki656/style-guide/compare/v0.36.0...v0.37.0) (2026-09-13)

### Features

* **stylelint:** allow em for letter-spacing and mm for print margins ([5719c5c](https://github.com/vuki656/style-guide/commit/5719c5cd4bdcab6b43195be42d6939ea49054ecd))

## [0.36.0](https://github.com/vuki656/style-guide/compare/v0.35.0...v0.36.0) (2026-09-13)

### Features

* **eslint:** scripts may log values with newlines ([dd2373d](https://github.com/vuki656/style-guide/commit/dd2373de60b04cc7bfc41c5e1db18167ce5bc2d1))

## [0.35.0](https://github.com/vuki656/style-guide/compare/v0.34.1...v0.35.0) (2026-09-13)

### Features

* **eslint:** raise vitest max-expects to 8 ([477702a](https://github.com/vuki656/style-guide/commit/477702a8fd8e17f8b34d28b876e50f502501b72f))
* **eslint:** scripts may print, read env and exit ([eb8533d](https://github.com/vuki656/style-guide/commit/eb8533da141cc181bea7d7ed76ed8a060483ea13))

### Bug Fixes

* **eslint:** allow http fixtures in vitest files ([fc2c794](https://github.com/vuki656/style-guide/commit/fc2c794fcc94a603b08cab257cdf5a8e1f58a6d9))
* **eslint:** playwright rules only on e2e and page files, not unit tests ([5713cab](https://github.com/vuki656/style-guide/commit/5713caba2d581b7663833361d57015fa5753dce0))
* **eslint:** turn off unicorn/prefer-iterator-concat, Iterator.concat is not in node or typescript yet ([0f1203f](https://github.com/vuki656/style-guide/commit/0f1203f8ead85c59e29b0b77c8da8a79b68fd459))

## [0.34.1](https://github.com/vuki656/style-guide/compare/v0.34.0...v0.34.1) (2026-09-12)

## [0.34.0](https://github.com/vuki656/style-guide/compare/v0.33.0...v0.34.0) (2026-09-12)

### Features

* add check dashes command ([39c9dfe](https://github.com/vuki656/style-guide/commit/39c9dfef9f6d8d23ce9d69a92c61b35cfef3ae67))
* add file composition rules ([7f88343](https://github.com/vuki656/style-guide/commit/7f88343d0c05a360435130b37bd9ad61d71ebc6d))
* add jscpd config and generator ([a81496f](https://github.com/vuki656/style-guide/commit/a81496f1a382779b864f3d8ee83895b18079e159))
* add lighthouse ci config ([798d68d](https://github.com/vuki656/style-guide/commit/798d68d1a87ad45f42f3b31a13bf1f18ca9ac088))
* add mantine stylelint overrides ([463293d](https://github.com/vuki656/style-guide/commit/463293d3e276a6a0bec16aa882b25b131b517ddf))
* add next intl navigation config ([b4db998](https://github.com/vuki656/style-guide/commit/b4db9982241b62726f495b7e0e851815774e0862))
* add no barrels config ([56bd6b7](https://github.com/vuki656/style-guide/commit/56bd6b72a0661ac2b8812cb7b60681f237611909))
* add project structure folder rules and config ([f4cb741](https://github.com/vuki656/style-guide/commit/f4cb741c87d403f69e65ab85f516ee9cc5155925))
* export folder suffix patterns ([0224b34](https://github.com/vuki656/style-guide/commit/0224b343a86ea560abbc377e368da6d89e2e72f9))
* export restricted syntax selectors and ban wildcard re-exports ([a491646](https://github.com/vuki656/style-guide/commit/a491646659f88283a34fa3598db1cddf2e400cff))
* keep helpers out of component files ([58cb9cb](https://github.com/vuki656/style-guide/commit/58cb9cb2b356832b950fa51e5ec84317e796848b))
* pad multiline declarations and translation hooks ([3640d66](https://github.com/vuki656/style-guide/commit/3640d66a706f046dea23ad3920cd37df76946988))
* share the folder structure skeleton ([e6b63be](https://github.com/vuki656/style-guide/commit/e6b63be75daa058525f71f730a62682ef6475ab4))

### Bug Fixes

* resolve lint findings in new configs ([3c212fc](https://github.com/vuki656/style-guide/commit/3c212fc9df443577125f7de2a83ae848f7da668c))

### Code Refactoring

* shorten config doc comments ([9c518f3](https://github.com/vuki656/style-guide/commit/9c518f3373365e2b9f22b9110c91a9350c29d5de))
* split project structure into plugin and config ([d97a76e](https://github.com/vuki656/style-guide/commit/d97a76eef860bbd58a410a13e7f9acee483c5908))

## [0.33.0](https://github.com/vuki656/style-guide/compare/v0.32.0...v0.33.0) (2026-09-02)

### Features

* match e2e files and expect-prefixed helpers in playwright config ([6cc0986](https://github.com/vuki656/style-guide/commit/6cc0986d53d4691df159f07364213cb0827f856b))

## [0.32.0](https://github.com/vuki656/style-guide/compare/v0.31.0...v0.32.0) (2026-08-27)

### Features

* new destructure props in body rule ([d3ad2bf](https://github.com/vuki656/style-guide/commit/d3ad2bfdd382d4021d716bbdd01b257e8fb2d059))
* new no inline prop types rule ([e2c963d](https://github.com/vuki656/style-guide/commit/e2c963d21e6c950f52e48ba568c35519b9e94d43))

### Bug Fixes

* rename constant flagged by cspell ([b98f20c](https://github.com/vuki656/style-guide/commit/b98f20c7d12ad68fd1a916f764cc2183b0535d7c))

## [0.31.0](https://github.com/vuki656/style-guide/compare/v0.30.1...v0.31.0) (2026-08-05)

### Features

* more granular class sorting ([6fab523](https://github.com/vuki656/style-guide/commit/6fab52337f57e2a033d89c19950e8c2c8c3afe79))

## [0.30.1](https://github.com/vuki656/style-guide/compare/v0.30.0...v0.30.1) (2026-07-16)

## [0.30.0](https://github.com/vuki656/style-guide/compare/v0.29.0...v0.30.0) (2026-07-16)

### Features

* remove unicorn prefer top level await ([d17d2c3](https://github.com/vuki656/style-guide/commit/d17d2c35caf9fee13c6c53be08fb0fcb8d900ab0))

## [0.29.0](https://github.com/vuki656/style-guide/compare/v0.28.1...v0.29.0) (2026-07-16)

### Features

* remove unicorn custom error definition rule ([88963cc](https://github.com/vuki656/style-guide/commit/88963cc6ae7243cd787144bd8d1f49b918e2b851))

## [0.28.1](https://github.com/vuki656/style-guide/compare/v0.28.0...v0.28.1) (2026-07-16)

### Bug Fixes

* eslint react 9 compat ([a6d9ad6](https://github.com/vuki656/style-guide/commit/a6d9ad6d1e25fc56968a6c559779219d912167d3))

## [0.28.0](https://github.com/vuki656/style-guide/compare/v0.27.0...v0.28.0) (2026-07-16)

### Features

* new no types in tsx rule ([b2ec95f](https://github.com/vuki656/style-guide/commit/b2ec95f734196ec5932f860a6f9105211754e689))
* new rules ([6903f21](https://github.com/vuki656/style-guide/commit/6903f21afa0be40c1de4622ed9cfba561e26a512))
* update everything ([085fe8e](https://github.com/vuki656/style-guide/commit/085fe8e8efcb7ff04b19fba661f2fb3d44ca561c))

## [0.27.0](https://github.com/vuki656/style-guide/compare/v0.26.0...v0.27.0) (2026-07-07)

### Features

* ignore top level describe lowercase for vitest ([1d81a4a](https://github.com/vuki656/style-guide/commit/1d81a4aa8dd02b492517fe60156de1081889474c))

## [0.26.0](https://github.com/vuki656/style-guide/compare/v0.25.0...v0.26.0) (2026-04-29)

### Features

* ignore server only for no implicit deps ([67499ea](https://github.com/vuki656/style-guide/commit/67499ea22084411f6e22ea0c8ffa0534d45e31d2))

## [0.25.0](https://github.com/vuki656/style-guide/compare/v0.24.3...v0.25.0) (2026-04-29)

### Features

* remove exports last rule ([9174ca1](https://github.com/vuki656/style-guide/commit/9174ca1748f11151bf1b4b550c4d675ebd1ad937))

### Bug Fixes

* cspell peer dep version ([110a987](https://github.com/vuki656/style-guide/commit/110a9878febfc7a2bf1eae087f3296f0bbfad0e2))

## [0.24.3](https://github.com/vuki656/style-guide/compare/v0.24.2...v0.24.3) (2026-04-18)

### Bug Fixes

* remove sonar useless string operations rule ([586a364](https://github.com/vuki656/style-guide/commit/586a364f223550e4eb38061d04a27b1ac853e5af))

## [0.24.2](https://github.com/vuki656/style-guide/compare/v0.24.1...v0.24.2) (2026-04-18)

### Bug Fixes

* remove sonar argument type rule ([2fdb08e](https://github.com/vuki656/style-guide/commit/2fdb08edf9139ad1c89fff079461bea1b268e01e))

## [0.24.1](https://github.com/vuki656/style-guide/compare/v0.24.0...v0.24.1) (2026-03-23)

### Bug Fixes

* add missing page files for playwright tests ([c73bb08](https://github.com/vuki656/style-guide/commit/c73bb0800808fddd674856cbd70c7900ce76bd66))

## [0.24.0](https://github.com/vuki656/style-guide/compare/v0.23.0...v0.24.0) (2026-03-23)

### Features

* disable loop await rule for playwright tests ([b21f66c](https://github.com/vuki656/style-guide/commit/b21f66c81653ee5c9a0e71a0d988f53506ae280d))

## [0.23.0](https://github.com/vuki656/style-guide/compare/v0.22.0...v0.23.0) (2026-03-21)

### Features

* claude update command ([c030146](https://github.com/vuki656/style-guide/commit/c03014650a47761d3edfbf1432d0b7243268f7aa))
* update plugins and add new rules ([f63dd3d](https://github.com/vuki656/style-guide/commit/f63dd3d493e83c77ce2565901e6507a88b4e2dfd))

## [0.22.0](https://github.com/vuki656/style-guide/compare/v0.21.0...v0.22.0) (2026-03-21)

### Features

* use perfectionist for sorting ([2d29e1d](https://github.com/vuki656/style-guide/commit/2d29e1d493d70967ea2f72e71a1c8ca58ced8d0b))

## [0.21.0](https://github.com/vuki656/style-guide/compare/v0.20.2...v0.21.0) (2026-03-20)

### Features

* add array func plugin ([cf92240](https://github.com/vuki656/style-guide/commit/cf92240973e5a84aaee9077909b89c36c4c97fab))

## [0.20.2](https://github.com/vuki656/style-guide/compare/v0.20.1...v0.20.2) (2026-03-16)

### Bug Fixes

* nextjs file name rule error shadow ([fa2029e](https://github.com/vuki656/style-guide/commit/fa2029eb7b1a521c3cbf2480c1e55d765d63cdc3))

## [0.20.1](https://github.com/vuki656/style-guide/compare/v0.20.0...v0.20.1) (2026-03-14)

### Bug Fixes

* ignore bun test as implicit dep ([8465b28](https://github.com/vuki656/style-guide/commit/8465b28bfa64549f21e1a8ceda05f63fcbd48acc))

## [0.20.0](https://github.com/vuki656/style-guide/compare/v0.19.2...v0.20.0) (2026-03-12)

### Features

* ignore react multi comp in stories ([eab5838](https://github.com/vuki656/style-guide/commit/eab583892c2a45513b2c7b692eca3cd3db213f98))

## [0.19.2](https://github.com/vuki656/style-guide/compare/v0.19.1...v0.19.2) (2026-03-04)

### Bug Fixes

* remove unicorn string raw rule ([34616ec](https://github.com/vuki656/style-guide/commit/34616ec490f94998efd27fdd8116bd3f42743352))

## [0.19.1](https://github.com/vuki656/style-guide/compare/v0.19.0...v0.19.1) (2026-03-03)

### Bug Fixes

* bump vitest plugin to fix broken rules ([4eeae6f](https://github.com/vuki656/style-guide/commit/4eeae6f9d7e04c0ed0196675e7ab429e91e50486))

## [0.19.0](https://github.com/vuki656/style-guide/compare/v0.18.1...v0.19.0) (2026-03-03)

### Features

* custom unused styles stylelint rule ([6a6bc0a](https://github.com/vuki656/style-guide/commit/6a6bc0a4711b36edf3b1ec60f01b078a013e1bb4))

## [0.18.1](https://github.com/vuki656/style-guide/compare/v0.18.0...v0.18.1) (2026-03-01)

### Bug Fixes

* stylelint unused selectors handle variants file ([6c2edca](https://github.com/vuki656/style-guide/commit/6c2edca6a7596e233c32f9c9a783742e07168392))

## [0.18.0](https://github.com/vuki656/style-guide/compare/v0.17.0...v0.18.0) (2026-03-01)

### Features

* nextjs app files component naming rule ([7ce70e1](https://github.com/vuki656/style-guide/commit/7ce70e144ac47d92c4ea7ba919b42aea038788ae))
* nextjs no cross module import rule ([34ce106](https://github.com/vuki656/style-guide/commit/34ce106e91b82afa17b6e3561cba1c339b3086c2))

## [0.17.0](https://github.com/vuki656/style-guide/compare/v0.16.0...v0.17.0) (2026-03-01)

### Features

* error is error check rule ([b9c7a71](https://github.com/vuki656/style-guide/commit/b9c7a713bb2e592fc81f7f531e305e49cec9ff07))

### Bug Fixes

* add cspell and knip to fix script on cli init ([beacdae](https://github.com/vuki656/style-guide/commit/beacdae789549831f3fd74e15e76d7753e7c75e7))
* add react if nextjs selected in the cli ([4932522](https://github.com/vuki656/style-guide/commit/49325224998e1351413dd3d121d119394d985903))
* lint ([afbfd52](https://github.com/vuki656/style-guide/commit/afbfd52ec5586069549fa5b336197e425ba50023))

## [0.16.0](https://github.com/vuki656/style-guide/compare/v0.15.0...v0.16.0) (2026-02-01)

### Features

* add new configs to cli and update docs ([18d9cd5](https://github.com/vuki656/style-guide/commit/18d9cd51305801b33d033376399b1e72ebed1090))

## [0.15.0](https://github.com/vuki656/style-guide/compare/v0.14.2...v0.15.0) (2026-02-01)

### Features

* add tubro and tanstack configs ([ebeea15](https://github.com/vuki656/style-guide/commit/ebeea157b06f5977d5fef7a2322f97c6617dfe4d))

## [0.14.2](https://github.com/vuki656/style-guide/compare/v0.14.1...v0.14.2) (2026-01-31)

### Bug Fixes

* don't pack tests ([c47cf12](https://github.com/vuki656/style-guide/commit/c47cf127d74aec461703d1db6d38cc61c1c101e9))

## [0.14.1](https://github.com/vuki656/style-guide/compare/v0.14.0...v0.14.1) (2026-01-31)

### Bug Fixes

* build types correctly ([ab37cb8](https://github.com/vuki656/style-guide/commit/ab37cb8befdb1bcea0da9794ad48e6a6db225dc4))
* ignore scripts folder ([76918cd](https://github.com/vuki656/style-guide/commit/76918cd51a4a9e2a8b847f4fb23cf49f72559f3f))

## [0.14.0](https://github.com/vuki656/style-guide/compare/v0.13.0...v0.14.0) (2026-01-31)

### Features

* proper tests to validate all configs are runnable ([3bead1e](https://github.com/vuki656/style-guide/commit/3bead1e6b2f40da6b93a6a5c4f336b8d873a4e6c))

## [0.13.0](https://github.com/vuki656/style-guide/compare/v0.12.0...v0.13.0) (2026-01-31)

### Code Refactoring

* cleaner setup ([4983d5a](https://github.com/vuki656/style-guide/commit/4983d5a0b56a5b53afdc2c47363cbc7a935f47fc))

## [0.12.0](https://github.com/vuki656/style-guide/compare/v0.11.0...v0.12.0) (2026-01-25)

### Features

* add new jest, vitest and playwright rules ([6cc4b44](https://github.com/vuki656/style-guide/commit/6cc4b44047a81b9cd95ed67d6c3952b82f55cd16))

## [0.11.0](https://github.com/vuki656/style-guide/compare/v0.10.3...v0.11.0) (2026-01-25)

### Features

* replace rimac document todos rule with our custom rule ([027a8af](https://github.com/vuki656/style-guide/commit/027a8afdbd6549d7eba0a1805fe348af4ebc7cd2))

## [0.10.3](https://github.com/vuki656/style-guide/compare/v0.10.2...v0.10.3) (2026-01-25)

### Bug Fixes

* don't include aws rules by default ([05857dc](https://github.com/vuki656/style-guide/commit/05857dcb5d6ae37d0cec8346791df7b03f000ea6))

## [0.10.2](https://github.com/vuki656/style-guide/compare/v0.10.1...v0.10.2) (2026-01-24)

### Bug Fixes

* cspell dict path ([1eb595a](https://github.com/vuki656/style-guide/commit/1eb595a29561a59f1c0d6d31c6a84ce9a56eea93))

## [0.10.1](https://github.com/vuki656/style-guide/compare/v0.10.0...v0.10.1) (2026-01-24)

### Bug Fixes

* knip ignore dep list ([9535093](https://github.com/vuki656/style-guide/commit/953509399256d0128ede9d90d021cad3c2e6594b))

## [0.10.0](https://github.com/vuki656/style-guide/compare/v0.9.0...v0.10.0) (2026-01-24)

### Features

* auto gen prettier ignore ([9b5900a](https://github.com/vuki656/style-guide/commit/9b5900a401ebd0dd22d272673a3b525cd105f9f4))

### Bug Fixes

* added scripts (cache knip and prettier only show warnings) ([2b3d887](https://github.com/vuki656/style-guide/commit/2b3d887cbf4bf4b561e2569dcd5855f3b98687cc))

## [0.9.0](https://github.com/vuki656/style-guide/compare/v0.8.0...v0.9.0) (2026-01-24)

### Features

* more eslint default ignores ([ac94356](https://github.com/vuki656/style-guide/commit/ac94356f44cf4a925972eebeea8d3c886c1ff06f))
* update stylelint generator to match others ([cf0eb88](https://github.com/vuki656/style-guide/commit/cf0eb880d12bc94b94a986b3e3f78c9ed6942c70))

## [0.8.0](https://github.com/vuki656/style-guide/compare/v0.7.0...v0.8.0) (2026-01-24)

### Features

* auto add scripts ([712a523](https://github.com/vuki656/style-guide/commit/712a523814abcb8df13be21865a28e6302ab53d4))
* better cpsell config setup ([c4bf66e](https://github.com/vuki656/style-guide/commit/c4bf66eb9c92844e3df0ca476439cf3e10e0e6c1))

### Bug Fixes

* knip typedefs ([747aae9](https://github.com/vuki656/style-guide/commit/747aae97d599643738771fbc9de69d8f8b5eb848))

## [0.7.0](https://github.com/vuki656/style-guide/compare/v0.6.0...v0.7.0) (2026-01-24)

### Features

* add scripts to package json and knip ([d5f7de9](https://github.com/vuki656/style-guide/commit/d5f7de9258a5cfd7255e5b05fdd8d8d6d8f89cc6))

## [0.6.0](https://github.com/vuki656/style-guide/compare/v0.5.2...v0.6.0) (2026-01-24)

### Features

* init cli ([92a4db4](https://github.com/vuki656/style-guide/commit/92a4db49e6374a586be5b40f2f11b9992e9fd2da))

## [0.5.2](https://github.com/vuki656/style-guide/compare/v0.5.1...v0.5.2) (2026-01-24)

### Bug Fixes

* stylelint export ([71271c1](https://github.com/vuki656/style-guide/commit/71271c1cdf4439cf4eee7559dd559e6585a999f8))

## [0.5.1](https://github.com/vuki656/style-guide/compare/v0.5.0...v0.5.1) (2026-01-24)

### Bug Fixes

* type paths ([e2cd066](https://github.com/vuki656/style-guide/commit/e2cd0663e5610c843f84cf6ed54a4e22e47bddda))

## [0.5.0](https://github.com/vuki656/style-guide/compare/v0.4.1...v0.5.0) (2026-01-24)

### Bug Fixes

* prettier and stylelint exports ([6678742](https://github.com/vuki656/style-guide/commit/6678742cbfab1ad95e63c898be33430039965c19))

### Code Refactoring

* set slow test threshold [skip ci] ([f07c573](https://github.com/vuki656/style-guide/commit/f07c573c23abe25c230ae8d8167bb421482ae244))

## [0.4.1](https://github.com/vuki656/style-guide/compare/v0.4.0...v0.4.1) (2026-01-24)

### Bug Fixes

* package json exports ([263ceed](https://github.com/vuki656/style-guide/commit/263ceed03f78b51d6cadf700bfa525d63e46fb17))

## [0.4.0](https://github.com/vuki656/style-guide/compare/0.3.121...v0.4.0) (2026-01-24)

### Features

* allow extending files for each config ([49f5744](https://github.com/vuki656/style-guide/commit/49f574410af235a92a2f65aa530d47171d99f5ec))
* better release setup ([d5857b6](https://github.com/vuki656/style-guide/commit/d5857b6491e7dc0cb244606c9485b07b22ac08c2))
* lazy load eslint plugins that hard require deps like jest and storybook ([1618ce5](https://github.com/vuki656/style-guide/commit/1618ce563606c6eb64e33c2ada7f484c33743643))
* proper types setup ([581ae2b](https://github.com/vuki656/style-guide/commit/581ae2b24bea1d4104b74132eb4b43553c5a7237))
* re enable all react hooks ([ffba8e4](https://github.com/vuki656/style-guide/commit/ffba8e48bd574e21485367ac69b96af7e051f8b8))

### Bug Fixes

* build before release ([a23bef5](https://github.com/vuki656/style-guide/commit/a23bef58227f49141064ec6b03d3cfd90175334d))
