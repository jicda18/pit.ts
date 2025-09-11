import { Color, Modifier } from "../domain/repositories/Modifier";

export class HtmlModifier extends Modifier {
  bold(text: string): string {
    return `<strong>${text}</strong>`;
  }
  italic(text: string): string {
    return `<i>${text}</i>`;
  }
  underline(text: string): string {
    return `<u>${text}</u>`;
  }
  overline(text: string): string {
    return `<span style="text-decoration: overline;">${text}</span>`;
  }

  background(text: string, color: Color): string {
    switch (color) {
      case "black":
        return `<span style="background-color: black;">${text}</span>`;
      case "white":
        return `<span style="background-color: white;">${text}</span>`;
      case "red":
        return `<span style="background-color: red;">${text}</span>`;
      case "green":
        return `<span style="background-color: green;">${text}</span>`;
      case "yellow":
        return `<span style="background-color: yellow;">${text}</span>`;
      case "blue":
        return `<span style="background-color: blue;">${text}</span>`;
      case "gray":
        return `<span style="background-color: gray;">${text}</span>`;
      case "brown":
        return `<span style="background-color: #964B00;">${text}</span>`;
      case "orange":
        return `<span style="background-color: #FFA500;">${text}</span>`;
      case "purple":
        return `<span style="background-color: #A020F0;">${text}</span>`;
      default:
        return text;
    }
  }

  color(text: string, color: Color): string {
    switch (color) {
      case "black":
        return `<span style="color: black;">${text}</span>`;
      case "white":
        return `<span style="color: white;">${text}</span>`;
      case "red":
        return `<span style="color: red;">${text}</span>`;
      case "green":
        return `<span style="color: green;">${text}</span>`;
      case "yellow":
        return `<span style="color: yellow;">${text}</span>`;
      case "blue":
        return `<span style="color: blue;">${text}</span>`;
      case "gray":
        return `<span style="color: gray;">${text}</span>`;
      case "brown":
        return `<span style="color: #964B00;">${text}</span>`;
      case "orange":
        return `<span style="color: #FFA500;">${text}</span>`;
      case "purple":
        return `<span style="color: #A020F0;">${text}</span>`;
      default:
        return text;
    }
  }
}
