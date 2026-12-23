import { after, describe, it } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { make } from "../src";

const directory = mkdtempSync(path.join(tmpdir(), "pit-ts-"));
after(() => rmSync(directory, { recursive: true, force: true }));

const toFile = (name: string, language: "en" | "es", isHtml = false) => {
  const filePath = path.join(directory, name);
  const pitts = make(language, {
    outRepository: "file",
    filePath,
    isHtml,
    isRaw: false,
  });

  return { pitts, read: () => readFileSync(filePath, "utf8") };
};

describe("library", () => {
  const characters = [
    "pit.ts",
    "loopsteak",
    "cocoton",
    "modulock",
    "oldbyte",
    "nulry",
    "byddy",
  ] as const;

  for (const language of ["en", "es"] as const) {
    for (const character of characters) {
      it(`tells the history of ${character} in ${language}`, async () => {
        const { pitts, read } = toFile(`${character}-${language}`, language);

        await pitts.histories(false, character);

        assert.ok(read().trim().length > 100);
      });
    }
  }

  it("takes the mantra index modulo the list length", async () => {
    const first = toFile("first", "en");
    const negative = toFile("negative", "en");

    await first.pitts.mantra(false, 0);
    // a multiple of every possible list length up to 16
    await negative.pitts.mantra(false, -720720);

    assert.equal(negative.read(), first.read());
  });

  it("rejects a mantra index that is not an integer", async () => {
    const { pitts } = toFile("invalid", "en");

    await assert.rejects(pitts.mantra(false, 1.5), /integer/);
  });

  it("appends generated HTML to a file", async () => {
    const { pitts, read } = toFile("generated.html", "es", true);

    await pitts.generate(false, "sentences", 1);
    await pitts.generate(false, "paragraphs", 1, "zen");

    assert.match(read(), /^<p>.+<\/p>\n<p>.+<\/p>\n$/);
  });
});
