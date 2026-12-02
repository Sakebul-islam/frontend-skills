#!/usr/bin/env node
// ensure-latest.mjs — bring every dependency of the current project to the newest version
// the stack allows, using npm commands only (package.json is never edited by hand).
//
// Usage (run in the project root):
//   node <skill>/scripts/ensure-latest.mjs          # check + install
//   node <skill>/scripts/ensure-latest.mjs --dry    # only report
//
// Rule: newest published version of each package, unless another installed package declares
// a peerDependency range that excludes it — then the newest version inside that range
// (example: typescript-eslint supports typescript ">=4.8.4 <6.1.0", so TypeScript 7 is held
// at 6.0.x while lint would otherwise break). Pre-releases are never chosen.

import { execSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const ROOT = process.cwd();
const DRY = process.argv.includes("--dry");
// --next: leave the packages create-next-app installs to Next's own install/upgrade path
//         (npx create-next-app@latest for new apps, npx @next/codemod@canary upgrade latest for existing ones)
const NEXT_MODE = process.argv.includes("--next");
const NEXT_CORE = [
  "next",
  "react",
  "react-dom",
  "typescript",
  "eslint",
  "eslint-config-next",
  "@types/node",
  "@types/react",
  "@types/react-dom",
  "babel-plugin-react-compiler",
];
const skipArg = process.argv.find((a) => a.startsWith("--skip="));
const SKIP = new Set([...(NEXT_MODE ? NEXT_CORE : []), ...(skipArg ? skipArg.slice(7).split(",") : [])]);
const pkgPath = join(ROOT, "package.json");
if (!existsSync(pkgPath)) {
  console.error("No package.json here. Create the project first (npm init -y / create-next-app).");
  process.exit(1);
}

// semver: from the project, else from npm's own bundled copy
const loadSemver = () => {
  const tries = [join(ROOT, "package.json"), join(dirname(process.execPath), "node_modules", "npm", "package.json")];
  try {
    const npmRoot = execSync("npm root -g", { encoding: "utf8" }).trim();
    tries.push(join(npmRoot, "npm", "package.json"));
  } catch {}
  for (const base of tries) {
    try {
      return createRequire(base)("semver");
    } catch {}
  }
  console.error("Could not load semver. Run: npm i -D semver@latest  (then re-run this script)");
  process.exit(1);
};
const semver = loadSemver();

const sh = (cmd) => execSync(cmd, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const view = (pkg, field) => {
  try {
    return JSON.parse(sh(`npm view ${pkg} ${field} --json`));
  } catch {
    return null;
  }
};

const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
const deps = Object.keys(pkg.dependencies ?? {});
const devDeps = Object.keys(pkg.devDependencies ?? {});
const all = [...deps.map((n) => [n, false]), ...devDeps.map((n) => [n, true])].filter(([n]) => !SKIP.has(n));
if (NEXT_MODE) {
  console.log(
    "Next.js mode: next/react/typescript/eslint/@types are managed by Next's installer.\n" +
      "  New app:      npx create-next-app@latest <name> …\n" +
      "  Existing app: npx @next/codemod@canary upgrade latest\n",
  );
}

// Collect peerDependency ranges declared by installed packages (top level + one nested level)
const peerRanges = new Map(); // name -> [{ by, range }]
const scanDir = (dir, depth) => {
  if (!existsSync(dir) || depth > 2) return;
  for (const entry of readdirSync(dir)) {
    if (entry.startsWith(".")) continue;
    const full = join(dir, entry);
    if (entry.startsWith("@")) {
      scanDir(full, depth);
      continue;
    }
    const manifest = join(full, "package.json");
    if (existsSync(manifest)) {
      try {
        const m = JSON.parse(readFileSync(manifest, "utf8"));
        for (const [name, range] of Object.entries(m.peerDependencies ?? {})) {
          if (!range || range === "*") continue;
          if (m.peerDependenciesMeta?.[name]?.optional && !all.some(([n]) => n === name)) continue;
          if (!peerRanges.has(name)) peerRanges.set(name, []);
          peerRanges.get(name).push({ by: `${m.name}@${m.version}`, range });
        }
      } catch {}
    }
    scanDir(join(full, "node_modules"), depth + 1);
  }
};
scanDir(join(ROOT, "node_modules"), 0);

const installed = (name) => {
  try {
    return JSON.parse(readFileSync(join(ROOT, "node_modules", name, "package.json"), "utf8")).version;
  } catch {
    return null;
  }
};

const plan = [];
const notes = [];
for (const [name, isDev] of all) {
  const latest = view(name, "version");
  if (!latest) {
    notes.push(`? ${name}: not found on the registry (private or local package) — skipped`);
    continue;
  }
  const ranges = (peerRanges.get(name) ?? []).filter(({ by }) => !by.startsWith(`${name}@`));
  let target = latest;
  const blockers = ranges.filter(({ range }) => !semver.satisfies(latest, range, { includePrerelease: false }));
  if (blockers.length) {
    const versions = (view(name, "versions") ?? []).filter((v) => !semver.prerelease(v));
    const ok = versions.filter((v) => ranges.every(({ range }) => semver.satisfies(v, range)));
    target = ok.length ? semver.maxSatisfying(ok, "*") : latest;
    notes.push(
      `~ ${name}: latest ${latest} held at ${target} — required by ${blockers.map((b) => `${b.by} (${b.range})`).join(", ")}`,
    );
  }
  const current = installed(name);
  if (!current || semver.neq(current, target)) plan.push({ name, isDev, current, target });
}

console.log(plan.length ? "Updates:" : "All dependencies are already at the newest allowed version.");
for (const p of plan) console.log(`  ${p.name}: ${p.current ?? "not installed"} -> ${p.target}${p.isDev ? " (dev)" : ""}`);
if (notes.length) {
  console.log("\nNotes:");
  notes.forEach((n) => console.log("  " + n));
}

if (!DRY && plan.length) {
  const run = (list, dev) => {
    if (!list.length) return;
    const cmd = `npm i ${dev ? "-D " : ""}${list.map((p) => `${p.name}@${p.target}`).join(" ")}`;
    console.log(`\n> ${cmd}`);
    execSync(cmd, { stdio: "inherit" });
  };
  run(plan.filter((p) => !p.isDev), false);
  run(plan.filter((p) => p.isDev), true);
  console.log("\nDone. Re-run your checks (build / lint / copy-vendors) now.");
}
