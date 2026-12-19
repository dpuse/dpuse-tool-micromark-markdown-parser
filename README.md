# DPUse Micromark Markdown Parser Tool

<!-- OPENING_START -->

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![CI](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/actions/workflows/ci.yml/badge.svg)](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/actions/workflows/ci.yml)
[![CodeQL](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/actions/workflows/codeql.yml/badge.svg)](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/security/code-scanning)
![Coverage](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fdpuse%2Fdpuse-tool-micromark-markdown-parser%2Fmain%2Fcode-health-reports%2Fvitest%2Fbadge.json)
[![DPUse version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.dpuse.app%2Fconfigs%2Fdpuse-tool-micromark-markdown-parser&query=%24.data.version&prefix=v&label=DPUse&color=blue)](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/releases/latest)
[![npm version](https://img.shields.io/npm/v/@dpuse/dpuse-tool-micromark-markdown-parser?label=npm)](https://www.npmjs.com/package/@dpuse/dpuse-tool-micromark-markdown-parser)

A library that wraps the Micromark markdown parser and Speed Highlight code highlighter.

[Report a Vulnerability](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/security/advisories/new) · [Open an Issue](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/issues)

## About DPUse

DPUse (Data Positioning & Use) is a browser-based app that gathers your data and puts it in context. You can then explore it through ready-made presentations or follow recipes to build your own data apps.

Read more in [About DPUse](https://www.dpuse.app/guide/getting-started/what-is-dpuse).

## Introduction

A library that wraps the Micromark markdown parser and Speed Highlight code highlighter, improving browser memory efficiency by sharing single instances of these tools across all presenters and loading optional modules on demand.

Consider TanStack Highlight library for replacing @speed-highlight at some future date.

<!-- OPENING_END -->

## Features

- 🚀 **Fast Markdown Parsing**: with Micromark
- 💡 **Efficient Syntax Highlighting**: via Speed Highlight
- 🧠 **Memory-Optimised**: shared instance across all presenters
- 📦 **Modular Loading**: optional modules loaded on demand
- ☁️ **Cloud-Managed**: automatically updates new instances and notifies running instances of available updates
- 🧑‍💻 **Implemented in TypeScript**: fully coded in TypeScript

<!-- USAGE_START -->

## Usage

This [package](https://www.npmjs.com/package/@dpuse/dpuse-tool-micromark-markdown-parser) is available on [npm](https://www.npmjs.com/). Install it with:

```bash
npm install @dpuse/dpuse-tool-micromark-markdown-parser
```

_Requires [Node.js](https://nodejs.org/) 26 or later, [npm](https://www.npmjs.com/) 12 or later._

To work on the source instead, clone this repository.

```bash
git clone https://github.com/dpuse/dpuse-tool-micromark-markdown-parser.git
cd dpuse-tool-micromark-markdown-parser
npm install
```

_Working on the source also requires [TypeScript](https://www.typescriptlang.org/) 6.0.3 or a later 6.0 release. Later versions, including TypeScript 7, are not supported yet._

This repository is managed using the common set of actions provided by [@dpuse/dpuse-development](https://github.com/dpuse/dpuse-development). See the `scripts` block in [package.json](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/package.json) for details.

### Release Status

DPUse is a new product, and this package is a release candidate: complete and in use across DPUse, but not yet at its first stable release.

The last number of the version increases with every push to GitHub, whether or not that push is released, so the versions of consecutive releases can skip numbers, for example from 1.1.120 to 1.1.124. Until the first stable release, any release may include changes that need updates in the projects that use it, so depend on an exact version to avoid unexpected changes. Once stable, versions will follow [Semantic Versioning](https://semver.org): breaking changes in the first number, new features in the second and fixes in the last.

Every release is listed on the [Releases](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/releases) page.

<!-- USAGE_END -->

There's no need to install this library manually. Once released, it is uploaded to the Data Positioning Cloud and instantly available in all newly launched browser app instances. Running instances are notified of the update.

<!-- DEPENDENCY_LICENSES_START -->

## Dependency Licenses

License data is updated each time `npm run document` is run, using [CycloneDX](https://github.com/CycloneDX/cyclonedx-node-npm). The following table lists every package whose code, styles or assets are included in this project's build, as recorded by the build itself. Modules loaded at run time are not included; each documents its own. These dependencies have been checked and confirmed to use CC0-1.0 or MIT, all of which allow commercial use. All are used as published. Where the build has to adjust a dependency so it can be bundled, the adjustment only affects how its files are located and loaded, never what the code does. Developers cloning this repository should independently verify development dependencies.

| Dependency                                                                                     | Version | License(s) | Document                                                                                                                                                                  |
| :--------------------------------------------------------------------------------------------- | :-----: | :--------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [@speed-highlight/core](https://github.com/speed-highlight/core)                               |  2.2.3  | CC0-1.0    | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/@speed-highlight/core@2.2.3-LICENSE.txt)                             |
| [character-entities-legacy](https://github.com/wooorm/character-entities-legacy)               |  3.0.0  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/character-entities-legacy@3.0.0-LICENSE.txt)                         |
| [character-reference-invalid](https://github.com/wooorm/character-reference-invalid)           |  2.0.1  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/character-reference-invalid@2.0.1-LICENSE.txt)                       |
| [decode-named-character-reference](https://github.com/wooorm/decode-named-character-reference) |  1.2.0  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/decode-named-character-reference@1.2.0-LICENSE.txt)                  |
| [is-alphabetical](https://github.com/wooorm/is-alphabetical)                                   |  2.0.1  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/is-alphabetical@2.0.1-LICENSE.txt)                                   |
| [is-alphanumerical](https://github.com/wooorm/is-alphanumerical)                               |  2.0.1  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/is-alphanumerical@2.0.1-LICENSE.txt)                                 |
| [is-decimal](https://github.com/wooorm/is-decimal)                                             |  2.0.1  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/is-decimal@2.0.1-LICENSE.txt)                                        |
| [is-hexadecimal](https://github.com/wooorm/is-hexadecimal)                                     |  2.0.1  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/is-hexadecimal@2.0.1-LICENSE.txt)                                    |
| [micromark](https://github.com/micromark/micromark)                                            |  4.0.3  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark@4.0.3-LICENSE.txt)                                         |
| [micromark-core-commonmark](https://github.com/micromark/micromark)                            |  2.0.3  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-core-commonmark@2.0.3-LICENSE.txt)                         |
| [micromark-extension-directive](https://github.com/micromark/micromark-extension-directive)    |  4.0.0  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-extension-directive@4.0.0-LICENSE.txt)                     |
| [micromark-extension-gfm-table](https://github.com/micromark/micromark-extension-gfm-table)    |  2.1.2  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-extension-gfm-table@2.1.2-LICENSE.txt)                     |
| [micromark-factory-destination](https://github.com/micromark/micromark)                        |  2.0.1  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-factory-destination@2.0.1-LICENSE.txt)                     |
| [micromark-factory-label](https://github.com/micromark/micromark)                              |  2.0.1  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-factory-label@2.0.1-LICENSE.txt)                           |
| [micromark-factory-space](https://github.com/micromark/micromark)                              |  2.0.1  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-factory-space@2.0.1-LICENSE.txt)                           |
| [micromark-factory-title](https://github.com/micromark/micromark)                              |  2.0.1  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-factory-title@2.0.1-LICENSE.txt)                           |
| [micromark-factory-whitespace](https://github.com/micromark/micromark)                         |  2.0.1  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-factory-whitespace@2.0.1-LICENSE.txt)                      |
| [micromark-util-character](https://github.com/micromark/micromark)                             |  2.1.1  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-util-character@2.1.1-LICENSE.txt)                          |
| [micromark-util-chunked](https://github.com/micromark/micromark)                               |  2.0.1  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-util-chunked@2.0.1-LICENSE.txt)                            |
| [micromark-util-classify-character](https://github.com/micromark/micromark)                    |  2.0.1  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-util-classify-character@2.0.1-LICENSE.txt)                 |
| [micromark-util-combine-extensions](https://github.com/micromark/micromark)                    |  2.0.1  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-util-combine-extensions@2.0.1-LICENSE.txt)                 |
| [micromark-util-decode-numeric-character-reference](https://github.com/micromark/micromark)    |  2.0.2  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-util-decode-numeric-character-reference@2.0.2-LICENSE.txt) |
| [micromark-util-edit-map](https://github.com/micromark/micromark)                              |  1.0.0  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-util-edit-map@1.0.0-LICENSE.txt)                           |
| [micromark-util-encode](https://github.com/micromark/micromark)                                |  2.0.1  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-util-encode@2.0.1-LICENSE.txt)                             |
| [micromark-util-html-tag-name](https://github.com/micromark/micromark)                         |  2.0.1  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-util-html-tag-name@2.0.1-LICENSE.txt)                      |
| [micromark-util-normalize-identifier](https://github.com/micromark/micromark)                  |  2.0.1  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-util-normalize-identifier@2.0.1-LICENSE.txt)               |
| [micromark-util-resolve-all](https://github.com/micromark/micromark)                           |  2.0.1  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-util-resolve-all@2.0.1-LICENSE.txt)                        |
| [micromark-util-sanitize-uri](https://github.com/micromark/micromark)                          |  2.0.1  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-util-sanitize-uri@2.0.1-LICENSE.txt)                       |
| [micromark-util-subtokenize](https://github.com/micromark/micromark)                           |  2.1.0  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/micromark-util-subtokenize@2.1.0-LICENSE.txt)                        |
| [parse-entities](https://github.com/wooorm/parse-entities)                                     |  4.0.2  | MIT        | [LICENSE](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/blob/main/licenses/downloads/parse-entities@4.0.2-LICENSE.txt)                                    |

### Dependency Tree

The dependency tree below shows how each package in the table above is reached — direct and transitive — along with its installed version, release date, and update status. A package that does not ship itself, such as one whose parts are bundled separately, is left out and what ships beneath it is shown in its place. Packages flagged ❗ have a newer version available; ⚠️ indicates a package that hasn't been updated in the last 6 months or longer. Neither flag necessarily indicates a problem: we let new releases stabilise before upgrading, and some packages are mature and stable (have limited or no dependencies), so they require no active development.

- **[@speed-highlight/core](https://github.com/speed-highlight/core)** 2.2.3 — this month: 2026-11-27
- **[micromark-extension-directive](https://github.com/micromark/micromark-extension-directive)** 4.0.0 — 21 mths ago: 2025-02-27 ⚠️
    - **[micromark-factory-space](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️ → latest: 2.1.0 — 2 mths ago: 2026-09-26 ❗
        - **[micromark-util-character](https://github.com/micromark/micromark)** 2.1.1 — 25 mths ago: 2024-11-12 ⚠️
    - **[micromark-factory-whitespace](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️
        - **[micromark-factory-space](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️ → latest: 2.1.0 — 2 mths ago: 2026-09-26 ❗
        - **[micromark-util-character](https://github.com/micromark/micromark)** 2.1.1 — 25 mths ago: 2024-11-12 ⚠️
    - **[micromark-util-character](https://github.com/micromark/micromark)** 2.1.1 — 25 mths ago: 2024-11-12 ⚠️
    - **[parse-entities](https://github.com/wooorm/parse-entities)** 4.0.2 — 24 mths ago: 2024-12-13 ⚠️
        - **[character-entities-legacy](https://github.com/wooorm/character-entities-legacy)** 3.0.0 — 61 mths ago: 2021-10-29 ⚠️
        - **[character-reference-invalid](https://github.com/wooorm/character-reference-invalid)** 2.0.1 — 61 mths ago: 2021-10-27 ⚠️
        - **[decode-named-character-reference](https://github.com/wooorm/decode-named-character-reference)** 1.2.0 — 18 mths ago: 2025-06-14 ⚠️ → latest: 1.3.0 — 11 mths ago: 2026-01-19 ⚠️ ❗
        - **[is-alphanumerical](https://github.com/wooorm/is-alphanumerical)** 2.0.1 — 61 mths ago: 2021-11-04 ⚠️
            - **[is-alphabetical](https://github.com/wooorm/is-alphabetical)** 2.0.1 — 61 mths ago: 2021-11-04 ⚠️
            - **[is-decimal](https://github.com/wooorm/is-decimal)** 2.0.1 — 61 mths ago: 2021-11-04 ⚠️
        - **[is-decimal](https://github.com/wooorm/is-decimal)** 2.0.1 — 61 mths ago: 2021-11-04 ⚠️
        - **[is-hexadecimal](https://github.com/wooorm/is-hexadecimal)** 2.0.1 — 61 mths ago: 2021-11-04 ⚠️
- **[micromark-extension-gfm-table](https://github.com/micromark/micromark-extension-gfm-table)** 2.1.2 — 3 mths ago: 2026-09-11
    - **[micromark-factory-space](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️ → latest: 2.1.0 — 2 mths ago: 2026-09-26 ❗
    - **[micromark-util-character](https://github.com/micromark/micromark)** 2.1.1 — 25 mths ago: 2024-11-12 ⚠️
- **[micromark](https://github.com/micromark/micromark)** 4.0.3 — 2 mths ago: 2026-09-26
    - **[decode-named-character-reference](https://github.com/wooorm/decode-named-character-reference)** 1.2.0 — 18 mths ago: 2025-06-14 ⚠️ → latest: 1.3.0 — 11 mths ago: 2026-01-19 ⚠️ ❗
    - **[micromark-core-commonmark](https://github.com/micromark/micromark)** 2.0.3 — 21 mths ago: 2025-02-27 ⚠️ → latest: 2.0.4 — 2 mths ago: 2026-09-26 ❗
        - **[decode-named-character-reference](https://github.com/wooorm/decode-named-character-reference)** 1.2.0 — 18 mths ago: 2025-06-14 ⚠️ → latest: 1.3.0 — 11 mths ago: 2026-01-19 ⚠️ ❗
        - **[micromark-factory-destination](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️
            - **[micromark-util-character](https://github.com/micromark/micromark)** 2.1.1 — 25 mths ago: 2024-11-12 ⚠️
        - **[micromark-factory-label](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️
            - **[micromark-util-character](https://github.com/micromark/micromark)** 2.1.1 — 25 mths ago: 2024-11-12 ⚠️
        - **[micromark-factory-space](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️ → latest: 2.1.0 — 2 mths ago: 2026-09-26 ❗
        - **[micromark-factory-title](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️
            - **[micromark-factory-space](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️ → latest: 2.1.0 — 2 mths ago: 2026-09-26 ❗
            - **[micromark-util-character](https://github.com/micromark/micromark)** 2.1.1 — 25 mths ago: 2024-11-12 ⚠️
        - **[micromark-factory-whitespace](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️
        - **[micromark-util-character](https://github.com/micromark/micromark)** 2.1.1 — 25 mths ago: 2024-11-12 ⚠️
        - **[micromark-util-chunked](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️
        - **[micromark-util-classify-character](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️
            - **[micromark-util-character](https://github.com/micromark/micromark)** 2.1.1 — 25 mths ago: 2024-11-12 ⚠️
        - **[micromark-util-html-tag-name](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️
        - **[micromark-util-normalize-identifier](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️
        - **[micromark-util-resolve-all](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️
        - **[micromark-util-subtokenize](https://github.com/micromark/micromark)** 2.1.0 — 21 mths ago: 2025-02-27 ⚠️
    - **[micromark-factory-space](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️ → latest: 2.1.0 — 2 mths ago: 2026-09-26 ❗
    - **[micromark-util-character](https://github.com/micromark/micromark)** 2.1.1 — 25 mths ago: 2024-11-12 ⚠️
    - **[micromark-util-chunked](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️
    - **[micromark-util-combine-extensions](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️
        - **[micromark-util-chunked](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️
    - **[micromark-util-decode-numeric-character-reference](https://github.com/micromark/micromark)** 2.0.2 — 25 mths ago: 2024-11-12 ⚠️
    - **[micromark-util-edit-map](https://github.com/micromark/micromark)** 1.0.0 — 2 mths ago: 2026-09-26
    - **[micromark-util-encode](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️
    - **[micromark-util-normalize-identifier](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️
    - **[micromark-util-resolve-all](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️
    - **[micromark-util-sanitize-uri](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️
        - **[micromark-util-character](https://github.com/micromark/micromark)** 2.1.1 — 25 mths ago: 2024-11-12 ⚠️
        - **[micromark-util-encode](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️
    - **[micromark-util-subtokenize](https://github.com/micromark/micromark)** 2.1.0 — 21 mths ago: 2025-02-27 ⚠️
        - **[micromark-util-chunked](https://github.com/micromark/micromark)** 2.0.1 — 25 mths ago: 2024-11-12 ⚠️

<!-- DEPENDENCY_LICENSES_END -->

<!-- BUNDLE_START -->

## Bundle Analysis

This report is updated with each release, from the bundle the release builds, using [Sonda](https://sonda.dev/), which analyses final source maps to reveal the actual effects of tree-shaking and minification rather than relying on pre-build estimates.

_Note: Sonda's Vite reports currently exclude CSS files, since Vite does not generate source maps for CSS._

| Chunk/Module/File                                                                                                                 | Composition                                                                                   |
| :-------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------- |
| **All 43 files**                                                                                                                  | 142.9&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;48.0&nbsp;kB                                              |
| **dist/dpuse-tool-micromark-markdown-parser.es.js**                                                                               | 72.7&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;18.1&nbsp;kB&nbsp;·&nbsp;50.9%&nbsp;of&nbsp;the&nbsp;build |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-core-commonmark → lib/html-flow.js + 21 more                                                    | `█████████░░░░░░░░░░░`&nbsp;42.8%&nbsp;·&nbsp;31.1&nbsp;kB                                    |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark → lib/compile.js + 10 more                                                                      | `█████░░░░░░░░░░░░░░░`&nbsp;25.4%&nbsp;·&nbsp;18.5&nbsp;kB                                    |
| &nbsp;&nbsp;&nbsp;&nbsp;src → index.ts + 1 more                                                                                   | `██░░░░░░░░░░░░░░░░░░`&nbsp;7.6%&nbsp;·&nbsp;5.6&nbsp;kB                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-util-subtokenize → index.js + 1 more                                                            | `█░░░░░░░░░░░░░░░░░░░`&nbsp;5.3%&nbsp;·&nbsp;3.9&nbsp;kB                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-factory-destination → index.js                                                                  | `░░░░░░░░░░░░░░░░░░░░`&nbsp;1.5%&nbsp;·&nbsp;1.1&nbsp;kB                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-util-sanitize-uri → index.js                                                                    | `░░░░░░░░░░░░░░░░░░░░`&nbsp;1.1%&nbsp;·&nbsp;840&nbsp;B                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-util-edit-map → index.js                                                                        | `░░░░░░░░░░░░░░░░░░░░`&nbsp;1.1%&nbsp;·&nbsp;799&nbsp;B                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-factory-label → index.js                                                                        | `░░░░░░░░░░░░░░░░░░░░`&nbsp;1.0%&nbsp;·&nbsp;769&nbsp;B                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-factory-title → index.js                                                                        | `░░░░░░░░░░░░░░░░░░░░`&nbsp;1.0%&nbsp;·&nbsp;722&nbsp;B                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-util-combine-extensions → index.js                                                              | `░░░░░░░░░░░░░░░░░░░░`&nbsp;0.9%&nbsp;·&nbsp;690&nbsp;B                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-util-html-tag-name → index.js                                                                   | `░░░░░░░░░░░░░░░░░░░░`&nbsp;0.6%&nbsp;·&nbsp;438&nbsp;B                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-util-chunked → index.js                                                                         | `░░░░░░░░░░░░░░░░░░░░`&nbsp;0.5%&nbsp;·&nbsp;385&nbsp;B                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-util-decode-numeric-character-reference → <abbr title="index.js">…s</abbr>                      | `░░░░░░░░░░░░░░░░░░░░`&nbsp;0.4%&nbsp;·&nbsp;269&nbsp;B                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-util-resolve-all → index.js                                                                     | `░░░░░░░░░░░░░░░░░░░░`&nbsp;0.2%&nbsp;·&nbsp;156&nbsp;B                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-util-encode → index.js                                                                          | `░░░░░░░░░░░░░░░░░░░░`&nbsp;0.2%&nbsp;·&nbsp;149&nbsp;B                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-util-normalize-identifier → index.js                                                            | `░░░░░░░░░░░░░░░░░░░░`&nbsp;0.1%&nbsp;·&nbsp;106&nbsp;B                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-util-classify-character → index.js                                                              | `░░░░░░░░░░░░░░░░░░░░`&nbsp;0.1%&nbsp;·&nbsp;80&nbsp;B                                        |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `██░░░░░░░░░░░░░░░░░░`&nbsp;10.0%&nbsp;·&nbsp;7.3&nbsp;kB                                     |
| **dist/micromark-extension-directive-C3OUfwlt.js**                                                                                | 18.0&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;5.0&nbsp;kB&nbsp;·&nbsp;12.6%&nbsp;of&nbsp;the&nbsp;build  |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-extension-directive → <abbr title="lib/directive-container.js">…ve-container.js</abbr> + 7 more | `█████████████░░░░░░░`&nbsp;65.5%&nbsp;·&nbsp;11.8&nbsp;kB                                    |
| &nbsp;&nbsp;&nbsp;&nbsp;parse-entities → lib/index.js                                                                             | `███░░░░░░░░░░░░░░░░░`&nbsp;17.2%&nbsp;·&nbsp;3.1&nbsp;kB                                     |
| &nbsp;&nbsp;&nbsp;&nbsp;character-entities-legacy → index.js                                                                      | `█░░░░░░░░░░░░░░░░░░░`&nbsp;3.6%&nbsp;·&nbsp;656&nbsp;B                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;character-reference-invalid → index.js                                                                    | `░░░░░░░░░░░░░░░░░░░░`&nbsp;1.8%&nbsp;·&nbsp;332&nbsp;B                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;is-hexadecimal → index.js                                                                                 | `░░░░░░░░░░░░░░░░░░░░`&nbsp;0.8%&nbsp;·&nbsp;142&nbsp;B                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;is-alphabetical → index.js                                                                                | `░░░░░░░░░░░░░░░░░░░░`&nbsp;0.6%&nbsp;·&nbsp;118&nbsp;B                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;is-decimal → index.js                                                                                     | `░░░░░░░░░░░░░░░░░░░░`&nbsp;0.5%&nbsp;·&nbsp;97&nbsp;B                                        |
| &nbsp;&nbsp;&nbsp;&nbsp;is-alphanumerical → index.js                                                                              | `░░░░░░░░░░░░░░░░░░░░`&nbsp;0.2%&nbsp;·&nbsp;37&nbsp;B                                        |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `██░░░░░░░░░░░░░░░░░░`&nbsp;9.8%&nbsp;·&nbsp;1.8&nbsp;kB                                      |
| **dist/micromark-extension-gfm-table-ulqSjx6Y.js**                                                                                | 9.6&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;2.7&nbsp;kB&nbsp;·&nbsp;6.7%&nbsp;of&nbsp;the&nbsp;build    |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-extension-gfm-table → lib/syntax.js + 3 more                                                    | `██████████████████░░`&nbsp;88.0%&nbsp;·&nbsp;8.4&nbsp;kB                                     |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `██░░░░░░░░░░░░░░░░░░`&nbsp;12.0%&nbsp;·&nbsp;1.2&nbsp;kB                                     |
| **dist/dist-NQGYwsJv.js**                                                                                                         | 4.8&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;1.9&nbsp;kB&nbsp;·&nbsp;3.4%&nbsp;of&nbsp;the&nbsp;build    |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/index.js                                                                     | `██████████████████░░`&nbsp;92.2%&nbsp;·&nbsp;4.5&nbsp;kB                                     |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `██░░░░░░░░░░░░░░░░░░`&nbsp;7.8%&nbsp;·&nbsp;385&nbsp;B                                       |
| **dist/sql-BKm1QM81.js**                                                                                                          | 3.1&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;1.7&nbsp;kB&nbsp;·&nbsp;2.2%&nbsp;of&nbsp;the&nbsp;build    |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/sql.js                                                             | `███████████████████░`&nbsp;95.9%&nbsp;·&nbsp;3.0&nbsp;kB                                     |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `█░░░░░░░░░░░░░░░░░░░`&nbsp;4.1%&nbsp;·&nbsp;130&nbsp;B                                       |
| **dist/leanpub-md-BYiPpDE3.js**                                                                                                   | 2.8&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;1.3&nbsp;kB&nbsp;·&nbsp;1.9%&nbsp;of&nbsp;the&nbsp;build    |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → <abbr title="dist/languages/leanpub-md.js">…languages/leanpub-md.js</abbr>        | `██████████████████░░`&nbsp;91.6%&nbsp;·&nbsp;2.5&nbsp;kB                                     |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `██░░░░░░░░░░░░░░░░░░`&nbsp;8.4%&nbsp;·&nbsp;239&nbsp;B                                       |
| **dist/html-Y5TKY4JH.js**                                                                                                         | 2.3&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;953&nbsp;B&nbsp;·&nbsp;1.6%&nbsp;of&nbsp;the&nbsp;build     |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/html.js                                                            | `█████████████████░░░`&nbsp;83.6%&nbsp;·&nbsp;1.9&nbsp;kB                                     |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `███░░░░░░░░░░░░░░░░░`&nbsp;16.4%&nbsp;·&nbsp;379&nbsp;B                                      |
| **dist/md-DqtGCSF-.js**                                                                                                           | 2.2&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;1.2&nbsp;kB&nbsp;·&nbsp;1.6%&nbsp;of&nbsp;the&nbsp;build    |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/md.js                                                              | `██████████████████░░`&nbsp;92.0%&nbsp;·&nbsp;2.1&nbsp;kB                                     |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `██░░░░░░░░░░░░░░░░░░`&nbsp;8.0%&nbsp;·&nbsp;183&nbsp;B                                       |
| **dist/ts-Cu1EE1vE.js**                                                                                                           | 2.1&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;1.0&nbsp;kB&nbsp;·&nbsp;1.5%&nbsp;of&nbsp;the&nbsp;build    |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/ts.js                                                              | `█████████████████░░░`&nbsp;87.4%&nbsp;·&nbsp;1.8&nbsp;kB                                     |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `███░░░░░░░░░░░░░░░░░`&nbsp;12.6%&nbsp;·&nbsp;268&nbsp;B                                      |
| **dist/http-D69rAphp.js**                                                                                                         | 1.9&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;1.1&nbsp;kB&nbsp;·&nbsp;1.3%&nbsp;of&nbsp;the&nbsp;build    |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/http.js                                                            | `███████████████████░`&nbsp;92.7%&nbsp;·&nbsp;1.8&nbsp;kB                                     |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `█░░░░░░░░░░░░░░░░░░░`&nbsp;7.3%&nbsp;·&nbsp;144&nbsp;B                                       |
| **dist/js-ncYISqw\_.js**                                                                                                          | 1.9&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;954&nbsp;B&nbsp;·&nbsp;1.3%&nbsp;of&nbsp;the&nbsp;build     |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/js.js                                                              | `█████████████████░░░`&nbsp;86.6%&nbsp;·&nbsp;1.6&nbsp;kB                                     |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `███░░░░░░░░░░░░░░░░░`&nbsp;13.4%&nbsp;·&nbsp;256&nbsp;B                                      |
| **dist/github-dark-DnTm4Fxe.js**                                                                                                  | 1.7&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;768&nbsp;B&nbsp;·&nbsp;1.2%&nbsp;of&nbsp;the&nbsp;build     |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `████████████████████`&nbsp;100.0%&nbsp;·&nbsp;1.7&nbsp;kB                                    |
| **dist/github-light-Btyh8v2R.js**                                                                                                 | 1.6&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;741&nbsp;B&nbsp;·&nbsp;1.1%&nbsp;of&nbsp;the&nbsp;build     |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `████████████████████`&nbsp;100.0%&nbsp;·&nbsp;1.6&nbsp;kB                                    |
| **dist/languages-CP5Nv-kL.js**                                                                                                    | 1.5&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;684&nbsp;B&nbsp;·&nbsp;1.1%&nbsp;of&nbsp;the&nbsp;build     |
| **dist/xml-Ck5EQeOJ.js**                                                                                                          | 1.2&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;663&nbsp;B&nbsp;·&nbsp;0.9%&nbsp;of&nbsp;the&nbsp;build     |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/xml.js                                                             | `████████████████░░░░`&nbsp;77.8%&nbsp;·&nbsp;973&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `████░░░░░░░░░░░░░░░░`&nbsp;22.2%&nbsp;·&nbsp;277&nbsp;B                                      |
| **dist/docker-CaGXOBf8.js**                                                                                                       | 1.1&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;640&nbsp;B&nbsp;·&nbsp;0.7%&nbsp;of&nbsp;the&nbsp;build     |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/docker.js                                                          | `█████████████████░░░`&nbsp;85.7%&nbsp;·&nbsp;937&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `███░░░░░░░░░░░░░░░░░`&nbsp;14.3%&nbsp;·&nbsp;156&nbsp;B                                      |
| **dist/py-DTQrUYnT.js**                                                                                                           | 965&nbsp;B&nbsp;·&nbsp;gzip&nbsp;512&nbsp;B&nbsp;·&nbsp;0.7%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/py.js                                                              | `████████████████░░░░`&nbsp;82.4%&nbsp;·&nbsp;795&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `████░░░░░░░░░░░░░░░░`&nbsp;17.6%&nbsp;·&nbsp;170&nbsp;B                                      |
| **dist/micromark-factory-space-ZfW7b3Qm.js**                                                                                      | 949&nbsp;B&nbsp;·&nbsp;gzip&nbsp;481&nbsp;B&nbsp;·&nbsp;0.6%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-util-character → index.js                                                                       | `███████████░░░░░░░░░`&nbsp;53.7%&nbsp;·&nbsp;510&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-factory-space → index.js                                                                        | `████░░░░░░░░░░░░░░░░`&nbsp;21.9%&nbsp;·&nbsp;208&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `█████░░░░░░░░░░░░░░░`&nbsp;24.3%&nbsp;·&nbsp;231&nbsp;B                                      |
| **dist/bash-uEwwvUf7.js**                                                                                                         | 928&nbsp;B&nbsp;·&nbsp;gzip&nbsp;507&nbsp;B&nbsp;·&nbsp;0.6%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/bash.js                                                            | `█████████████████░░░`&nbsp;84.1%&nbsp;·&nbsp;780&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `███░░░░░░░░░░░░░░░░░`&nbsp;15.9%&nbsp;·&nbsp;148&nbsp;B                                      |
| **dist/c-2Vx-7NUu.js**                                                                                                            | 889&nbsp;B&nbsp;·&nbsp;gzip&nbsp;510&nbsp;B&nbsp;·&nbsp;0.6%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/c.js                                                               | `█████████████████░░░`&nbsp;82.6%&nbsp;·&nbsp;734&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `███░░░░░░░░░░░░░░░░░`&nbsp;17.4%&nbsp;·&nbsp;155&nbsp;B                                      |
| **dist/css-CnI45guZ.js**                                                                                                          | 881&nbsp;B&nbsp;·&nbsp;gzip&nbsp;419&nbsp;B&nbsp;·&nbsp;0.6%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/css.js                                                             | `████████████████░░░░`&nbsp;80.2%&nbsp;·&nbsp;707&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `████░░░░░░░░░░░░░░░░`&nbsp;19.8%&nbsp;·&nbsp;174&nbsp;B                                      |
| **dist/java-CJ3XlR0p.js**                                                                                                         | 863&nbsp;B&nbsp;·&nbsp;gzip&nbsp;523&nbsp;B&nbsp;·&nbsp;0.6%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/java.js                                                            | `█████████████████░░░`&nbsp;85.4%&nbsp;·&nbsp;737&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `███░░░░░░░░░░░░░░░░░`&nbsp;14.6%&nbsp;·&nbsp;126&nbsp;B                                      |
| **dist/rs-DXisyNTX.js**                                                                                                           | 768&nbsp;B&nbsp;·&nbsp;gzip&nbsp;482&nbsp;B&nbsp;·&nbsp;0.5%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/rs.js                                                              | `█████████████████░░░`&nbsp;83.9%&nbsp;·&nbsp;644&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `███░░░░░░░░░░░░░░░░░`&nbsp;16.1%&nbsp;·&nbsp;124&nbsp;B                                      |
| **dist/go-Dlitleeu.js**                                                                                                           | 636&nbsp;B&nbsp;·&nbsp;gzip&nbsp;395&nbsp;B&nbsp;·&nbsp;0.4%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/go.js                                                              | `████████████████░░░░`&nbsp;80.5%&nbsp;·&nbsp;512&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `████░░░░░░░░░░░░░░░░`&nbsp;19.5%&nbsp;·&nbsp;124&nbsp;B                                      |
| **dist/micromark-factory-whitespace-CvWpcEaI.js**                                                                                 | 631&nbsp;B&nbsp;·&nbsp;gzip&nbsp;406&nbsp;B&nbsp;·&nbsp;0.4%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;micromark-factory-whitespace → index.js                                                                   | `██████░░░░░░░░░░░░░░`&nbsp;32.0%&nbsp;·&nbsp;202&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;decode-named-character-reference → index.dom.js                                                           | `██████░░░░░░░░░░░░░░`&nbsp;31.1%&nbsp;·&nbsp;196&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `███████░░░░░░░░░░░░░`&nbsp;36.9%&nbsp;·&nbsp;233&nbsp;B                                      |
| **dist/jsdoc-Dxsg_e99.js**                                                                                                        | 612&nbsp;B&nbsp;·&nbsp;gzip&nbsp;334&nbsp;B&nbsp;·&nbsp;0.4%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/jsdoc.js                                                           | `█████████████░░░░░░░`&nbsp;66.5%&nbsp;·&nbsp;407&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `███████░░░░░░░░░░░░░`&nbsp;33.5%&nbsp;·&nbsp;205&nbsp;B                                      |
| **dist/pl-Di6YUPZ1.js**                                                                                                           | 587&nbsp;B&nbsp;·&nbsp;gzip&nbsp;394&nbsp;B&nbsp;·&nbsp;0.4%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/pl.js                                                              | `████████████████░░░░`&nbsp;80.1%&nbsp;·&nbsp;470&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `████░░░░░░░░░░░░░░░░`&nbsp;19.9%&nbsp;·&nbsp;117&nbsp;B                                      |
| **dist/lua-DqC6XE_F.js**                                                                                                          | 515&nbsp;B&nbsp;·&nbsp;gzip&nbsp;340&nbsp;B&nbsp;·&nbsp;0.4%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/lua.js                                                             | `███████████████░░░░░`&nbsp;76.9%&nbsp;·&nbsp;396&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `█████░░░░░░░░░░░░░░░`&nbsp;23.1%&nbsp;·&nbsp;119&nbsp;B                                      |
| **dist/toml-BSJvrjed.js**                                                                                                         | 513&nbsp;B&nbsp;·&nbsp;gzip&nbsp;302&nbsp;B&nbsp;·&nbsp;0.4%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/toml.js                                                            | `███████████████░░░░░`&nbsp;74.3%&nbsp;·&nbsp;381&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `█████░░░░░░░░░░░░░░░`&nbsp;25.7%&nbsp;·&nbsp;132&nbsp;B                                      |
| **dist/git-DvBKvYpk.js**                                                                                                          | 477&nbsp;B&nbsp;·&nbsp;gzip&nbsp;273&nbsp;B&nbsp;·&nbsp;0.3%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/git.js                                                             | `███████████████░░░░░`&nbsp;72.7%&nbsp;·&nbsp;347&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `█████░░░░░░░░░░░░░░░`&nbsp;27.3%&nbsp;·&nbsp;130&nbsp;B                                      |
| **dist/make--sL8I6x8.js**                                                                                                         | 476&nbsp;B&nbsp;·&nbsp;gzip&nbsp;290&nbsp;B&nbsp;·&nbsp;0.3%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/make.js                                                            | `██████████████░░░░░░`&nbsp;72.3%&nbsp;·&nbsp;344&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `██████░░░░░░░░░░░░░░`&nbsp;27.7%&nbsp;·&nbsp;132&nbsp;B                                      |
| **dist/log-CVW3cEEd.js**                                                                                                          | 462&nbsp;B&nbsp;·&nbsp;gzip&nbsp;286&nbsp;B&nbsp;·&nbsp;0.3%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/log.js                                                             | `███████████████░░░░░`&nbsp;74.7%&nbsp;·&nbsp;345&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `█████░░░░░░░░░░░░░░░`&nbsp;25.3%&nbsp;·&nbsp;117&nbsp;B                                      |
| **dist/yaml-CwOplpNv.js**                                                                                                         | 448&nbsp;B&nbsp;·&nbsp;gzip&nbsp;279&nbsp;B&nbsp;·&nbsp;0.3%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/yaml.js                                                            | `██████████████░░░░░░`&nbsp;71.9%&nbsp;·&nbsp;322&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `██████░░░░░░░░░░░░░░`&nbsp;28.1%&nbsp;·&nbsp;126&nbsp;B                                      |
| **dist/asm-BZCKuEhA.js**                                                                                                          | 438&nbsp;B&nbsp;·&nbsp;gzip&nbsp;266&nbsp;B&nbsp;·&nbsp;0.3%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/asm.js                                                             | `██████████████░░░░░░`&nbsp;71.0%&nbsp;·&nbsp;311&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `██████░░░░░░░░░░░░░░`&nbsp;29.0%&nbsp;·&nbsp;127&nbsp;B                                      |
| **dist/uri-BjFtaw-4.js**                                                                                                          | 389&nbsp;B&nbsp;·&nbsp;gzip&nbsp;239&nbsp;B&nbsp;·&nbsp;0.3%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/uri.js                                                             | `██████████████░░░░░░`&nbsp;68.4%&nbsp;·&nbsp;266&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `██████░░░░░░░░░░░░░░`&nbsp;31.6%&nbsp;·&nbsp;123&nbsp;B                                      |
| **dist/todo-hznppggB.js**                                                                                                         | 377&nbsp;B&nbsp;·&nbsp;gzip&nbsp;256&nbsp;B&nbsp;·&nbsp;0.3%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/todo.js                                                            | `█████████████░░░░░░░`&nbsp;65.8%&nbsp;·&nbsp;248&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `███████░░░░░░░░░░░░░`&nbsp;34.2%&nbsp;·&nbsp;129&nbsp;B                                      |
| **dist/regex-CSwR4EBE.js**                                                                                                        | 376&nbsp;B&nbsp;·&nbsp;gzip&nbsp;252&nbsp;B&nbsp;·&nbsp;0.3%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/regex.js                                                           | `█████████████░░░░░░░`&nbsp;64.6%&nbsp;·&nbsp;243&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `███████░░░░░░░░░░░░░`&nbsp;35.4%&nbsp;·&nbsp;133&nbsp;B                                      |
| **dist/ini-Cxymntwe.js**                                                                                                          | 338&nbsp;B&nbsp;·&nbsp;gzip&nbsp;223&nbsp;B&nbsp;·&nbsp;0.2%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/ini.js                                                             | `█████████████░░░░░░░`&nbsp;65.4%&nbsp;·&nbsp;221&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `███████░░░░░░░░░░░░░`&nbsp;34.6%&nbsp;·&nbsp;117&nbsp;B                                      |
| **dist/json-ByflsNNO.js**                                                                                                         | 321&nbsp;B&nbsp;·&nbsp;gzip&nbsp;237&nbsp;B&nbsp;·&nbsp;0.2%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/json.js                                                            | `█████████████░░░░░░░`&nbsp;67.0%&nbsp;·&nbsp;215&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `███████░░░░░░░░░░░░░`&nbsp;33.0%&nbsp;·&nbsp;106&nbsp;B                                      |
| **dist/diff-D-uBnrEq.js**                                                                                                         | 299&nbsp;B&nbsp;·&nbsp;gzip&nbsp;202&nbsp;B&nbsp;·&nbsp;0.2%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/diff.js                                                            | `█████████████░░░░░░░`&nbsp;63.2%&nbsp;·&nbsp;189&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `███████░░░░░░░░░░░░░`&nbsp;36.8%&nbsp;·&nbsp;110&nbsp;B                                      |
| **dist/bf-CihwUlpP.js**                                                                                                           | 285&nbsp;B&nbsp;·&nbsp;gzip&nbsp;198&nbsp;B&nbsp;·&nbsp;0.2%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/bf.js                                                              | `████████████░░░░░░░░`&nbsp;61.4%&nbsp;·&nbsp;175&nbsp;B                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `████████░░░░░░░░░░░░`&nbsp;38.6%&nbsp;·&nbsp;110&nbsp;B                                      |
| **dist/csv-BfIfaf5n.js**                                                                                                          | 153&nbsp;B&nbsp;·&nbsp;gzip&nbsp;149&nbsp;B&nbsp;·&nbsp;0.1%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/csv.js                                                             | `█████████░░░░░░░░░░░`&nbsp;43.1%&nbsp;·&nbsp;66&nbsp;B                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `███████████░░░░░░░░░`&nbsp;56.9%&nbsp;·&nbsp;87&nbsp;B                                       |
| **dist/plain-DaA_Cnaz.js**                                                                                                        | 122&nbsp;B&nbsp;·&nbsp;gzip&nbsp;127&nbsp;B&nbsp;·&nbsp;0.1%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;@speed-highlight/core → dist/languages/plain.js                                                           | `██████░░░░░░░░░░░░░░`&nbsp;28.7%&nbsp;·&nbsp;35&nbsp;B                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                       | `██████████████░░░░░░`&nbsp;71.3%&nbsp;·&nbsp;87&nbsp;B                                       |

Bars show each row's share of its output file.

- n more = the row also holds n more files from the same package or folder, each no larger than the one named. A package can appear under several output files, each holding different files, never the same file twice.

(bundler output, whitespace & JSON) = bytes Sonda can't trace to a source file: whitespace (indentation and line breaks), code the bundler generates (region comments, the combined import/export lines, its small runtime helper and wrappers), and imported JSON such as `config.json`, which the bundler doesn't map. The JSON and the generated code are real bytes that ship; the whitespace mostly disappears once compressed.

<!-- BUNDLE_END -->

<!-- QUALITY_SECURITY_START -->

## Quality & Security

This section is updated each time `npm run document` is run. Settings come from the repository's workflow files and GitHub. Test coverage and the Fallow score are measured at the same time.

### Testing

| Check                | Status | What it does                                                                                                                                                                                                  |
| :------------------- | :----- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Unit tests           | ✅ On  | [Vitest](https://vitest.dev) runs the unit tests. Part of the [CI workflow](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/actions/workflows/ci.yml) on every push and pull request to `main`. |
| Property-based tests | ❌ Off | [fast-check](https://fast-check.dev) runs many random inputs per test to find edge cases, alongside the unit tests.                                                                                           |
| Test coverage        | ✅ On  | [Vitest's V8 coverage](https://vitest.dev/guide/coverage) measures the share of source lines the unit tests run.                                                                                              |

### Code Quality

| Check         | Status | What it does                                                                                                                                                                                                                                                                                                                          |
| :------------ | :----- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Linting       | ✅ On  | [ESLint](https://eslint.org) checks the code for errors and style problems, and the [TypeScript](https://www.typescriptlang.org/) compiler type-checks the whole project. Part of the [CI workflow](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/actions/workflows/ci.yml) on every push and pull request to `main`. |
| Code analysis | ❌ Off | [SonarCloud](https://sonarcloud.io) checks every push for bugs, code smells and vulnerabilities.                                                                                                                                                                                                                                      |

### Security Analysis

| Check           | Status | What it does                                                                                                                                                                                                      |
| :-------------- | :----- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Push protection | ✅ On  | [GitHub push protection](https://docs.github.com/en/code-security/secret-scanning/push-protection-for-repositories-and-organizations) blocks pushes that contain credentials.                                     |
| Static analysis | ✅ On  | [GitHub CodeQL](https://codeql.github.com) scans GitHub Actions and JavaScript/TypeScript for security vulnerabilities, using the extended security queries, on every push and pull request to `main` and weekly. |
| Secret scanning | ✅ On  | [GitHub secret scanning](https://docs.github.com/en/code-security/secret-scanning) detects credentials, such as API keys and tokens, committed to the repository.                                                 |

### Dependencies

| Check               | Status | What it does                                                                                                                                                                                                                                                                                                                                |
| :------------------ | :----- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Vulnerability audit | ✅ On  | [npm audit](https://docs.npmjs.com/cli/commands/npm-audit) fails when a shipped dependency has any known vulnerability, or a development dependency has a high or critical one. Part of the [CI workflow](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/actions/workflows/ci.yml) on every push and pull request to `main`. |
| Supply chain risk   | ✅ On  | [Socket.dev](https://socket.dev) flags malicious packages, typosquatting and suspicious behaviour that may not yet have a CVE.                                                                                                                                                                                                              |
| Security alerts     | ✅ On  | [GitHub Dependabot](https://docs.github.com/en/code-security/dependabot) alerts when a dependency has a known vulnerability, using the GitHub Advisory Database.                                                                                                                                                                            |
| Dependency updates  | ❌ Off | [GitHub Dependabot](https://docs.github.com/en/code-security/dependabot) can open pull requests for new and vulnerable dependency versions. Dependencies are updated by hand with `npm run check` instead.                                                                                                                                  |

### OpenSSF 🚧

[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/dpuse/dpuse-tool-micromark-markdown-parser/badge)](https://scorecard.dev/viewer/?uri=github.com/dpuse/dpuse-tool-micromark-markdown-parser)

This project is working towards the [OpenSSF Best Practices](https://www.bestpractices.dev) Passing badge, a self-certification covering security policy, vulnerability reporting, build processes, code quality, and more. Currently the [OpenSSF Scorecard](https://scorecard.dev) provides an independent automated assessment of the project's security practices and is an ongoing area of improvement.

### Reporting Vulnerabilities

Please do not open public GitHub issues for security vulnerabilities. Use [GitHub private vulnerability reporting](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/security/advisories/new) instead. See [SECURITY.md](./SECURITY.md) for the full disclosure policy, contact details, and expected response times.

<!-- QUALITY_SECURITY_END -->

<!-- CONTRIBUTING_LICENSE_START -->

## Contributing

This repository is maintained solely by its owner and does not, at present, accept external contributions.

For security vulnerabilities, see [Reporting Vulnerabilities](#reporting-vulnerabilities). For bugs, inconsistencies, or other feedback, [open a GitHub issue](https://github.com/dpuse/dpuse-tool-micromark-markdown-parser/issues) — feedback is read, but responses and fixes are at the maintainer's discretion.

## License

This project is licensed under the MIT License, permitting free use, modification, and distribution.

[MIT](./LICENSE) © 2026 Jonathan Terrell

<!-- CONTRIBUTING_LICENSE_END -->
