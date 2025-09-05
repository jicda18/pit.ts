import { SupportedLanguage } from "../config/adapters/args.adapter";
import { Modifier, Modify, Paragraph, Sentence, Word } from "../domain";
import { Rendeable } from "../domain/interfaces/Rendeable";

export const MANTRA = (
  modifier: Modifier,
  isHtml: boolean
): { [key in SupportedLanguage]: (Rendeable | Rendeable[])[] } => ({
  en: [
    [
      new Paragraph(
        [
          new Sentence([
            new Modify(
              [new Word("The"), new Word("seed", { character: "🌱" })],
              { color: "green" },
              modifier,
              " "
            ),
            new Word("of"),
            new Word("knowledge", { character: "🧠" }),
            new Word("rests"),
            new Word("upon"),
            new Word("the"),
            new Modify(
              [new Word("toast"), new Word("of"), new Word("time,")],
              { background: "blue" },
              modifier,
              " "
            ),
            new Word("while"),
            new Word("interdimensional"),
            new Word("guacamole,"),
            new Modify(
              [
                new Word("green"),
                new Word("and"),
                new Word("infinite,", { character: "♾️", position: "before" }),
              ],
              { underline: true, color: "green" },
              modifier,
              " "
            ),
            new Word("flows"),
            new Word("through"),
            new Word("the"),
            new Word("bytes"),
            new Word("of"),
            new Word("the"),
            new Word("soul", { character: "👻" }),
          ]),
        ],
        isHtml
      ),
      new Paragraph(
        [
          new Sentence([
            new Word("And"),
            new Word("when"),
            new Word("the"),
            new Modify(
              [new Word("avocado", { character: "🥑" })],
              { background: "green", color: "white", bold: true },
              modifier,
              " "
            ),
            new Word("ripens,"),
            new Word("the"),
            new Word("universe"),
            new Word("folds"),
            new Word("inward,"),
            new Word("embracing"),
            new Word("itself"),
            new Word("in"),
            new Word("eternal"),
            new Word("silence"),
          ]),
        ],
        isHtml
      ),
    ],
  ],
  es: [
    [
      new Paragraph(
        [
          new Sentence([
            new Modify(
              [new Word("La"), new Word("semilla", { character: "🌱" })],
              { color: "green" },
              modifier,
              " "
            ),
            new Word("del"),
            new Word("conocimiento", { character: "🧠" }),
            new Word("reposa"),
            new Word("sobre"),
            new Word("la"),
            new Modify(
              [new Word("tostada"), new Word("del"), new Word("tiempo,")],
              { background: "blue" },
              modifier,
              " "
            ),
            new Word("mientras"),
            new Word("el"),
            new Word("guacamole"),
            new Word("interdimensional,"),
            new Modify(
              [
                new Word("verde"),
                new Word("e"),
                new Word("infinito,", { character: "♾️", position: "before" }),
              ],
              { underline: true, color: "green" },
              modifier,
              " "
            ),
            new Word("fluye"),
            new Word("entre"),
            new Word("los"),
            new Word("bytes"),
            new Word("del"),
            new Word("alma", { character: "👻" }),
          ]),
        ],
        isHtml
      ),
      new Paragraph(
        [
          new Sentence([
            new Word("Y"),
            new Word("cuando"),
            new Word("el"),
            new Modify(
              [new Word("aguacate", { character: "🥑" })],
              { background: "green", color: "white", bold: true },
              modifier,
              " "
            ),
            new Word("madura,"),
            new Word("el"),
            new Word("universo"),
            new Word("se"),
            new Word("pliega"),
            new Word("hacia"),
            new Word("adentro,"),
            new Word("abrazándose"),
            new Word("a"),
            new Word("sí"),
            new Word("mismo"),
            new Word("en"),
            new Word("un"),
            new Word("silencio"),
            new Word("eterno"),
          ]),
        ],
        isHtml
      ),
    ],
  ],
});
