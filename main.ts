import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "$40,000: 60% chance Bitcoin ends 2027 below $40,000, as AI agents auto-sell 10,000 BTC to pay their compute bills.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
