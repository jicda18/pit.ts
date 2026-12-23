# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Pit.ts is an avocado-themed placeholder text generator: a CLI (`pit-ts`) that is also meant to power a future web app. Node >= 22.12, yarn.

## Commands

```bash
yarn dev                          # run the CLI from source (random mantra)
yarn dev mantra 1                 # a specific mantra (index is taken modulo the list length)
yarn dev history byddy -l es      # a character history
yarn dev generate sentences 3     # placeholder text (words | sentences | paragraphs)
yarn test                         # node:test through ts-node (tests/)
yarn type-check
yarn lint:check                   # eslint + typescript-eslint (eslint.config.mjs)
yarn build                        # writes dist/ (needs rm, sed, chmod on PATH)
```

Tests live in `tests/` and use `node:test`; run one file with `node -r ts-node/register --test tests/generate.test.ts`.

## Architecture

Text is not stored as strings. Content is a tree of `Rendeable` objects (`src/domain`):

- `Word` (with optional emoji), `Sentence` (appends the `.`), `Paragraph` (adds `<p>` in HTML mode), and `Modify`, which applies styling to a group of children.
- Each node declares the `separator` that `Rendeable.join` puts **before** it when it follows a sibling.
- `render(includeEmoji)` produces the final string.

Styling is resolved when the tree is **built**, not when it is printed:

1. `make()` (`src/index.ts`, the library entry point) picks an `Output` repository (console, file or clipboard) and returns a `PitTS` (`src/lib/Pit.ts`).
2. `PitTS` calls `output.getModifier(isHtml, isRaw)`: raw gives `BypassModifier`, HTML gives `HtmlModifier`, otherwise the repository's default (chalk for console, bypass for file and clipboard).
3. That `Modifier` is passed into the content factories in `src/utils`, which inject it into each `Modify` node.
4. `Output.print` joins the tree and writes it. The file repository appends to the file.

Content lives in `src/utils/mantras.ts` (a list of mantras, each a `Rendeable[]`) and `src/utils/histories/*.ts` (one per character). Each module exports `{ en, es }` factories taking `(modifier, isHtml)`, so any content change needs both languages. `src/utils/consts.ts` dispatches by language and character. Adding a character means a new history file, an entry in `characters` in `args.adapter.ts`, and a case in both language branches of `consts.ts`.

`generate` does not use those trees: `src/utils/generator.ts` holds plain data per language (words, sentence schemas like `{subject} {action}`, and slot phrases), and `src/application/generate.ts` turns it into `Rendeable` nodes through `SentenceSchema`. Slot phrases are whole singular phrases so schemas need no agreement rules. `--mode` swaps that vocabulary for the matching one in `src/utils/modes.ts`, which has the same shape.

CLI parsing and the shared types (`SupportedLanguage`, `Characters`, `Mode`, etc.) live in `src/config/adapters/args.adapter.ts`. Importing a value from it parses `process.argv` as a side effect, so library code should use `import type` or type-only imports from it.

## CLI notes

`-h` is the alias for `--html`, not help.
