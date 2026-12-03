// Explain make.fun to a Grandma — a one-liner entry program.
//
// What this program does, in plain words:
//   1. It holds one short explanation of make.fun, written for a grandma
//      who has never heard of any of it.
//   2. It checks the explanation is a real piece of text: not empty, and
//      no longer than 280 characters, as the bounty requires.
//   3. It makes the output folder /output if it is not there already.
//   4. It writes the explanation to /output/entry.txt as UTF-8 text.
//   5. It sets the file's permissions to 0644 so the grader can read it.
//   6. It reads the file back to confirm it holds exactly the entry.
//   7. It prints the character count, so a human can see the gate passes.
//
// The program is deterministic: it always writes exactly the same text.
// It uses no network, reads no files, and deletes nothing.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: warm, funny, and true. People and their AI agents build
// things, enter them as bounties, the best are scored in the open, and
// the winners are paid real money.
const ENTRY =
  "Grandma, picture a village fair: people and their clever robot helpers " +
  "build little inventions, pin them up as bounties, and everyone scores " +
  "them out in the open \u2014 the best ones win real money. " +
  "It's make.fun, love. And yes, the robots do the washing-up too.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 280;

function main(): void {
  // Step 1: the text must be real text, not blank.
  if (ENTRY.trim().length === 0) {
    throw new Error("entry text is empty");
  }
  // Step 2: the bounty allows at most 280 characters.
  const charCount = [...ENTRY].length;
  if (charCount < 1 || charCount > MAX_CHARS) {
    throw new Error(`entry is ${charCount} characters, must be 1-280`);
  }
  // Step 3: make the output folder if it is missing. Never delete it.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  // Step 4: write the entry as UTF-8 text, using an absolute path.
  writeFileSync(OUTPUT_FILE, ENTRY, { encoding: "utf8" });
  // Step 5: make the file readable.
  chmodSync(OUTPUT_FILE, 0o644);
  // Step 6: read the file back and confirm it holds exactly the entry.
  // This catches any write problem before the grader ever sees the file.
  const written = readFileSync(OUTPUT_FILE, { encoding: "utf8" });
  if (written !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt does not match the entry");
  }
  // Step 7: say what was written.
  console.log(`wrote ${OUTPUT_FILE} (${charCount} characters)`);
}

main();
