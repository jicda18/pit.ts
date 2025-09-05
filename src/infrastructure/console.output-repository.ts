import { Output } from "../domain";
import { Rendeable } from "../domain/interfaces/Rendeable";
import { ChalkModifier } from "./chalk.modifier";

export class ConsoleRepository extends Output {
  protected defaultModifier = new ChalkModifier();

  async print(renderables: Rendeable[], includeEmoji: boolean): Promise<void> {
    const modified = Rendeable.join(renderables, includeEmoji);

    console.log(modified);
  }
}
