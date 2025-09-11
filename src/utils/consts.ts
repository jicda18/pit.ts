import { Characters, SupportedLanguage } from "../config/adapters/args.adapter";
import { Modifier } from "../domain";
import { Rendeable } from "../domain/interfaces/Rendeable";
import mantra from "./mantras";
import pitts from "./histories/pitts";
import cocoton from "./histories/cocoton";
import loopsteak from "./histories/loopsteak";
import modulock from "./histories/modulock";
import oldbyte from "./histories/oldbyte";
import nulry from "./histories/nulry";
import byddy from "./histories/byddy";

export const MANTRA = (
  modifier: Modifier,
  isHtml: boolean,
  language: SupportedLanguage
): Rendeable[][] => {
  switch (language) {
    case "es":
      return mantra.es(modifier, isHtml);
    default:
      return mantra.en(modifier, isHtml);
  }
};

export const HISTORIES = (
  modifier: Modifier,
  isHtml: boolean,
  language: SupportedLanguage,
  character: Characters
): Rendeable[] => {
  switch (language) {
    case "es":
      switch (character) {
        case "loopsteak":
          return loopsteak.es(modifier, isHtml);
        case "cocoton":
          return cocoton.es(modifier, isHtml);
        case "modulock":
          return modulock.es(modifier, isHtml);
        case "oldbyte":
          return oldbyte.es(modifier, isHtml);
        case "nulry":
          return nulry.es(modifier, isHtml);
        case "byddy":
          return byddy.es(modifier, isHtml);
        default:
          return pitts.es(modifier, isHtml);
      }
    default:
      switch (character) {
        case "loopsteak":
          return loopsteak.en(modifier, isHtml);
        case "cocoton":
          return cocoton.en(modifier, isHtml);
        case "modulock":
          return modulock.en(modifier, isHtml);
        case "oldbyte":
          return oldbyte.en(modifier, isHtml);
        case "nulry":
          return nulry.en(modifier, isHtml);
        case "byddy":
          return byddy.en(modifier, isHtml);
        default:
          return pitts.en(modifier, isHtml);
      }
  }
};
