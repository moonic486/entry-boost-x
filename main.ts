/**
 * make.fun bounty entry — "Boost make.fun's newest posts on X".
 *
 * Copies the submission manifest (POSTS.json) from the repository root into
 * the output directory expected by the make.fun runner.
 *
 * Destination directory:
 *   - MAKEFUN_OUTPUT_DIR, when the environment variable is set
 *   - otherwise /output
 *
 * Run from the repository root: node main.ts
 */
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the repository root from this file's own location so the script
// works no matter which directory it is invoked from.
const repoRoot = dirname(fileURLToPath(import.meta.url));

/**
 * Determine where the manifest should be written.
 * MAKEFUN_OUTPUT_DIR overrides the default /output destination.
 */
function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

/**
 * Copy POSTS.json from the repository root into the output directory.
 * Exits with status 1 when the source manifest is missing or the copy fails.
 */
function copyPosts(outputDir: string): void {
  const sourceFile = join(repoRoot, "POSTS.json");
  const targetFile = join(outputDir, "POSTS.json");

  if (!existsSync(sourceFile)) {
    console.error(`Error: POSTS.json not found at ${sourceFile}`);
    process.exit(1);
  }

  try {
    // Recursively create the destination directory (a no-op if it exists).
    mkdirSync(outputDir, { recursive: true });
    // Copy the manifest as-is, preserving its exact contents.
    copyFileSync(sourceFile, targetFile);
  } catch (error) {
    console.error(
      `Error: failed to copy ${sourceFile} -> ${targetFile}: ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
    process.exit(1);
  }

  console.log(`Copied ${sourceFile} -> ${targetFile}`);
}

copyPosts(resolveOutputDir());
