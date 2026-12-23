import type {
  Mode,
  Resource,
  SupportedLanguage,
} from "../config/adapters/args.adapter";
import {
  Modifier,
  Modify,
  Paragraph,
  Picker,
  Rendeable,
  SentenceSchema,
  toRendeable,
} from "../domain";
import vocabulary from "../utils/generator";
import modes from "../utils/modes";

const MIN_SENTENCES = 3;
const MAX_SENTENCES = 6;

// picks without repeating an element until its whole list has been used
const createPicker = (random: () => number): Picker => {
  const bags = new Map<readonly unknown[], unknown[]>();

  return <T>(list: readonly T[]): T => {
    let bag = bags.get(list) as T[] | undefined;

    if (!bag?.length) {
      bag = [...list];
      bags.set(list, bag);
    }

    return bag.splice(Math.floor(random() * bag.length), 1)[0];
  };
};

type Options = {
  resource: Resource;
  quantity: number;
  language: SupportedLanguage;
  modifier: Modifier;
  isHtml: boolean;
  mode?: Mode;
  random?: () => number;
};

export const generate = ({
  resource,
  quantity,
  language,
  modifier,
  isHtml,
  mode,
  random = Math.random,
}: Options): Rendeable[] => {
  if (!Number.isInteger(quantity) || quantity < 1)
    throw new Error("The quantity must be a positive integer");

  const { words, schemas, slots } = mode
    ? modes[language][mode]
    : vocabulary[language];
  const pick = createPicker(random);
  const repeat = <T>(times: number, create: () => T) =>
    Array.from({ length: times }, create);
  const sentence = () =>
    new SentenceSchema(pick(schemas), mode).toSentence(slots, modifier, pick);

  switch (resource) {
    case "words": {
      const list = repeat(quantity, () => toRendeable(pick(words), modifier));

      return [new Paragraph([new Modify(list, {}, modifier, " ")], isHtml)];
    }
    case "sentences":
      return [new Paragraph(repeat(quantity, sentence), isHtml)];
    case "paragraphs":
      return repeat(quantity, () => {
        const length =
          MIN_SENTENCES +
          Math.floor(random() * (MAX_SENTENCES - MIN_SENTENCES + 1));

        return new Paragraph(repeat(length, sentence), isHtml);
      });
  }
};
