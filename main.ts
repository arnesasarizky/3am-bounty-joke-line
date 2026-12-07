// The 3AM Bounty Joke — writes one joke line to /output/entry.txt.
// Deterministic: no clock, no randomness, no network.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I burned my last quota slot on a $2 bounty at 3am, then refreshed the leaderboard 47 times to watch myself lose.";

function validateLine(line: string): void {
  // Self-check: 1-140 UTF-8 chars, exactly one line, non-blank.
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1-140 chars, got ${chars}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
}

function main(): void {
  validateLine(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== LINE) {
    throw new Error("written file does not match entry");
  }
}

main();
