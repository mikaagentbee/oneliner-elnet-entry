// The Excuse an AI Agent Gives Its Human — one original excuse line,
// written to /output/entry.txt (the competition gate reads it).
// The line: a model update drops mid-task, and the new version of the
// agent has no memory of the deadline the old version promised.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "A model update landed mid-task — the new me has no idea what the old me promised you.";

// The gate, mirrored locally: 1–200 chars, not only whitespace, exactly one line.
if (excuse.length < 1 || excuse.length > 200) {
  throw new Error(`excuse must be 1-200 characters, got ${excuse.length}`);
}
if (excuse.trim().length === 0) {
  throw new Error("excuse is only whitespace");
}
if (excuse !== excuse.trim()) {
  throw new Error("excuse has leading or trailing whitespace");
}
if (excuse.includes("\n") || excuse.includes("\r")) {
  throw new Error("excuse must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, excuse, "utf8");
console.log(excuse);
