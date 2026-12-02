#!/usr/bin/env node
// scaffold.mjs — create a new HTML template project from the starter in one deterministic run.
// Every package comes from npm at its newest version; package.json is written only by npm.
//
// Usage:
//   node <skill>/scripts/scaffold.mjs <project-dir> [--no-bootstrap] [--icons fontawesome|remix|lucide]
//        [--with magnific-popup,flatpickr,nice-select2,isotope,apexcharts,parallax] [--force]
//
// Steps: copy starter → npm init -y → npm i (core + options) @latest → bootstrap-lite if --no-bootstrap
// → copy-vendors (plugins.css + paste <script> block into index.html) → npm pkg set watch/build
// → .gitignore → npm run build → list placeholders still to fill.

import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : fallback;
};
// first argument that is neither a flag nor the value of --icons / --with
const target = args.find((a, i) => !a.startsWith("--") && !["--icons", "--with"].includes(args[i - 1]));
if (!target) {
  console.error("Usage: node scaffold.mjs <project-dir> [--no-bootstrap] [--icons fontawesome|remix|lucide] [--with a,b] [--force]");
  process.exit(1);
}

const SKILL = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const STARTER = join(SKILL, "assets", "starter");
const DIR = resolve(target);
const ICONS = opt("--icons", "fontawesome");
const BOOTSTRAP = !flag("--no-bootstrap");
const EXTRA_MAP = {
  "magnific-popup": ["magnific-popup"],
  flatpickr: ["flatpickr"],
  "nice-select2": ["nice-select2"],
  isotope: ["isotope-layout", "imagesloaded"],
  apexcharts: ["apexcharts"],
  parallax: ["simple-parallax-js"],
};
const extras = (opt("--with", "") || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean)
  .flatMap((k) => EXTRA_MAP[k] ?? [k]);
const ICON_PKG = { fontawesome: "@fortawesome/fontawesome-free", remix: "remixicon", lucide: "lucide" }[ICONS];
if (!ICON_PKG) {
  console.error(`Unknown --icons ${ICONS}. Use fontawesome, remix or lucide.`);
  process.exit(1);
}

const sh = (cmd, cwd = DIR) => {
  console.log(`\n> ${cmd}`);
  execSync(cmd, { cwd, stdio: "inherit" });
};
const latest = (pkgs) => pkgs.map((p) => `${p}@latest`).join(" ");

// 1. copy the starter
if (existsSync(DIR) && readdirSync(DIR).length && !flag("--force")) {
  console.error(`${DIR} is not empty. Use an empty folder or pass --force.`);
  process.exit(1);
}
mkdirSync(DIR, { recursive: true });
cpSync(STARTER, DIR, { recursive: true });
console.log(`Starter copied to ${DIR}`);

// 2. package.json through npm, packages at latest
sh("npm init -y");
sh(`npm i -D ${latest(["sass"])}`);
const core = ["jquery", "gsap", "lenis", "swiper", "szmigiel-meanmenu", "jquery.marquee", ICON_PKG, ...(BOOTSTRAP ? ["bootstrap"] : []), ...extras];
sh(`npm i ${latest(core)}`);

// 3. no Bootstrap → enable bootstrap-lite
const stylePath = join(DIR, "assets", "sass", "style.scss");
if (!BOOTSTRAP) {
  const s = readFileSync(stylePath, "utf8").replace(/^\/\/ (@use "vendors\/bootstrap-lite" as \*;).*$/m, "$1");
  writeFileSync(stylePath, s);
  console.log("bootstrap-lite enabled in style.scss");
}

// 4. vendors → assets, then paste the <script> block
const vendorOut = execSync(`node "${join(SKILL, "scripts", "copy-vendors.mjs")}"`, { cwd: DIR, encoding: "utf8" });
console.log(vendorOut.split("Paste before")[0]);
const block = vendorOut
  .split("Paste before </body>")[1]
  .split("\n")
  .filter((l) => /<script|<!--/.test(l) && !/main\.js|Main JS/.test(l))
  .join("\n");
const indexPath = join(DIR, "index.html");
writeFileSync(indexPath, readFileSync(indexPath, "utf8").replace("    <!-- __VENDOR_SCRIPTS__ -->", block));
console.log("Vendor <script> block pasted into index.html");

// 5. scripts + ignore file
sh('npm pkg set scripts.watch="sass --watch assets/sass/style.scss:assets/css/style.css"');
sh('npm pkg set scripts.build="sass --no-source-map --style=expanded assets/sass/style.scss:assets/css/style.css"');
writeFileSync(join(DIR, ".gitignore"), "node_modules/\n");

// 6. build
sh("npm run build");

// 7. what is left to fill
const files = ["index.html", "assets/sass/style.scss", "assets/js/main.js", "assets/sass/abstracts/_variables.scss"];
const left = files.flatMap((f) => [...new Set(readFileSync(join(DIR, f), "utf8").match(/__[A-Z][A-Z0-9_]*__/g) ?? [])].map((t) => `${f}: ${t}`));
console.log(`\nScaffold done: Bootstrap ${BOOTSTRAP ? "yes" : "no (bootstrap-lite)"}, icons ${ICONS}${extras.length ? `, extras ${extras.join(", ")}` : ""}.`);
console.log("Next: write the direction + options at the top of _variables.scss, set tokens/fonts, and replace these placeholders:");
left.forEach((l) => console.log("  " + l));
