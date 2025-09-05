import { Color, Modifier } from "../domain";
import chalk from "chalk";

const chalkAdapter = chalk;

export class ChalkModifier extends Modifier {
  bold(text: string): string {
    return chalkAdapter.bold(text);
  }
  italic(text: string): string {
    return chalkAdapter.italic(text);
  }
  underline(text: string): string {
    return chalkAdapter.underline(text);
  }
  overline(text: string): string {
    return chalkAdapter.overline(text);
  }

  background(text: string, color: Color): string {
    switch (color) {
      case "black":
        return chalkAdapter.bgBlack(text);
      case "white":
        return chalkAdapter.bgWhite(text);
      case "red":
        return chalkAdapter.bgRed(text);
      case "green":
        return chalkAdapter.bgGreen(text);
      case "yellow":
        return chalkAdapter.bgYellow(text);
      case "blue":
        return chalkAdapter.bgBlue(text);
      case "gray":
        return chalkAdapter.bgGray(text);
      default:
        return text;
    }
  }

  color(text: string, color: Color): string {
    switch (color) {
      case "black":
        return chalkAdapter.black(text);
      case "white":
        return chalkAdapter.white(text);
      case "red":
        return chalkAdapter.red(text);
      case "green":
        return chalkAdapter.green(text);
      case "yellow":
        return chalkAdapter.yellow(text);
      case "blue":
        return chalkAdapter.blue(text);
      case "gray":
        return chalkAdapter.gray(text);
      default:
        return text;
    }
  }
}
