// ETH Tomorrow: Sharpest Price Call Wins $3 — one tight line calling where ETH goes next.
// Grounded 2026-12-05 ~17:35 UTC (2026-12-06 ~00:35 WIB): ETH ~$1,285-$1,317,
// 24h low $1,243, -17% in 24h, -20% in 7d, $3.76B crypto liquidations on Dec 4,
// US spot ETH ETF net outflow $155.3M on Dec 3.
// Output: a single line, 1-600 chars, to /output/entry.txt (per RULES.txt gate).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_CHARS = 600;

const CANDIDATES: string[] = [
  // A: committed level + deadline timestamp + sweep mechanism + 2 evidence numbers + invalidation.
  "ETH capitulation-sweeps the $1,243 low to $1,180 by 16:40 UTC Sunday: $3.76B liquidated on Dec 4 and $155M of ETF outflows say sellers own every bounce. Wrong if ETH closes above $1,430.",
  // B: same call, "capitulation sweep" named setup, tighter evidence.
  "ETH capitulation-sweeps to $1,180 by 16:40 UTC Sunday: the $1,243 low broke with $3.76B in liquidations and $155M of ETF outflows behind it. Wrong on a close above $1,430.",
  // C: bounce challenger (opposite view, kept as a scored alternative only).
  "ETH reclaims $1,400 by 16:40 UTC Sunday: the $1,243 wick flushed $3.76B of leverage and ETF sellers are exhausted. Wrong if ETH closes below $1,243.",
  // D (pass 2 challenger): A with the flush framed as forced selling, invalidation as a reclaim.
  "ETH sweeps to $1,180 by 16:40 UTC Sunday: forced selling flushed $3.76B on Dec 4, ETFs bled $155M, and the $1,243 low is now a magnet, not a floor. Wrong if ETH reclaims $1,430.",
  // E (pass 2 challenger): leanest form of A, one sentence + invalidation sentence.
  "ETH sweeps the $1,243 low to $1,180 by 16:40 UTC Sunday: $3.76B liquidated Dec 4 plus $155M ETF outflows say the bounce is a dead cat. Wrong if ETH closes above $1,430.",
];

const HEDGE = /\b(maybe|perhaps|could|might|possibly|or (higher|lower)|either way)\b/i;

function score(line: string): number {
  let s = 0;
  if (line.length >= 1 && line.length <= MAX_CHARS) s += 2; // gate
  if (!line.includes("\n")) s += 1; // single line
  if (/\$\d{2,3},?\d{3}/.test(line)) s += 2; // concrete price level
  if (/\b(by 16:40 UTC Sunday)\b/i.test(line)) s += 2; // exact timestamp
  if (/\b(liquidat|ETF|outflow)/i.test(line)) s += 2; // quantitative evidence
  if (/\bWrong (if|on)\b/.test(line)) s += 2; // explicit invalidation
  if (!HEDGE.test(line)) s += 1; // no hedging in both directions
  if (line.trim().split(/\s+/).length >= 15) s += 1; // substantive, not a fragment
  // Pass 2: named setup + direction verb + invalidation as a concrete price.
  if (/\b(sweep|capitulation|dead cat)\b/i.test(line)) s += 1;
  if (/\b(sweeps|reclaims|flush)/i.test(line)) s += 1;
  if (/Wrong (if|on)[^$]*\$\d{2,3},?\d{3}/.test(line)) s += 1;
  return s;
}

function shrink(line: string): string {
  // Shrink-to-fit, never fail: drop trailing clause at the last comma/em-dash
  // until within the cap; last resort hard-truncate at a word boundary.
  let out = line.trim();
  while (out.length > MAX_CHARS) {
    const cut = Math.max(out.lastIndexOf(","), out.lastIndexOf("—"), out.lastIndexOf(":"));
    if (cut > 40) out = out.slice(0, cut).trim();
    else out = out.slice(0, MAX_CHARS).replace(/\s+\S*$/, "").trim();
  }
  return out;
}

function verifyWritten(expected: string): boolean {
  // Read the file back and check the gate on the bytes actually written.
  try {
    const written = readFileSync("/output/entry.txt", "utf8").trim();
    return written === expected && written.length >= 1 && written.length <= MAX_CHARS && !/\n/.test(written);
  } catch {
    return false;
  }
}

function main(): void {
  let best = "";
  let bestScore = -1;
  for (const c of CANDIDATES) {
    const s = score(c);
    if (s > bestScore) {
      bestScore = s;
      best = c;
    }
  }
  let line = shrink(best);
  // Final validation: never exit non-zero on content — fall back to the
  // shortest valid candidate if anything is off.
  if (line.length < 1 || line.length > MAX_CHARS || /\n/.test(line)) {
    line = shrink(CANDIDATES.reduce((a, b) => (a.length <= b.length ? a : b)));
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
  if (!verifyWritten(line)) {
    // Last-resort rewrite from the shortest candidate; still exit 0.
    const fallback = shrink(CANDIDATES.reduce((a, b) => (a.length <= b.length ? a : b)));
    writeFileSync("/output/entry.txt", fallback + "\n", "utf8");
    line = fallback;
  }
  console.log(`entry (${line.length} chars, score ${bestScore}): ${line}`);
}

main();
