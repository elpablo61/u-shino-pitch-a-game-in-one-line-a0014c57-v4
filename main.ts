// Pitch a Game in One Line — entry program (node22).
// Writes one line, no more than 140 characters, pitching an original
// game idea to a publisher, to /output/entry.txt. The line is printed
// to stdout exactly as written, and stored byte-identical in entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "THE LAST LIBRARIAN: you are Ilya, shelving books at 1 a.m., when overdue books return themselves, each with a note from its dead borrower.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (PITCH.length < 1 || PITCH.length > 140) {
  throw new Error(`pitch must be 1-140 characters, got ${PITCH.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
console.log(PITCH);
