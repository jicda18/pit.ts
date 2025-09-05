import { Color, Modifier } from "../domain/repositories/Modifier";

export class BypassModifier extends Modifier {
  bold(text: string): string {
    return text;
  }
  italic(text: string): string {
    return text;
  }
  underline(text: string): string {
    return text;
  }
  overline(text: string): string {
    return text;
  }

  background(text: string, color: Color): string {
    return text;
  }

  color(text: string, color: Color): string {
    return text;
  }
}
