import { Rendeable } from "../interfaces/Rendeable";
import { Word } from "./Word";

export class Sentence extends Rendeable {
  protected separator = " ";

  constructor(private words: (Word | Rendeable)[]) {
    super();
  }

  public render(includeEmoji = false): string {
    return Rendeable.join(this.words, includeEmoji) + ".";
  }
}
