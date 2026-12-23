import { generate as generateText } from "../application/generate";
import type {
  Characters,
  Mode,
  Resource,
  SupportedLanguage,
} from "../config/adapters/args.adapter";
import { Output, Paragraph, Sentence } from "../domain";
import { HISTORIES, MANTRA } from "../utils/consts";

class PitTS {
  constructor(
    private output: Output,
    private language: SupportedLanguage,
    private isHtml: boolean,
    private isRaw: boolean
  ) {}

  async mantra(includeEmoji: boolean, selector: number) {
    const mantraLanguage = MANTRA(
      this.output.getModifier(this.isHtml, this.isRaw),
      this.isHtml,
      this.language
    );

    if (!Number.isInteger(selector))
      throw new Error("The mantra selector must be an integer");

    const { length } = mantraLanguage;
    const index = ((selector % length) + length) % length;

    // short mantras are bare sentences: wrap them so HTML output gets its <p>
    const renderables = mantraLanguage[index].map((element) =>
      element instanceof Sentence
        ? new Paragraph([element], this.isHtml)
        : element
    );

    await this.output.print(renderables, includeEmoji);
  }

  async generate(
    includeEmoji: boolean,
    resource: Resource,
    quantity = 1,
    mode?: Mode
  ) {
    const renderables = generateText({
      resource,
      quantity,
      mode,
      language: this.language,
      modifier: this.output.getModifier(this.isHtml, this.isRaw),
      isHtml: this.isHtml,
    });

    await this.output.print(renderables, includeEmoji);
  }

  async histories(includeEmoji: boolean, character: Characters) {
    const history = HISTORIES(
      this.output.getModifier(this.isHtml, this.isRaw),
      this.isHtml,
      this.language,
      character
    );

    await this.output.print(history, includeEmoji);
  }
}

export default PitTS;
