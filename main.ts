// One Line of Earned Pride — make.fun bounty
// u-mang-one-line-of-earned-pride-a0138557
//
// Writes a single line of text (1-240 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt):
// a quiet, earned moment of pride for an apprentice carpenter
// whose first clean joint finally closes after eleven ruined boards.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The apprentice carpenter ran her thumb along the joint she had cut at dawn, and it closed without a gap — her first, after eleven ruined boards.";

const MIN_CHARS = 1;
const MAX_CHARS = 240;

function main(): void {
  const chars = [...LINE].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (/[\r\n]/.test(LINE)) {
    throw new Error("entry must be a single line");
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file holds exactly the one line, so the
  // gate's character count is the line's count and nothing else.
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
