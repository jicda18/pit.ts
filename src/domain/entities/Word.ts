import { before } from "node:test";
import { Rendeable } from "../interfaces/Rendeable";

type Emoji = {
  character: string;
  position?: "before" | "after";
};

export class Word extends Rendeable {
  protected separator = " ";

  constructor(private text: string, private emoji?: Emoji) {
    super();
  }

  public render(includeEmoji = false): string {
    if (includeEmoji && this.emoji) {
      if (this.emoji.position === "before") {
        return `${this.emoji.character}  ${this.text}`;
      } else {
        return `${this.text} ${this.emoji.character}`;
      }
    }

    return this.text;
  }
}
