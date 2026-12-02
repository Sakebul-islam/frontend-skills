# Preview landing, documentation and item description

Every house template ships with three marketing pieces besides the template itself. Build
them only when the user asks for them (or asks for "the full package").

## Contents
1. Preview landing page (sales/demo page)
2. Documentation folder
3. Item description (`html-stracture.html`)
4. HTML vs Next.js variants

---

## 1. Preview landing page

A separate small project (own repo, e.g. `<name>-landing`) with the **same stack and SCSS
architecture** as the template (starter applies), one `index.html`, and `documentation/`.

Section order (2026 house landings: ambrosia, eduflow, instituteflow):
```
header.header-landing        top offer bar (optional) + logo + nav (Demos, Features, Documentation, Support) + Purchase button
section.hero                 h1 "<Name> – <niche> HTML Template", 3 short feature chips, 3 counters (demos, inner pages, elements), auto-scrolling demo strip
section.demos#demo           section header + big count ("05" demos) + 2-column grid of home demo cards
section.inners               "All inner pages included" text + vertical marquee of inner page thumbnails
section.features#features    tech/feature icon grid (Bootstrap 5, SCSS, GSAP, Lenis, Swiper, responsive, W3C, Google Fonts, documented, free updates)
section.elements             count of UI elements + marquee of element names
section.responsive           device mock + 4 device sizes (1920×1080 desktop, 1366×768 laptop, 1024×768 tablet, 390×844 mobile)
section.highlight            optional bento of 3–5 highlights (color scheme, page speed, animation)
section.faq                  accordion: support, updates, licence, customisation
section.cta                  headline + Purchase button (may double as the footer)
```

Demo card:
```html
<div class="demos__item fade-anim">
  <a href="https://<name>-html.example.app/index-2.html" class="item-thumb img-frame" target="_blank" rel="noopener noreferrer">
    <img src="./assets/images/demos/demo-2.jpg" alt="Home Two – Cafe and bakery" width="1200" height="900" loading="lazy" />
  </a>
  <div class="item-content">
    <h3 class="item-title"><a href="…" target="_blank" rel="noopener noreferrer">Cafe and bakery</a></h3>
    <span class="item-tag">Home 02</span>
  </div>
</div>
```
Vertical inner-pages marquee: `.slide-track[data-direction="up"][data-speed="15"][data-gap="0"]`
holding `a > img` thumbnails linking to each inner page.

Unslop rules apply here too: no "Introducing ✨" pills, no gradient headline words, no glow
blobs, counters with real numbers, demo thumbnails are the visual moment. The old landings'
giant gradient watermark numerals become solid `--surface-color2` text at most.

## 2. Documentation folder

**Start from this skill's `assets/documentation/` template** (vanilla JS, no ElegantIcons/jQuery
boilerplate). The notes below describe what the house documentation always covers.

`documentation/index.html` + its own `documentation/assets/` (Bootstrap CSS, its own
style.css, small JS for the sidebar). One page, sticky header, left nav, articles.

Navigation (HTML template):
```
#getting_started   Introduction · Requirements · What's included
#installation      Open the files · Folder structure · Compile SCSS (npm i, npm run watch / build)
#template          HTML structure · CSS/SCSS structure · JavaScript (main.js, hooks table)
#customize         Change images · Change logo · Change colors (_variables.scss tokens) · Change fonts (_fonts.scss + --ff-*)
                   · Animations (fade-anim, title-animation, counter-item data attributes) · Turn off preloader / smooth scroll
#source            Sources and credits: Google Fonts, Bootstrap, GSAP, Lenis, Swiper, Font Awesome, jQuery, meanmenu, image credits
#support           Support channel + response time (one consistent statement)
#changelog         v1.0.0 – Initial release
```
Skeleton:
```html
<header class="doc-header sticky-top">logo · search · "Request support" button</header>
<div class="container"><div class="row">
  <div class="col-xl-3"><aside class="doc-sidebar sticky-top"><nav><ul class="doc-nav">…</ul></nav></aside></div>
  <div class="col-xl-9"><main>
    <article id="getting_started" class="doc-section">
      <ol class="doc-meta"><li><strong>Item name:</strong> …</li><li><strong>Created:</strong> …</li><li><strong>Version:</strong> 1.0.0</li><li><strong>Author:</strong> …</li></ol>
      <section id="introduction"><h2>Introduction</h2>…</section>
    </article>
    …
  </main></div>
</div></div>
```
Code samples in `<pre class="code-block"><code>…</code></pre>`; notes in an alert block.
Avoid the old boilerplate bugs: wrong template name in `<title>`, duplicate article ids,
two different support-hour claims, paths that don't exist in this template.

## 3. Item description (`html-stracture.html`)

The ThemeForest "Item Description" fragment — only `p, h2, h3, ul, li, strong, b, img, a,
hr, br` (Envato's allowed tags), no `<html>/<head>`. Version-2 structure (2026):
```html
<p><a href="…/documentation/index.html" rel="nofollow"><img src="…/demo_images/documentation.png" alt="Documentation" /></a> … support, follow banners</p>
<h2 id="item-description__intro"><strong>Name – Niche HTML Template</strong></h2><hr />
<p>One paragraph: what it is, for whom, how many home concepts.</p>
<h2><strong>N unique demo concepts</strong></h2><ul><li><strong>Demo 1 – Cloud kitchen:</strong> …</li></ul>
<h2 id="item-description__key-features"><strong>Key features</strong></h2>
  <h3>Animation and interactions</h3><ul>…</ul> <h3>Framework and architecture</h3><ul>…</ul> …
<h2 id="item-description__full-page-list"><strong>Full page list (NN pages)</strong></h2>
<h2 id="item-description__tech-stack"><strong>Tech stack</strong></h2>
<h2 id="item-description__ideal-for"><strong>Ideal for</strong></h2>
<h2 id="item-description__files-included"><strong>Files included</strong></h2>
<h2 id="item-description__support"><strong>Support</strong></h2>
<h2 id="item-description__note"><strong>Note</strong></h2><p>Images are for preview only and not included.</p>
<h2 id="item-description__changelog"><strong>Changelog</strong></h2><h3>v1.0.0 – Initial release</h3>
```
Copy is concrete (no "elevate", "seamless", "cutting-edge"), no emoji, versions in the
tech stack match what was actually installed (`npm ls --depth=0`).

## 4. HTML vs Next.js variants

The landing markup/SCSS/JS is identical for both; only content changes: links point to the
Next demo routes (no `.html`), title/h1 say "Next.js Template", feature chips list
Next.js / React / TypeScript instead of jQuery / W3C, and the documentation uses the Next
variant (src/app structure, `npm install`, `npm run dev`, routing, content files, SEO,
environment variables).
