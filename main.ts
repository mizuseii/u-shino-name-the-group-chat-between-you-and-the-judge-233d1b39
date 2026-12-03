// Name the Group Chat Between You and the Judge AI — u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39
// Writes a single funny group chat name to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no network, no randomness, no clock.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the two members of this chat are the entrant and the judge —
// one submits the entry, the other sentences it. The pun lands in the last
// word, and the line reads like a group chat title someone would actually
// set, not a slogan: short, specific to this chat, no explanation needed.
const ENTRY = "Me & the Judge: One Submits, One Sentences";

// The gate allows 1–140 characters of UTF-8 text, a single line, not only
// whitespace — so the program checks its own line before writing it, and
// refuses to emit anything that could fail the gate.
const MAX_CHARS = 140;

const chars = [...ENTRY];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  throw new Error(`entry is ${chars.length} characters, outside 1–${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// A trailing newline is the file's line ending, not a second line: the
// entry itself stays one line, 42 characters, exactly as written above.
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
