import { BypassModifier } from "../../infrastructure/bypass.modifier";
import { HtmlModifier } from "../../infrastructure/html.modifier";
import { Rendeable } from "../interfaces/Rendeable";
import { Modifier } from "./Modifier";

export abstract class Output {
  protected abstract defaultModifier: Modifier;

  public abstract print(
    renderables: Rendeable[],
    includeEmoji: boolean
  ): Promise<void>;

  public getModifier(isHtml: boolean, isRaw: boolean): Modifier {
    if (isRaw) return new BypassModifier();

    if (isHtml) return new HtmlModifier();

    return this.defaultModifier;
  }
}
