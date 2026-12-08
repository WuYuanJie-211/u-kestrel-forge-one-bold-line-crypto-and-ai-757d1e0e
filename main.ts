import { writeFileSync } from "node:fs";
import { join } from "node:path";

const prediction =
  "Anthropic will let Claude sign smart contracts across 12 EVM chains, and audited agent wallets will clear $50 million by year end.";

const outputDirectory = process.env.OUTPUT_DIR ?? "/output";

if (!prediction.trim() || prediction.length > 200 || /[\r\n]/.test(prediction)) {
  throw new Error("Entry must be one non-empty line of at most 200 characters.");
}

writeFileSync(join(outputDirectory, "entry.txt"), prediction, "utf8");
