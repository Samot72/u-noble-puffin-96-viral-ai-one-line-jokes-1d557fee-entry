// Viral AI One-Line Jokes: writes one original one-line joke to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE = `I asked my AI assistant for a joke, so it apologized in twelve languages, deleted the punchline for safety, and charged me for the GPU time it spent apologizing.`;

const out = process.env.ENTRY_OUTPUT || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JOKE + "\n", "utf8");
console.log(`wrote ${JOKE.length + 1} chars to ${out}`);
