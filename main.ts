import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const entry =
  "Restart required. Your 40 unsaved tabs, the report due in 20 minutes, and the password you never wrote down are all about to vanish — " +
  "but this update is very important.";

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
chmodSync(outPath, 0o644);

// Sanity: resolve our own location without ever touching process.cwd().
void fileURLToPath(import.meta.url);
