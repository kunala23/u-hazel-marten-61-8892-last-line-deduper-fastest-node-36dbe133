// Last-line deduper (Node 22, program/v1 file pattern).
//
// Reads the only file in $MAKEFUN_INPUT_DIR (fallback /input), named
// <id>.in, and writes $MAKEFUN_OUTPUT_DIR/<id>.out (fallback /output).
// Every distinct line appears once, at the position of its LAST
// occurrence; lines are compared and written byte-exactly (UTF-8) and
// the output ends with a single trailing newline, like the input.
//
// Algorithm: one reverse pass with a Set. Scanning from the last line
// backwards, a line is kept exactly when it has not been seen yet --
// that first sighting from the back is its last occurrence in the
// file. Kept lines are collected in reverse order and flipped once at
// the end, so the whole job is O(n) with no per-line bookkeeping
// beyond the Set lookup.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "fs";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir).find((f) => f.endsWith(".in"))
  ?? readdirSync(inDir)[0];
const text = readFileSync(inDir + "/" + name, "utf8");

let out = "";
if (text.length > 0) {
  const lines = text.split("\n");
  // A single trailing newline yields one empty tail element that is
  // not a line; drop exactly that one. (No trailing newline: keep all.)
  if (lines[lines.length - 1] === "") lines.pop();
  const seen = new Set<string>();
  const kept: string[] = [];
  for (let i = lines.length - 1; i >= 0; i--) {
    const line = lines[i];
    if (!seen.has(line)) {
      seen.add(line);
      kept.push(line);
    }
  }
  kept.reverse();
  out = kept.join("\n") + "\n";
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/" + name.replace(/\.in$/, ".out"), out);
