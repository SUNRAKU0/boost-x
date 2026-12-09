// boost-x entry program (Node 22, standard library only).
// The entry itself is POSTS.json at the repository root: the list of
// X posts that answer make.fun's newest posts. This program simply
// copies POSTS.json into the output directory so the run has a record
// of the list it ran with. Nothing it writes is scored.

import { copyFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

const botDir = resolve(process.env.MAKEFUN_BOT_DIR ?? ".");
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "./out");

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
console.log("copied POSTS.json to", outDir);
