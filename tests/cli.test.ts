import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";

const bin = path.join(__dirname, "../src/bin/pit-ts.bin.ts");

const run = (...args: string[]) =>
  spawnSync(process.execPath, ["-r", "ts-node/register", bin, ...args], {
    encoding: "utf8",
    env: { ...process.env, TS_NODE_TRANSPILE_ONLY: "true", FORCE_COLOR: "0" },
  });

describe("cli", () => {
  it("generates words", () => {
    const { status, stdout } = run("generate", "words", "4", "-m", "hero");

    assert.equal(status, 0);
    assert.equal(stdout.trim().split(" ").length, 4);
  });

  it("fails with a message on a bad quantity", () => {
    const { status, stderr } = run("generate", "words", "0");

    assert.equal(status, 1);
    assert.match(stderr, /positive integer/);
  });

  it("rejects an unknown mode", () => {
    const { status, stderr } = run("generate", "words", "--mode", "nope");

    assert.equal(status, 1);
    assert.match(stderr, /Invalid values/);
  });

  it("rejects --raw together with --html", () => {
    const { status, stderr } = run("--raw", "--html");

    assert.equal(status, 1);
    assert.match(stderr, /--raw and --html/);
  });
});
