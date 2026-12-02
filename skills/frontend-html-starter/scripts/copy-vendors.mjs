#!/usr/bin/env node
// copy-vendors.mjs — copy vendor files from node_modules into a static HTML template,
// using the house layout:
//   JS  -> assets/js/vendor/
//   CSS -> assets/plugins/            (+ assets/css/plugins.css @import bundle is generated)
//   Font Awesome webfonts -> assets/webfonts/   (plugins/../webfonts resolves correctly)
//
// Usage (run from the template root, after `npm i <packages>@latest`):
//   node <skill-folder>/scripts/copy-vendors.mjs [--assets assets] [--dry] [--no-plugins-css]
//
// Copies only packages that are installed and prints the <script> block in load order.
// Never edits package.json and never installs anything.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve, basename, dirname } from "node:path";

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const DRY = args.includes("--dry");
const WRITE_PLUGINS_CSS = !args.includes("--no-plugins-css");
const ROOT = process.cwd();
const ASSETS = resolve(ROOT, flag("--assets", "assets"));
const NM = resolve(ROOT, "node_modules");

if (!existsSync(NM)) {
  console.error("node_modules not found. Run `npm i <packages>@latest` in the template root first.");
  process.exit(1);
}

// Order here = load order in the page footer and in plugins.css.
// [package, label, [[source, "js"|"css", renameTo?], ...]]
const MAP = [
  ["jquery", "Jquery JS", [["dist/jquery.min.js", "js"]]],
  ["jquery.marquee", "Marquee JS", [["jquery.marquee.min.js", "js", "marquee.min.js"]]],
  ["bootstrap", "Bootstrap JS", [["dist/js/bootstrap.bundle.min.js", "js"], ["dist/css/bootstrap.min.css", "css"]]],
  // Icon set — install ONE of these three (chosen at setup)
  ["@fortawesome/fontawesome-free", "Fontawesome icon", [["css/all.min.css", "css", "fontawesome.min.css"]]],
  ["remixicon", "Remix icon", [
    ["fonts/remixicon.css", "css", "remixicon/remixicon.css"],
    ["fonts/remixicon.woff2", "asset", "remixicon/remixicon.woff2"],
    ["fonts/remixicon.woff", "asset", "remixicon/remixicon.woff"],
    ["fonts/remixicon.ttf", "asset", "remixicon/remixicon.ttf"],
    ["fonts/remixicon.eot", "asset", "remixicon/remixicon.eot"],
    ["fonts/remixicon.svg", "asset", "remixicon/remixicon.svg"],
  ]],
  ["lucide", "Lucide icons JS", [["dist/umd/lucide.min.js", "js"]]],
  ["swiper", "Swiper Carousel JS", [["swiper-bundle.min.js", "js"], ["swiper-bundle.min.css", "css"]]],
  ["szmigiel-meanmenu", "Mean menu JS", [["jquery.meanmenu.min.js", "js"], ["meanmenu.min.css", "css"]]],
  ["magnific-popup", "Magnific Popup JS", [["dist/jquery.magnific-popup.min.js", "js"], ["dist/magnific-popup.css", "css"]]],
  ["flatpickr", "flatpickr JS", [["dist/flatpickr.min.js", "js"], ["dist/flatpickr.min.css", "css"]]],
  ["nice-select2", "Nice Select JS", [["dist/js/nice-select2.js", "js"], ["dist/css/style.css", "css", "nice-select2.css"]]],
  ["isotope-layout", "Isotope JS", [["dist/isotope.pkgd.min.js", "js"]]],
  ["imagesloaded", "imagesLoaded JS", [["imagesloaded.pkgd.min.js", "js"]]],
  ["apexcharts", "apexcharts JS", [["dist/apexcharts.min.js", "js"]]],
  ["gsap", "GSAP", [
    ["dist/gsap.min.js", "js"],
    ["dist/ScrollTrigger.min.js", "js"],
    ["dist/ScrollToPlugin.min.js", "js"],
    ["dist/SplitText.min.js", "js"],
  ]],
  ["lenis", "Lenis", [["dist/lenis.min.js", "js"], ["dist/lenis.css", "css"]]],
  ["simple-parallax-js", "simpleParallax (global: SimpleParallax)", [["dist/vanilla/simpleParallaxVanilla.umd.js", "js", "simpleParallax.umd.js"]]],
];

const out = { js: join(ASSETS, "js", "vendor"), css: join(ASSETS, "plugins"), asset: join(ASSETS, "plugins") };
const copied = [];
const skipped = [];
const scriptTags = [];
const cssFiles = [];

const copy = (src, dest) => {
  if (!DRY) {
    mkdirSync(dirname(dest), { recursive: true });
    cpSync(src, dest, { recursive: true });
  }
  copied.push(`${src.slice(NM.length + 1)} -> ${dest.slice(ROOT.length + 1)}`);
};

for (const [pkg, label, files] of MAP) {
  const pkgDir = join(NM, pkg);
  if (!existsSync(pkgDir)) continue; // not installed: not wanted
  let labelled = false;
  for (const [rel, kind, rename] of files) {
    const src = join(pkgDir, rel);
    if (!existsSync(src)) {
      skipped.push(`${pkg}/${rel} (missing in this version — check the package's dist folder)`);
      continue;
    }
    const name = rename ?? basename(rel);
    copy(src, join(out[kind], name));
    if (kind === "js") {
      if (!labelled) {
        scriptTags.push(`    <!-- ${label} -->`);
        labelled = true;
      }
      scriptTags.push(`    <script src="./assets/js/vendor/${name}"></script>`);
    } else if (kind === "css") {
      cssFiles.push([label, name]);
    } // "asset": fonts next to their CSS, copied but not imported
  }
}

// Font Awesome webfonts: all.min.css points at ../webfonts/, which from assets/plugins/ is assets/webfonts/.
const faWebfonts = join(NM, "@fortawesome/fontawesome-free/webfonts");
if (existsSync(faWebfonts)) {
  for (const f of readdirSync(faWebfonts)) copy(join(faWebfonts, f), join(ASSETS, "webfonts", f));
}

if (WRITE_PLUGINS_CSS && cssFiles.length) {
  const body = cssFiles
    .map(([label, name]) => `/* == ${label.replace(/ JS$/, "")} == */\n@import url(../plugins/${name});\n`)
    .join("\n");
  const target = join(ASSETS, "css", "plugins.css");
  if (!DRY) {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, body);
  }
  copied.push(`(generated) ${target.slice(ROOT.length + 1)}`);
}

console.log(DRY ? "Dry run — would copy:" : "Copied:");
for (const line of copied.filter((l) => !l.includes("webfonts"))) console.log("  " + line);
const fontCount = copied.filter((l) => l.includes("webfonts")).length;
if (fontCount) console.log(`  + ${fontCount} Font Awesome webfont file(s) -> assets/webfonts/`);
if (skipped.length) {
  console.log("\nSkipped:");
  for (const line of skipped) console.log("  " + line);
}
console.log("\nPaste before </body> (then your own files: backToTop is inside main.js, main.js last):\n");
console.log(scriptTags.join("\n"));
console.log('    <!-- Main JS -->\n    <script src="./assets/js/main.js"></script>');
