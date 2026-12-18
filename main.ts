// Explain Your Job to Grandma in One Line — make.fun entry.
// Writes a single sentence to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Plain JavaScript on purpose: Node 22 standard library only, no TypeScript-only syntax.

const fs = require("node:fs");
const path = require("node:path");

const LINE =
  "Grandma, I test self-driving cars: I sit in the passenger seat gasping and clutching my handbag, exactly like you do when Grandpa drives.";

const MAX_WORDS = 25;
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function countWords(text) {
  const trimmed = text.trim();
  if (trimmed === "") return 0;
  return trimmed.split(/\s+/).length;
}

function countChars(text) {
  // Count code points rather than UTF-16 units, so the limit means what a reader expects.
  return Array.from(text).length;
}

function checkGate(text) {
  const words = countWords(text);
  const chars = countChars(text);
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error("entry has " + chars + " characters; allowed range is " + MIN_CHARS + "-" + MAX_CHARS);
  }
  if (words > MAX_WORDS) {
    throw new Error("entry has " + words + " words; the limit is " + MAX_WORDS);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line with no line breaks");
  }
  return { words: words, chars: chars };
}

function main() {
  const counts = checkGate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "entry.txt");
  // No trailing newline: the file holds the sentence and nothing else.
  fs.writeFileSync(outFile, LINE, "utf8");
  console.log("wrote " + outFile + " (" + counts.words + " words, " + counts.chars + " characters)");
}

main();
