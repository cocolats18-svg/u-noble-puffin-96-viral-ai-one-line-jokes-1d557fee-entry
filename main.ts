import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "I told my AI to be more human, so it started ignoring my messages and blaming the Wi-Fi.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
