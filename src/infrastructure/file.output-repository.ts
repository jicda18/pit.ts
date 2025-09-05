import * as fs from "fs";
import * as path from "path";

import { Output, Rendeable } from "../domain";
import { BypassModifier } from "./bypass.modifier";

export class FileRepository extends Output {
  constructor(private filePath: string) {
    const dirPath = path.dirname(filePath);

    if (!fs.existsSync(dirPath))
      throw new Error(`Parent directory does not exist: ${dirPath}`);

    if (!fs.statSync(dirPath).isDirectory())
      throw new Error(`Parent does not a directory: ${dirPath}`);

    super();
  }

  protected defaultModifier = new BypassModifier();

  async print(renderables: Rendeable[], includeEmoji: boolean): Promise<void> {
    const modified = Rendeable.join(renderables, includeEmoji);

    fs.appendFileSync(this.filePath, modified + "\n");
  }
}
