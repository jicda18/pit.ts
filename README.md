# Pit.ts 🥑

**Avocado‑flavored placeholder text generator** — the greenest, creamiest lorem ipsum in the world.  
A fast, modular, and extensible CLI designed to also power a future web app.

---

## 📦 Installation

```bash
npm install -g @cruxys/pit.ts
# or with yarn
yarn global add @cruxys/pit.ts
```

## </> Terminal Usage

| Command | What it prints |
|---|---|
| `pit-ts` | A random Avocado Mantra |
| `pit-ts mantra [n]` | Mantra number `n` (taken modulo the amount of mantras) |
| `pit-ts history [character]` | A character history: `pit.ts` (default), `loopsteak`, `cocoton`, `modulock`, `oldbyte`, `nulry` or `byddy` |
| `pit-ts generate <resource> [quantity]` | Placeholder `words`, `sentences` or `paragraphs` (quantity defaults to 1) |

```bash
pit-ts mantra 1
pit-ts history byddy -l es
pit-ts generate words 20
pit-ts generate sentences 3 -l es -e
pit-ts generate paragraphs 2 --html -o lorem.html
pit-ts generate paragraphs 2 --mode zen   # zen, hero or philosophical
```

### Options

| Option | Description |
|---|---|
| `-l`, `--language` | `en` (default) or `es` |
| `-e`, `--emojis` | Include emoji |
| `-h`, `--html` | HTML output (`-h` is not help: use `--help`) |
| `-r`, `--raw` | Plain text, without colors or styles. Not with `--html` |
| `-o`, `--output <file>` | Append to a file |
| `-c`, `--copy` | Copy to the clipboard (needs `xclip` on Linux). Not with `--output` |
| `-m`, `--mode` | Tone of `generate`: `zen`, `hero` or `philosophical` |

## 🚀 Package Usage

```ts
import { make } from '@cruxys/pit.ts';

await make('en').mantra(true, 0);
await make('es').histories(false, 'byddy');
await make('es').generate(false, 'paragraphs', 3, 'zen');
```

## 🛠 Development

```bash
yarn install
yarn dev generate sentences 3   # run from source
yarn test
yarn type-check
yarn lint:check
yarn build                      # needs rm, sed and chmod (Git Bash on Windows)
```

## ⚙ Requirements

- Node.js >= 22.12
- yarn
