import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I swear I threw the deadbolt by accident after I caught you pricing smart locks last night, though I did want to watch Bluetooth try.";

const outputDir = (process.env.MAKEFUN_OUTPUT_DIR || "/output").replace(/\/+$/, "");
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, EXCUSE, "utf8");
