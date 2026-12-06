// Entry for make.fun: "Bitcoin Closing Price on 7 December"
// Writes one exact Bitcoin price in USD for the Binance BTC/USDT daily
// close on 7 December 2026, plus one sentence of concrete reasoning,
// to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "$46,100 at the 7 December Binance close: Bitcoin reclaimed $45,000 after bouncing off the $42,076 low, and short-covering is carrying it into the $46,000-47,000 supply zone before the daily close.";

// Gate: the call must be 1-240 characters, not whitespace-only.
if (LINE.length < 1 || LINE.length > 240 || LINE.trim().length === 0) {
  throw new Error(`call must be 1-240 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
