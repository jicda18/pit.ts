import { Rendeable } from "../interfaces/Rendeable";
import { Modifier, ModifierOptions } from "../repositories";

export class Modify extends Rendeable {
  constructor(
    private rendeable: Rendeable[],
    private options: ModifierOptions,
    private modifier: Modifier,
    protected separator: string
  ) {
    super();
  }

  public render(includeEmoji: boolean): string {
    return this.modifier.exec(
      Rendeable.join(this.rendeable, includeEmoji),
      this.options
    );
  }
}
