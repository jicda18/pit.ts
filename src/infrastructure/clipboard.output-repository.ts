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

  private copyToClipboard(text: string): Promise<void> {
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

    // clip.exe reads stdin as ANSI unless it is UTF-16LE (a BOM would be pasted too)
    const input = command.startsWith("clip")
      ? Buffer.from(text, "utf16le")
      : text;

    return new Promise((resolve, reject) => {
      const proc = spawn(command, options, {
        stdio: ["pipe", "ignore", "ignore"],
      });

      proc.on("error", (error) =>
        reject(new Error(`Could not run "${command}": ${error.message}`))
      );
      proc.on("close", (code) =>
        code === 0
          ? resolve()
          : reject(new Error(`"${command}" exited with code ${code}`))
      );
      proc.stdin.on("error", reject);
      proc.stdin.end(input);
    });
  }

  async print(renderables: Rendeable[], includeEmoji: boolean): Promise<void> {
    const modified = Rendeable.join(renderables, includeEmoji);

    await this.copyToClipboard(modified);
  }
}
