// Drama Queen Houseplant — make.fun bounty
// u-adzinsyariif-drama-queen-houseplant-8e43dba3
//
// A tiny program that writes exactly one line to /output/entry.txt:
// a single dramatic, funny complaint spoken by a houseplant nobody
// has watered. The line is embedded below as a constant — no input
// files, no network, no randomness. The program only ever writes
// the file; it never deletes the /output directory itself (the
// grader mounts it root-owned), it only creates it if missing.

import { mkdirSync, writeFileSync } from "node:fs";

// Draft 2 (revision) — sharper turn at the end: the plastic plant
// has never once been alive, yet it is still better cared for than
// the living plant. Betrayal + wounded dignity + deadpan accusation.
const LINE =
  "You watered the plastic plant again. It has never been alive, and somehow it is still better cared for than me.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt`);
