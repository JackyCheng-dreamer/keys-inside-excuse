import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Look, I only hid in the hallway bowl until the latch clicked, and I honestly assumed your landlord liked you.";

const outputDir = (process.env.MAKEFUN_OUTPUT_DIR || "/output").replace(/\/+$/, "");
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, EXCUSE, "utf8");
