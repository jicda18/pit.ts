import chalk from "chalk";
import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { getPitMessage } from "../index";

yargs(hideBin(process.argv))
  .scriptName("pit-ts")
  .command(
    "$0",
    "Imprime el mantra aguacatero",
    () => {},
    () => {
      const msg = getPitMessage();
      console.log(chalk.green(msg));
    }
  )
  .help(false)
  .version(false)
  .parse();
