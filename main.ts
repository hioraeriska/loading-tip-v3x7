import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Tip: Fold your fitted sheet into a neat square, then accept the lumpy " +
  "ball you actually made as modern art.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
