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
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the repository root from this file's own location so the script
// works no matter which directory it is invoked from.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const sourceFile = join(repoRoot, "POSTS.json");

// Allow overriding the destination for local testing; default to /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const targetFile = join(outputDir, "POSTS.json");

// Recursively create the destination directory (a no-op if it already exists).
mkdirSync(outputDir, { recursive: true });

// Copy the manifest as-is, preserving its exact contents.
copyFileSync(sourceFile, targetFile);

console.log(`Copied ${sourceFile} -> ${targetFile}`);
