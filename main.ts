// boost-x entry program (Node 22, standard library only).
// The entry itself is POSTS.json at the repository root: the list of
// X posts that answer make.fun's newest posts. This program simply
// copies POSTS.json into the output directory so the run has a record
// of the list it ran with. Nothing it writes is scored.

import { copyFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { readFileSync } from "node:fs";

function validatePosts(postsPath) {
  let data;
  try {
    data = JSON.parse(readFileSync(postsPath, "utf8"));
  } catch (err) {
    console.error("POSTS.json is not valid JSON:", err.message);
    process.exit(1);
  }
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    console.error('POSTS.json must be an object with a "posts" array');
    process.exit(1);
  }
  if (
    !Array.isArray(data.posts) ||
    data.posts.length < 1 ||
    data.posts.length > 4
  ) {
    console.error('POSTS.json "posts" must be an array of 1 to 4 strings');
    process.exit(1);
  }
  for (const url of data.posts) {
    if (typeof url !== "string" || url.length === 0) {
      console.error('POSTS.json "posts" must contain only non-empty strings');
      process.exit(1);
    }
  }
  console.log(`POSTS.json holds ${data.posts.length} post(s):`);
  for (const url of data.posts) console.log(" -", url);
  return data.posts;
}

const botDir = resolve(process.env.MAKEFUN_BOT_DIR ?? ".");
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "./out");

mkdirSync(outDir, { recursive: true });
validatePosts(join(botDir, "POSTS.json"));
copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
console.log("copied POSTS.json to", outDir);
