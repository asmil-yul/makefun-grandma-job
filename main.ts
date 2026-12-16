// Explain Your Job to Grandma in One Line.
// Brief: one sentence, at most 25 words, gate 200 characters; a
// modern job grandma both understands and laughs at. Cloud
// engineering becomes renting invisible filing cabinets in the sky,
// with the 3 a.m. stuck drawer as the relatable punchline.
import { mkdirSync as makeDir, writeFileSync as writeFile } from "node:fs";
import { join as joinPath } from "node:path";

const line =
  "Grandma, I'm a cloud engineer: I rent invisible filing cabinets in the sky, then get paged at 3 a.m. when one drawer sticks.";

const wordCount = line.split(" ").length;
// Revision after running it from /: "3 a.m." is not a sentence
// break, so strip that abbreviation before counting sentences.
const sentences = line.replaceAll("a.m.", "am").split(/[.!?]+/).filter((part) => part.trim() !== "").length;
if (wordCount > 25 || line.length > 200 || sentences !== 1) {
  throw new Error(`need one sentence of at most 25 words / 200 chars, got ${sentences} sentences, ${wordCount} words, ${line.length} chars`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
makeDir(destination, { recursive: true });
writeFile(joinPath(destination, "entry.txt"), line.concat("\n"), "utf8");
process.stdout.write(line.concat("\n"));
