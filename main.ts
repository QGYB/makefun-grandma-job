// make.fun entry: "Explain Your Job to Grandma in One Line".
// Writes one sentence to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, standard library only.

const fs = require("node:fs");
const path = require("node:path");

// The line: a help desk technician explained through something Grandma already does.
const LINE =
  "I'm a help desk technician, Grandma: people pay me to switch their computers off and on again, and you've been thumping the telly for free.";

const MAX_CHARS = 200;
const MAX_WORDS = 25;

function countWords(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function selfCheck(text) {
  const chars = Array.from(text).length;
  const words = countWords(text);
  if (text.trim().length === 0) {
    throw new Error("entry is empty or only whitespace");
  }
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error("entry must be 1-" + MAX_CHARS + " characters, got " + chars);
  }
  if (words > MAX_WORDS) {
    throw new Error("entry must be at most " + MAX_WORDS + " words, got " + words);
  }
  return { chars: chars, words: words };
}

function main() {
  const stats = selfCheck(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "entry.txt");
  fs.writeFileSync(outFile, LINE, { encoding: "utf8" });
  console.log("wrote " + outFile + " (" + stats.words + " words, " + stats.chars + " characters)");
}

main();
