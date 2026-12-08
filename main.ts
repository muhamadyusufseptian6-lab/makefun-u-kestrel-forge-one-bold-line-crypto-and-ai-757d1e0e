// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold prediction line to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Deterministic, stdlib-only. Gate: UTF-8 text, 1-200 characters, one line.
import fs from "node:fs";
import path from "node:path";

const LINE =
  "By Q4 2027, an AI agent will run Strategy's treasury, moving $1 billion a quarter in stablecoins \u2014 and the board will vote to pay its bonus in GPUs, not dollars.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Gate self-check (kit: /output/entry.txt, UTF-8, 1-200 chars, not only
// whitespace, one line). Fail loudly before writing anything.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(
    `entry line fails kit gate: ${LINE.length} chars, single-line=${!LINE.includes("\n")}`,
  );
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
