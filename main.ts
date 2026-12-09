const LINE = "I tried a 5 a.m. morning routine, but the morning kept starting without me, so I let it win and negotiated a later start time from under the blanket.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
