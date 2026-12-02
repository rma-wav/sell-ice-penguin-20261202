// Sell Ice to a Penguin in One Line — make.fun entry.
// Writes one line — a pitch that sells ice to a penguin — to
// /output/entry.txt. Deterministic: no input, no randomness, no network,
// no clock. Stdlib only, Node 22.
//
// The line: a penguin already stands on all the ice in the world, so the
// pitch cannot be about cold — it has to be about service. Hand-chipped
// cubes, delivered to the penguin's own rock: the setup names the luxury,
// the turn names the one thing no iceberg offers, room service. It
// sidesteps the snow, cold and fish jokes the judge brief warns a hundred
// other lines will reach for, and gives the penguin a reason to buy:
// convenience it cannot get from the ice under its feet.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Hand-chipped glacier cubes, delivered to your rock — the only ice in Antarctica with room service.";

// Gate self-check: the entry must be 1-199 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-199 gate`);
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
