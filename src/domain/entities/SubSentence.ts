import { Sentence } from "./Sentence";
import { Mode } from "../../config/adapters/args.adapter";

export class SentenceSchema {
  constructor(public schema: string, public category: Mode) {}

  toSentence(): Sentence {
    throw new Error("Not Implemented");
  }
}
