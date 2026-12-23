# Pit.ts 🥑

**Avocado‑flavored placeholder text generator** — the greenest, creamiest lorem ipsum in the world.  
A fast, modular, and extensible CLI designed to also power a future web app.

---

## 📦 Installation

```bash
npm install -g pit.ts
# or with yarn
yarn global add pit.ts
```

## </> Terminal Usage

Generate the Avocado Mantra:

```bash
pit-ts
```

Generate placeholder text (`words`, `sentences` or `paragraphs`; quantity defaults to 1):

```bash
pit-ts generate words 20
pit-ts generate sentences 3 -l es
pit-ts generate paragraphs 2 --html -o lorem.html
pit-ts generate paragraphs 2 --mode zen   # zen, hero or philosophical
```

## 🚀 Package Usage

```bash
import { make } from 'pit.ts';

await make('en').mantra(true, 0);
await make('es').generate(false, 'paragraphs', 3);
```

## ⚙ Requirements

- Node.js >= 22
- yarn
