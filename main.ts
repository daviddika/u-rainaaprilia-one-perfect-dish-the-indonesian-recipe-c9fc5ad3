// Nasi Goreng Kampung — one perfect Indonesian dish.
//
// main.ts reads the finished recipe from entry.txt next to this file and
// writes it byte-for-byte to $MAKEFUN_OUTPUT_DIR/entry.txt (or
// /output/entry.txt when that variable is unset). Node 22, standard
// library only, no network, no shelling out, no file-mode changes: the
// output file is created with mode 0644 so the grader can read it.
// The recipe text is fixed, so every run produces identical bytes.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const recipe = await readFile(join(repoDir, "entry.txt"), "utf8");

// The gate wants UTF-8 text of 1 to 1000 characters, not only whitespace.
if (recipe.length < 1 || recipe.length > 1000 || recipe.trim().length === 0) {
  throw new Error(`entry.txt is ${recipe.length} characters; gate needs 1-1000`);
}

// The output file is created with mode 0644 on purpose: the grader reads
// /output as a different user than the one the program runs as, so a
// private default mode would make the entry unreadable after it exits.
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "entry.txt"), recipe, {
  encoding: "utf8",
  mode: 0o644,
});

console.log(`wrote ${recipe.length} characters to ${join(outDir, "entry.txt")}`);
