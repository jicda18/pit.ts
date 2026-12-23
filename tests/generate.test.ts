import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { generate } from "../src/application/generate";
import { Paragraph, Rendeable, SentenceSchema } from "../src/domain";
import { BypassModifier } from "../src/infrastructure/bypass.modifier";
import vocabulary, { Vocabulary } from "../src/utils/generator";
import modes from "../src/utils/modes";

const languages = ["en", "es"] as const;
const allModes = [undefined, "zen", "hero", "philosophical"] as const;
const modifier = new BypassModifier();

// small deterministic generator, so a failure can be reproduced
const seeded = (seed: number) => () => {
  seed = (seed * 48271) % 2147483647;
  return seed / 2147483647;
};

const sentencesOf = (renderables: Rendeable[]) =>
  renderables.flatMap((paragraph) =>
    (paragraph as Paragraph).sentences.map((sentence) => sentence.render(false))
  );

for (const language of languages) {
  for (const mode of allModes) {
    const source: Vocabulary = mode
      ? modes[language][mode]
      : vocabulary[language];
    const options = { language, mode, modifier, isHtml: false };

    describe(`generate ${language} ${mode ?? "default"}`, () => {
      it("has single words and no duplicated phrases", () => {
        for (const { text } of source.words) assert.doesNotMatch(text, /\s/);

        for (const list of [source.words, ...Object.values(source.slots)]) {
          const texts = list.map(({ text }) => text);
          assert.equal(new Set(texts).size, texts.length);
        }
      });

      it("only uses slots that exist", () => {
        for (const schema of source.schemas)
          for (const [, slot] of schema.matchAll(/\{(\w+)\}/g))
            assert.ok(slot in source.slots, `${slot} in "${schema}"`);
      });

      it("returns the requested amount of words", () => {
        for (const quantity of [1, 7, 90]) {
          const output = generate({ ...options, resource: "words", quantity });
          const words = Rendeable.join(output, false).split(" ");

          assert.equal(words.length, quantity);
        }
      });

      it("writes well formed sentences", () => {
        const output = generate({
          ...options,
          resource: "sentences",
          quantity: 500,
          random: seeded(1),
        });
        const sentences = sentencesOf(output);

        assert.equal(sentences.length, 500);

        for (const sentence of sentences) {
          assert.match(sentence, /^[A-ZÁÉÍÓÚ].*\.$/);
          assert.doesNotMatch(sentence, /[{}]|\[object| {2}| [,.]|\.\./);
        }
      });

      it("returns paragraphs of 3 to 6 sentences", () => {
        const output = generate({
          ...options,
          resource: "paragraphs",
          quantity: 50,
          random: seeded(2),
        });

        assert.equal(output.length, 50);

        for (const paragraph of output) {
          const { length } = (paragraph as Paragraph).sentences;
          assert.ok(length >= 3 && length <= 6, `${length} sentences`);
        }
      });
    });
  }
}

describe("generate", () => {
  const options = { language: "en", modifier, isHtml: false } as const;

  it("rejects a quantity that is not a positive integer", () => {
    for (const quantity of [0, -1, 1.5, NaN])
      assert.throws(
        () => generate({ ...options, resource: "words", quantity }),
        /positive integer/
      );
  });

  it("does not repeat a word until the list is used up", () => {
    const { length } = vocabulary.en.words;
    const output = generate({ ...options, resource: "words", quantity: length });
    const words = Rendeable.join(output, false).split(" ");

    assert.equal(new Set(words).size, length);
  });

  it("wraps HTML output in a paragraph", () => {
    const output = generate({
      ...options,
      isHtml: true,
      resource: "words",
      quantity: 3,
    });

    assert.match(Rendeable.join(output, false), /^<p>.+<\/p>$/);
  });

  it("fails on a schema with an unknown slot", () => {
    assert.throws(
      () =>
        new SentenceSchema("{nothing}").toSentence(
          {},
          modifier,
          (list) => list[0]
        ),
      /Unknown slot/
    );
  });
});
