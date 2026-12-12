// Your Wallet the Day After Payday — entry writer.
//
// Payday made this wallet fat with rent money on Friday. By Saturday
// the owner had lent his brother $150 "till Tuesday", a promise with
// a due date the wallet has now personally met. The line keeps the
// wallet's own first-person voice, names the exact loan and the
// exact promise that emptied it, and lands its turn in the last
// three words: the debt has quietly changed direction.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Friday I was fat with rent money. Saturday he lent his brother $150 \"till Tuesday.\" I have met Tuesday. Tuesday owes me.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  chmodSync(target, 0o644);
}

main();
