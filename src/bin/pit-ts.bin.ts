import chalk from "chalk";
import { make } from "..";
import { args } from "../config/adapters/args.adapter";

(async function main() {
  try {
    const pitts = make(args.language, {
      isHtml: args.html,
      outRepository: args.copy
        ? "clipboard"
        : args.output !== undefined
        ? "file"
        : "console",
      filePath: args.output,
    });

    // console.log(args.output === undefined);

    switch (args._.at(0)) {
      case "generate":
        break;
      case "history":
        break;

      case "mantra":
      default:
        await pitts.mantra(
          args.emojis,
          args.selector ?? Math.round(Math.random() * 1000)
        );
        break;
    }
  } catch (error) {
    console.error(chalk.red(error));
  }
})();
