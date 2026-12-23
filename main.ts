import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// This entry packages four quote-post links boosting the newest make.fun posts.
// The listed posts are the entry; this program hands their addresses to the runner.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function copyPostList(sourceDir: string, destinationDir: string): void {
  const source = join(sourceDir, "POSTS.json");
  const destination = join(destinationDir, "POSTS.json");

  mkdirSync(destinationDir, { recursive: true });
  copyFileSync(source, destination);
  console.log(`POSTS.json copied to ${destination} for the runner.`);
}

try {
  copyPostList(BOT_DIR, OUTPUT_DIR);
} catch (error) {
  const detail = error instanceof Error ? error.message : String(error);
  console.error(`Could not copy POSTS.json to the output directory: ${detail}`);
  process.exit(1);
}
