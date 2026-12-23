import yargs, { ArgumentsCamelCase } from "yargs";
import { hideBin } from "yargs/helpers";
import pkg from "../../../package.json";

const supportedLanguages = ["en", "es"] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];

const characters = [
  "pit.ts",
  "loopsteak",
  "cocoton",
  "modulock",
  "oldbyte",
  "nulry",
  "byddy",
] as const;
export type Characters = (typeof characters)[number];

const resources = ["words", "sentences", "paragraphs"] as const;
export type Resource = (typeof resources)[number];

export const modes = ["zen", "hero", "philosophical"] as const;
export type Mode = (typeof modes)[number];

export const args: ArgumentsCamelCase<{
  output?: string;
  emojis: boolean;
  copy: boolean;
  language: SupportedLanguage;
  html: boolean;
  raw: boolean;

  resource?: Resource;
  quantity?: number;
  character?: Characters;
  selector?: number;
  mode?: Mode;
}> = yargs(hideBin(process.argv))
  .scriptName("pit-ts")
  .command("generate <resource> [quantity]", "generate a resource", (command) => {
    return command
      .positional("resource", {
        describe: `resource: ${resources.join(", ")}`,
        choices: resources,
      })
      .positional("quantity", {
        describe: "number of resources",
        type: "number",
        default: 1,
      })
      .option("mode", {
        alias: "m",
        choices: modes,
        describe: "tone of the generated text",
      });
  })
  .command("history [character]", "generate a character history", (command) => {
    return command.positional("character", {
      describe: "character name",
      choices: characters,
      default: "pit.ts",
    });
  })
  .command("mantra [selector]", "generate a mantra", (command) => {
    return command.positional("selector", {
      describe: "mantra index",
      type: "number",
    });
  })
  .option("output", {
    alias: "o",
    type: "string",
    describe: "Write to a given file",
  })
  .option("emojis", {
    alias: "e",
    type: "boolean",
    default: false,
    describe: "Include emoji",
  })
  .option("copy", {
    alias: "c",
    type: "boolean",
    default: false,
    describe: "Copy to clipboard",
  })
  .option("html", {
    alias: "h",
    type: "boolean",
    default: false,
    describe: "In html",
  })
  .option("language", {
    alias: "l",
    default: "en" as const,
    choices: supportedLanguages,
  })
  .option("raw", {
    alias: "r",
    type: "boolean",
    default: false,
    describe: "Plain text, no styles",
  })
  .check((argv) => {
    if (argv.copy && argv.output) {
      throw new Error(
        "It is not possible to use the --copy and --output options at the same time, as using them simultaneously creates a contradiction."
      );
    }

    if (argv.html && argv.raw) {
      throw new Error(
        "It is not possible to use the --raw and --html options at the same time, as using them simultaneously creates a contradiction."
      );
    }

    return true;
  })
  .strict()
  .help()
  .version(pkg.version)
  .parseSync();
