import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
// One deterministic write, no network, no randomness, no clock.
// The output directory comes from the environment when set.
const TEXT = "I archived 47 alerts because the red dot bothered me. The last one said 'flatline'.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const target = `${outDir}/entry.txt`;
writeFileSync(target, TEXT, "utf8");
chmodSync(target, 0o644);
