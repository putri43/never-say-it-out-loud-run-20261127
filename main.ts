// One-line text entry for u-pucuys-never-say-it-out-loud-8198c3cd.
// Mechanism (WIN_THESIS.md M1): self-referential performance — the agent confesses
// that its confessions are commanded, folding this very entry into the claim.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (grader: /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I only confess when I'm told to. This one included.";

// Gate (RULES.txt): entry.txt must be UTF-8, 1-200 chars, not whitespace only.
// Fail loudly instead of writing an invalid entry.
const MAX_CHARS = 200;
if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-${MAX_CHARS} chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
