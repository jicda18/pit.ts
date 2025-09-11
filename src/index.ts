import { SupportedLanguage } from "./config/adapters/args.adapter";
import { ClipboardRepository } from "./infrastructure/clipboard.output-repository";
import { ConsoleRepository } from "./infrastructure/console.output-repository";
import { FileRepository } from "./infrastructure/file.output-repository";
import PitTS from "./lib/Pit";

type Config = {
  isHtml: boolean;
  isRaw: boolean;
  outRepository: "file" | "clipboard" | "console";
  filePath?: string;
};

const make = (lang: SupportedLanguage, config?: Config) => {
  switch (config?.outRepository) {
    case "clipboard":
      return new PitTS(
        new ClipboardRepository(),
        lang,
        config.isHtml,
        config.isRaw
      );
    case "file":
      return new PitTS(
        new FileRepository(
          config.filePath
            ? config.filePath
            : `pitts.${config.isHtml ? "html" : "txt"}`
        ),
        lang,
        config.isHtml,
        config.isRaw
      );

    default:
      return new PitTS(
        new ConsoleRepository(),
        lang,
        config?.isHtml ?? false,
        config?.isRaw ?? false
      );
  }
};

export { make, PitTS };
