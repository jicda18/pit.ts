export type Color =
  | "black"
  | "white"
  | "red"
  | "green"
  | "yellow"
  | "blue"
  | "gray"
  | "brown"
  | "orange"
  | "purple";

export type ModifierOptions = {
  background?: Color;
  color?: Color;
  italic?: boolean;
  bold?: boolean;
  underline?: boolean;
  overline?: boolean;
};

export abstract class Modifier {
  abstract bold(text: string): string;
  abstract italic(text: string): string;
  abstract underline(text: string): string;
  abstract overline(text: string): string;
  abstract background(text: string, color: Color): string;
  abstract color(text: string, color: Color): string;

  exec(text: string, options: ModifierOptions) {
    let modified = text;

    if (options.bold) {
      modified = this.bold(modified);
    }

    if (options.italic) {
      modified = this.italic(modified);
    }

    if (options.underline) {
      modified = this.underline(modified);
    }

    if (options.overline) {
      modified = this.overline(modified);
    }

    if (options.background) {
      modified = this.background(modified, options.background);
    }

    if (options.color) {
      modified = this.color(modified, options.color);
    }

    return modified;
  }
}
