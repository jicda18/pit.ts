import { Characters, SupportedLanguage } from "../config/adapters/args.adapter";
import { Output } from "../domain";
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

    const index = selector % mantraLanguage.length;

    const renderables = mantraLanguage[index];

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
