import { spawn } from "child_process";
import { Output } from "../domain";
import { Rendeable } from "../domain/interfaces/Rendeable";
import { BypassModifier } from "./bypass.modifier";
import { readFileSync } from "fs";

export class ClipboardRepository extends Output {
  protected defaultModifier = new BypassModifier();

  private isWSL() {
    if (process.platform !== "linux") return false;
    try {
      const version = readFileSync("/proc/version", "utf8");
      return /microsoft/i.test(version);
    } catch {
      return false;
    }
  }

  private copyToClipboard(text: string) {
    const platform = process.platform;

    const commands = {
      darwin: ["pbcopy"],
      win32: ["clip"],
      linux: this.isWSL() ? ["clip.exe"] : ["xclip", "-selection", "clipboard"],
    };

    if (!Object.keys(commands).includes(platform))
      throw new Error(`Not supported platform: "${platform}"`);

    const [command, ...options] =
      commands[platform as "darwin" | "win32" | "linux"];

    const proc = spawn(command, options);
    proc.stdin.write(text);
    proc.stdin.end();
  }

  async print(renderables: Rendeable[], includeEmoji: boolean): Promise<void> {
    const modified = Rendeable.join(renderables, includeEmoji);

    this.copyToClipboard(modified);
  }
}
