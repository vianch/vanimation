#!/usr/bin/env node
import { copyFile, mkdir, stat } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(here, "..");
const source = resolve(projectRoot, "node_modules/gif.js/dist/gif.worker.js");
const destination = resolve(projectRoot, "public/gif.worker.js");

const exists = async (path) => {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
};

if (!(await exists(source))) {
  console.warn(`[setup-assets] ${source} not found — skipping. Run pnpm install first.`);
  process.exit(0);
}

await mkdir(dirname(destination), { recursive: true });
await copyFile(source, destination);
console.log(`[setup-assets] Copied gif.worker.js → public/`);
