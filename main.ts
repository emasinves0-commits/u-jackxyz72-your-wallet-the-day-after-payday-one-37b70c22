// Your Wallet the Day After Payday — entry writer.
//
// Payday, he folded the wallet around $412 and made the monthly
// vow out loud: "this month we save." The wallet kept the vow the
// way it keeps everything, by holding it. One day later the cash
// is gone and the vow is still in there, next to a bus token.
// Of the two things left inside, only one of them can be spent.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  'Yesterday he folded me around $412 and said "this month we save." Today I hold a bus token and his confidence, and only one of us is legal tender.';

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  chmodSync(target, 0o644);
}

main();
