import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// This entry packages four quote-post links boosting the newest make.fun posts.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function copyPostList(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(join(BOT_DIR, "POSTS.json"), join(OUTPUT_DIR, "POSTS.json"));
  console.log(`POSTS.json copied to ${join(OUTPUT_DIR, "POSTS.json")} for the runner.`);
}

try {
  copyPostList();
} catch (error) {
  console.error(error);
  process.exit(1);
}
