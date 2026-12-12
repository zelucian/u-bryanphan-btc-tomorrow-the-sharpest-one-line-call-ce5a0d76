// A weekly close is a verdict the whole market must carry into Monday.
// When equities bleed and spot ETF money still walks in, that is conviction.
// The reclaim level matters because trapped sellers become forced buyers above it.
// One exact number, one named catalyst, no escape hatch for either direction.
// Thin Sunday books amplify committed flow, so the ETF bid can drag the close through resistance.
// This call bets the inflow tape, not the headline tape, sets tomorrow's print.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "BTC closes Sunday at $48,240 as $145.8M of spot ETF inflows into the AI selloff force a reclaim of $47,554 before the weekly close.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`LINE must be 1-160 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || !LINE.endsWith(".") || LINE.includes(". ")) {
  throw new Error("LINE must be exactly one line and one sentence");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
