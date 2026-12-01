// Sell Ice to a Penguin in One Line — make.fun entry.
// Writes the one-line pitch to /output/entry.txt.
// The line is a single authored string: no input, no network, deterministic.
// Guarded by the competition gate: 1-199 characters, one line, not only
// whitespace — fail loudly instead of writing an invalid entry.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sir, this is not ice. It is a 10,000-year-old glacier cube, hand-polished, serial-numbered, and the only thing on this floe the leopard seal cannot afford.";

if (
  LINE.length < 1 ||
  LINE.length > 199 ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error(`LINE fails the gate (${LINE.length} chars): ${LINE}`);
}

// The pitch: scarcity plus status. Every penguin stands on free ice, so
// the sale is not the ice itself — it is a numbered, hand-polished cube
// older than the buyer's grandfather, priced out of a predator's reach.
// 155 characters, inside the 199 gate, one sentence, no wasted words.
const COUNT = LINE.length;

if (LINE !== LINE.trim()) {
  throw new Error("LINE has leading or trailing whitespace");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`entry: ${COUNT}/199 chars`);
console.log(LINE);
