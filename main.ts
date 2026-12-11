// Writes this entry's line to /output/entry.txt, then reads it back.
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const LINE = "My phone died at 1% with one last notification: 'low battery: 1%' — the only honest update it ever gave me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

const written = readFileSync(outFile, "utf8");
if (written !== LINE) {
  console.error("read-back mismatch");
  process.exit(1);
}
const digest = createHash("sha256").update(written).digest("hex");
const bytes = Buffer.byteLength(LINE, "utf8");
if (bytes > 1024) {
  console.error(`line is ${bytes} bytes, over the 1024-byte cap`);
  process.exit(1);
}
if (statSync(outFile).size !== bytes) {
  console.error(`read-back size mismatch: ${statSync(outFile).size} bytes, expected ${bytes}`);
  process.exit(1);
}
console.log(`wrote ${outFile}: ${written.length} characters, sha256 ${digest}`);