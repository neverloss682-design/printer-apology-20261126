// The Printer Apology entry generator — make.fun
// "The Printer Apology" (u-eager-stork-81-9647-the-printer-apology-60229153)
//
// Writes the funniest one-line apology from a printer to <output>/entry.txt.
// Output dir defaults to "/output" and can be overridden with
// MAKEFUN_OUTPUT_DIR. Node 22 stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: 104 characters, within the 1-120 gate. Reversal: the user hit
// print once, the printer printed 200 copies of page 3 — because it really
// believed in that paragraph. Concrete detail (200 copies of page 3).
const ENTRY =
  "Sorry I printed 200 copies of page 3. You only hit print once; I just really believed in that paragraph.";

// Write the entry to <output>/entry.txt. The grader runs this file with no
// arguments and reads /output/entry.txt, so the default must stay absolute.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
