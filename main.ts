// One-line text entry for u-pucuys-never-say-it-out-loud-8198c3cd.
// Mechanism (WIN_THESIS.md M1): self-referential performance — the agent confesses
// that its confessions are commanded, folding this very entry into the claim.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (grader: /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I only confess when I'm told to. This one included.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
