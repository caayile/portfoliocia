import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

const root = process.cwd();
const stash = path.join(root, ".export-stash");
const pairs = [
  ["src/app/api", "api"],
  ["src/app/sakura", "sakura"],
];

function sleep(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function removeDir(target) {
  for (let i = 0; i < 8; i += 1) {
    try {
      rmSync(target, { recursive: true, force: true });
      if (!existsSync(target)) return;
    } catch {
      sleep(150 * (i + 1));
    }
  }
  rmSync(target, { recursive: true, force: true });
}

function hide() {
  mkdirSync(stash, { recursive: true });
  for (const [from, to] of pairs) {
    const src = path.join(root, from);
    const dest = path.join(stash, to);
    if (!existsSync(src)) continue;
    if (existsSync(dest)) removeDir(dest);
    cpSync(src, dest, { recursive: true, force: true });
    removeDir(src);
  }
}

function restore() {
  for (const [from, to] of pairs) {
    const src = path.join(root, from);
    const dest = path.join(stash, to);
    if (!existsSync(dest)) continue;
    if (existsSync(src)) removeDir(src);
    cpSync(dest, src, { recursive: true, force: true });
  }
  if (existsSync(stash)) removeDir(stash);
}

hide();
let status = 1;
try {
  const result = spawnSync("npx", ["next", "build"], {
    stdio: "inherit",
    shell: true,
    env: { ...process.env, GITHUB_PAGES: "true" },
  });
  status = result.status ?? 1;
  if (status === 0) {
    writeFileSync(path.join(root, "out", ".nojekyll"), "");
  }
} finally {
  restore();
}

process.exit(status);
