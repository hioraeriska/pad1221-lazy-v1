const SETUP = "I tried a 5 a.m. morning routine, but the morning kept starting without me, ";
const PUNCH = "so I let it win and negotiated a later start time from under the blanket.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = SETUP + PUNCH;
if (line.length > 200 || line.trim().length === 0) {
  throw new Error("entry line must be 1-200 non-blank characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
