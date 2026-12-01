import { mkdirSync, writeFileSync } from "node:fs";

// Courier for "Release Notes From Real Life" (program/v1).
// Writes one changelog line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The gate allows 1 to 160 UTF-8 characters; this entry is 94.
// Deterministic: same bytes on every run, no clock, no network,
// no randomness, no model call.

// BUG-304: the 3 a.m. wake-up, as a one-line changelog entry.
// 94 characters, no trailing newline, byte-exact every run.
const ENTRY =
  "BUG-304: 3 a.m. wake-up, no reason given. Ceiling stared at for 41 minutes. Closed: won't fix.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
