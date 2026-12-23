import type { Mode } from "../../config/adapters/args.adapter";
import { Rendeable } from "../interfaces/Rendeable";
import { Modifier, ModifierOptions } from "../repositories/Modifier";
import { Modify } from "./Modify";
import { Sentence } from "./Sentence";
import { Word } from "./Word";

export type Term = {
  text: string;
  emoji?: string;
  style?: ModifierOptions;
};

export type Picker = <T>(list: readonly T[]) => T;

export const toRendeable = (
  { text, emoji, style }: Term,
  modifier: Modifier
): Rendeable => {
  const word = new Word(text, emoji ? { character: emoji } : undefined);

  return style ? new Modify([word], style, modifier, " ") : word;
};

const SLOT = /^\{(\w+)\}(\W*)$/;

export class SentenceSchema {
  constructor(public schema: string, public category?: Mode) {}

  toSentence(
    slots: Record<string, readonly Term[]>,
    modifier: Modifier,
    pick: Picker
  ): Sentence {
    const words = this.schema.split(" ").map((token, index) => {
      const slot = SLOT.exec(token);
      let term: Term = { text: token };

      if (slot) {
        const [, name, punctuation] = slot;
        const options = slots[name];

        if (!options) throw new Error(`Unknown slot: "${name}"`);

        const picked = pick(options);
        term = { ...picked, text: picked.text + punctuation };
      }

      if (index === 0) {
        term = {
          ...term,
          text: term.text.charAt(0).toUpperCase() + term.text.slice(1),
        };
      }

      return toRendeable(term, modifier);
    });

    return new Sentence(words);
  }
}
