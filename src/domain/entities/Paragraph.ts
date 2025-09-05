import { Rendeable } from "../interfaces/Rendeable";
import { Modify } from "./Modify";
import { Sentence } from "./Sentence";

export class Paragraph extends Rendeable {
  protected separator = "\n\n";

  constructor(
    public sentences: (Sentence | Modify)[],
    private isHtml: boolean
  ) {
    super();
  }

  public render(includeEmoji = false): string {
    const text = Rendeable.join(this.sentences, includeEmoji);

    if (this.isHtml) return `<p>${text}</p>`;

    return text;
  }
}
