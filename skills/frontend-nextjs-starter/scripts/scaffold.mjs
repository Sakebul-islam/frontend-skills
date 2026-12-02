#!/usr/bin/env node
// scaffold.mjs — create a new Next.js template from the official installer + the house starter, in one run.
// Next core (next, react, typescript, eslint, @types) comes from `npx create-next-app@latest`;
// every other package is installed with npm at its newest version. package.json is never hand-edited.
//
// Usage:
//   node <skill>/scripts/scaffold.mjs <project-dir> --slug <demo-slug> [--no-bootstrap]
//        [--icons fontawesome|remix|lucide] [--with lightbox,dates,marquee,parallax] [--no-verify]
//
// --slug: the first demo's route folder (kebab-case concept, e.g. cloud-kitchen, bookkeeping).
//         Default: derived from the project folder name.

import { execSync } from "node:child_process";
import { cpSync, existsSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : fallback;
};
const target = args.find((a, i) => !a.startsWith("--") && !["--icons", "--with", "--slug"].includes(args[i - 1]));
if (!target) {
  console.error("Usage: node scaffold.mjs <project-dir> --slug <demo-slug> [--no-bootstrap] [--icons fontawesome|remix|lucide] [--with a,b]");
  process.exit(1);
}

const SKILL = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const STARTER = join(SKILL, "assets", "starter");
const DIR = resolve(target);
const kebab = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const SLUG = kebab(opt("--slug", basename(DIR)));
const ICONS = opt("--icons", "fontawesome");
const BOOTSTRAP = !flag("--no-bootstrap");
const EXTRA_MAP = {
  lightbox: ["yet-another-react-lightbox"],
  dates: ["react-flatpickr", "flatpickr"],
  marquee: ["react-fast-marquee"],
  parallax: ["simple-parallax-js"],
};
const extras = (opt("--with", "") || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean)
  .flatMap((k) => EXTRA_MAP[k] ?? [k]);
const ICON_PKG = { fontawesome: "@fortawesome/fontawesome-free", remix: "remixicon", lucide: "lucide-react" }[ICONS];
if (!ICON_PKG) {
  console.error(`Unknown --icons ${ICONS}. Use fontawesome, remix or lucide.`);
  process.exit(1);
}
if (!SLUG || SLUG === "home-one") {
  console.error("Pass --slug <demo-slug> (kebab-case concept name, not home-one).");
  process.exit(1);
}
if (existsSync(DIR) && readdirSync(DIR).length) {
  console.error(`${DIR} is not empty. create-next-app needs a new or empty folder.`);
  process.exit(1);
}

const sh = (cmd, cwd = DIR) => {
  console.log(`\n> ${cmd}`);
  execSync(cmd, { cwd, stdio: "inherit" });
};
const latest = (pkgs) => pkgs.map((p) => `${p}@latest`).join(" ");

// 1. official installer
sh(
  `npx -y create-next-app@latest "${basename(DIR)}" --ts --eslint --app --src-dir --no-tailwind --no-react-compiler --no-cache-components --import-alias "@/*" --use-npm --disable-git`,
  dirname(DIR),
);

// 2. house packages at latest
const deps = ["gsap", "lenis", "swiper", "react-hook-form", "react-hot-toast", ICON_PKG, ...(BOOTSTRAP ? ["bootstrap", "react-bootstrap"] : []), ...extras];
sh(`npm i ${latest(deps)}`);
sh(`npm i -D ${latest(["sass"])}`);

// 3. boilerplate out, starter in
for (const f of ["src/app/page.tsx", "src/app/page.module.css", "src/app/globals.css"]) rmSync(join(DIR, f), { force: true });
cpSync(STARTER, DIR, { recursive: true });
rmSync(join(DIR, ".next"), { recursive: true, force: true });
console.log("Starter copied");

// 4. options
const layoutPath = join(DIR, "src", "app", "layout.tsx");
let layout = readFileSync(layoutPath, "utf8");
const stylePath = join(DIR, "src", "sass", "style.scss");
if (!BOOTSTRAP) {
  layout = layout.replace(/^import "bootstrap\/dist\/css\/bootstrap\.min\.css";\n/m, "");
  writeFileSync(stylePath, readFileSync(stylePath, "utf8").replace(/^\/\/ (@use "vendors\/bootstrap-lite" as \*;).*$/m, "$1"));
}
if (ICONS !== "fontawesome") {
  layout = layout.replace(/^import "@fortawesome\/fontawesome-free\/css\/all\.min\.css";.*$/m, (l) => `// ${l}`);
}
if (ICONS === "remix") {
  layout = layout.replace(/^\/\/ (import "remixicon\/fonts\/remixicon\.css";)/m, "$1");
}
writeFileSync(layoutPath, layout);

// 5. rename the demo home-one → slug (folders, routes, wrapper class, links, redirect)
for (const base of ["src/app", "src/components", "src/content", "src/types"]) {
  const from = join(DIR, base, "home-one");
  if (existsSync(from)) renameSync(from, join(DIR, base, SLUG));
}
const walk = (dir, acc = []) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, acc);
    else if (/\.(tsx?|scss)$/.test(f)) acc.push(p);
  }
  return acc;
};
for (const file of [...walk(join(DIR, "src")), join(DIR, "next.config.ts")]) {
  const s = readFileSync(file, "utf8");
  // @/components/home-one, "/home-one", className="home-one" — the SCSS comment example (.home-two) is untouched
  const next = s.replace(/home-one/g, SLUG);
  if (next !== s) writeFileSync(file, next);
}
console.log(`Demo renamed: home-one → ${SLUG}`);

// 6. verify
if (!flag("--no-verify")) {
  sh("npm run lint");
  sh("npm run build");
}

// 7. what is left to fill
const left = walk(join(DIR, "src")).flatMap((f) =>
  [...new Set(readFileSync(f, "utf8").match(/__[A-Z][A-Z0-9_]*__/g) ?? [])].map((t) => `${f.slice(DIR.length + 1)}: ${t}`),
);
console.log(`\nScaffold done: demo /${SLUG}, Bootstrap ${BOOTSTRAP ? "yes" : "no (bootstrap-lite)"}, icons ${ICONS}${extras.length ? `, extras ${extras.join(", ")}` : ""}.`);
console.log("Next: write the direction + options at the top of src/sass/abstracts/_variables.scss, set tokens/next/font, and replace:");
left.forEach((l) => console.log("  " + l));
