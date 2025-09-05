import { SupportedLanguage } from "../config/adapters/args.adapter";
import { Output } from "../domain";
import { MANTRA } from "../utils/consts";

class PitTS {
  constructor(
    private output: Output,
    private language: SupportedLanguage,
    private isHtml: boolean
  ) {}

  async mantra(includeEmoji: boolean, selector: number) {
    const mantraLanguage = MANTRA(
      this.output.getModifier(this.isHtml),
      this.isHtml
    )[this.language];

    const index = selector % mantraLanguage.length;

    const renderables = Array.isArray(mantraLanguage[index])
      ? mantraLanguage[index]
      : [mantraLanguage[index]];

    await this.output.print(renderables, includeEmoji);
  }
}

export default PitTS;
