# Markup patterns

Copy-ready HTML for every shared part and the common section types, in house markup
(Bootstrap 5 grid outside, BEM block inside, animation hooks as classes/data attributes).
Icon examples use Font Awesome Free classes; with Remix Icon use `ri-*-line`, with Lucide
`<i data-lucide="…">` (options.md). Starter chrome icons are inline SVG. Starter versions of
header, hamburger, preloader, back-to-top, footer and video dialog are already in `frontend-html-starter/assets/starter/index.html`.

## Contents
1. Section skeleton
2. Section header
3. Buttons and links
4. Header with dropdown (and mega menu)
5. Mobile menu (hamburger area)
6. Breadcrumb (inner pages)
7. Footer
8. Common section types: hero, logo strip, features, about split, stats, services list,
   process, testimonials slider, pricing, FAQ, blog cards, CTA, contact form
9. Accessibility checklist

---

## 1. Section skeleton

```html
<!-- ================= services area start here ================= -->
<section class="services section section-padding" id="services">
  <div class="container">
    <div class="row">
      <div class="col-12">
        <div class="section__header">
          <span class="sub-title fade-anim">What we do</span>
          <h2 class="title title-animation">Brand, product and launch, under one roof</h2>
        </div>
      </div>
    </div>
    <div class="row row-padding-top">
      <div class="col-12">
        <div class="services__wrapper">
          <!-- items -->
        </div>
      </div>
    </div>
  </div>
</section>
<!-- ================= services area end here ================= -->
```

## 2. Section header

```html
<div class="section__header">                       <!-- add .text-center for 1–2 line titles, .v2 on dark -->
  <span class="sub-title fade-anim">Seasonal menu</span>
  <h2 class="title title-animation">Plates that follow the <em>market</em></h2>
  <p class="desc fade-anim" data-delay="0.15">Two sentences at most, specific to the niche.</p>
</div>
```
`<em>` renders in the display partner + accent ink (no italic, no gradient). Sentence case.

## 3. Buttons and links

```html
<a href="contact.html" class="common-btn">                 <!-- primary: accent -->
  <span class="btn-text">Book a table</span>
  <span class="btn-icon" aria-hidden="true">
    <i class="fa-solid fa-arrow-right"></i><i class="fa-solid fa-arrow-right"></i>
  </span>
</a>
<a href="menu.html" class="common-btn v2"><span class="btn-text">View menu</span></a>   <!-- secondary -->
<a href="#" class="common-btn v3">…</a>     <!-- ink fill -->
<a href="#" class="common-btn v4">…</a>     <!-- white, on dark sections -->
<a href="about.html" class="text-link">Our story <i class="fa-solid fa-arrow-right"></i></a>
<button type="submit" class="common-btn">…</button>   <!-- forms use <button>, never <a> -->
```
One primary + at most one secondary per group. Labels are short verbs, no trailing period.

## 4. Header

Starter: `index.html`. Structure:
```
header.header-common.header-common__style-one   (+ .header-light over dark heroes)
  .container > .header-common__wrapper
    a.logo > img
    nav.mainmenu.d-none.d-lg-block[aria-label="Main"] > ul
      li.has-dropdown(.active) > a (text + <i class="fa-solid fa-angle-down">) + ul.submenu > li > a
      li > a
    .header-common__right
      a.login-link            (quiet text link)
      a.common-btn.btn-sm     (one button)
      button.header__right-hamburger.d-lg-none[aria-label="Open menu"][aria-expanded="false"]
```
Mark the current page's `<li>` with `.active`. Nested flyouts: `li.has-dropdown` inside a
`.submenu`.

Mega menu for many home variants (thumbnail grid):
```html
<li class="has-dropdown has-mega-menu">
  <a href="#">Home <i class="fa-solid fa-angle-down"></i></a>
  <div class="submenu mega-menu">
    <div class="mega-menu__grid">
      <a href="index.html" class="mega-menu__item">
        <span class="item-thumb img-frame"><img src="assets/images/mega-menu/home-1.jpg" alt="Home One preview" width="480" height="300" loading="lazy" /></span>
        <span class="item-title">Neighbourhood bistro</span>
      </a>
      <!-- … one per home variant -->
    </div>
  </div>
</li>
```
Style `.mega-menu` as a full-width panel (`left: 50%; transform: translateX(-50%)` on a
`position: static` parent li) with a 3–4 column grid. meanmenu turns the same `ul` into the
mobile accordion, so keep a plain `ul.submenu` fallback list with `d-lg-none` when the mega
panel is not a `ul`.

## 5. Mobile menu

Starter: `.hamburger-area[data-lenis-prevent]` with `.hamburger_bg`,
`.hamburger_wrapper[role="dialog"][aria-modal="true"]` → `.hamburger_top` (logo + close
button) → `.hamburger_search` → `.hamburger_menu > .mobile_menu` (meanmenu clones
`.mainmenu` here) → `.hamburger-infos` → `.hamburger-socials`. JS: `initMobileMenu()` ([02]).
`data-lenis-prevent` lets the drawer scroll while Lenis runs.

## 6. Breadcrumb

```html
<!-- ================= breadcrumb area start here ================= -->
<section class="breadcrumb__area" data-background="./assets/images/breadcrumb/breadcrumb-bg.jpg">
  <div class="container">
    <div class="row">
      <div class="col-12">
        <div class="breadcrumb__content">
          <h1 class="title title-animation" data-on-scroll="0">About us</h1>
          <nav aria-label="breadcrumb" class="fade-anim" data-on-scroll="0" data-delay="0.2">
            <ol class="breadcrumb">
              <li class="breadcrumb-item"><a href="index.html">Home</a></li>
              <li class="breadcrumb-item active" aria-current="page">About us</li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </div>
</section>
<!-- ================= breadcrumb area end here ================= -->
```
The page `<h1>` lives here on inner pages. No 1.5s delays needed: reveals start after the
preloader leaves.

## 7. Footer

Starter: `footer.footer-one.section.section-padding-top` → `.footer-one__main-wrapper`
(`.main-info` logo + blurb, `.links-area` with 3 `.links-group` columns: `h6.link-title` +
`ul.link-list`) → `.footer-one__bottom` (copyright with `<span class="current-year">`,
socials with `aria-label`). A footer variant for another home is `footer-two` with its own
partial.

## 8. Common section types

### Hero (asymmetric split — starter)
`section.hero.section > .container > .hero__wrapper > .hero__content + .hero__visual`.
Text side: sub-title, `h1.title.title-animation[data-on-scroll="0"]`, `p.desc`, `.actions`
(1 primary + 1 secondary). Visual side: one moment — `.img-frame` photo, or a product
preview built in HTML with plausible data. Other compositions: full-bleed scene image with
text on its calm side (`data-background` on the section, overlay for contrast); text over a
large preview rising from the bottom edge.

### Logo strip (marquee)
```html
<section class="brand section section-padding-bottom">
  <div class="container">
    <p class="brand__label">Kitchens and suppliers we work with</p>
    <div class="slide-track" data-speed="40" data-gap="64">
      <img src="assets/images/brand/brand-logo-1.svg" alt="Harbor Mill" width="120" height="32" />
      <!-- … -->
    </div>
  </div>
</section>
```
Logos monochrome (`filter: grayscale(1); opacity: .7`, full on hover). Marquee stops under
reduced motion.

### Features / services grid (vary widths)
```html
<div class="services__wrapper">
  <article class="services__item services__item--wide fade-anim">
    <span class="item-icon" aria-hidden="true"><i class="fa-solid fa-calendar-days"></i></span>
    <h3 class="item-title">Table booking</h3>
    <p class="item-text">Guests pick a time in two taps; you see covers per service.</p>
    <a href="service-details.html" class="text-link">How it works <i class="fa-solid fa-arrow-right"></i></a>
  </article>
  <article class="services__item fade-anim" data-delay="0.08">…</article>
  <article class="services__item fade-anim" data-delay="0.16">…</article>
</div>
```
Grid like `grid-template-columns: 2fr 1fr 1fr` or a wide card spanning two rows — not three
identical cards on every row. Stagger `data-delay` 0.08 per item, max ~6.

### About split
`.about__wrapper` grid 5fr/7fr: `.img-frame.img-reveal` image + text column with
section header, two short paragraphs and a `.text-link`.

### Stats (counters)
```html
<div class="stats__wrapper">
  <div class="stats__item fade-anim">
    <span class="item-value"><span class="counter-item">18</span>yrs</span>
    <span class="item-label">Cooking over the same wood oven</span>
  </div>
</div>
```
`.counter-item` text must **start with the number**; units in a sibling span. Use real,
specific numbers with labels that say what they count.

### Process / steps (stacking or pinned)
```html
<div class="stack-cards">
  <article class="stack-item process__item"> <span class="item-step">01</span> <h3 class="item-title">…</h3> <p>…</p> </article>
  …
</div>
```
`initStackingCards()` pins and scales previous cards (≥992px only). Give `.stack-item`
`position: sticky; top: 15vh;` in SCSS.

### Testimonials slider
```html
<section class="testimonial section section-padding">
  <div class="container">
    <div class="testimonial__header"> <div class="section__header">…</div>
      <div class="testimonial__nav">
        <button class="navigation-prev" type="button" aria-label="Previous testimonial"><i class="fa-solid fa-arrow-left"></i></button>
        <button class="navigation-next" type="button" aria-label="Next testimonial"><i class="fa-solid fa-arrow-right"></i></button>
      </div>
    </div>
    <div class="swiper testimonial__slider row-margin-top">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <figure class="testimonial__item">
            <blockquote class="item-quote">“They rebuilt our booking page in a week and Friday covers went from 60 to 84.”</blockquote>
            <figcaption class="item-author">
              <img src="assets/images/testimonial/avatar-1.jpg" alt="" width="48" height="48" loading="lazy" />
              <span><strong>Maya Ortiz</strong> Owner, Ortiz Cantina</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
    <div class="pagination"></div>
  </div>
</section>
```
`initSliders()` finds nav/pagination inside the same `<section>`, so several sliders per
page don't collide.

### Pricing (monthly/yearly toggle)
```html
<div class="pricing__toggle" role="group" aria-label="Billing period">
  <button type="button" class="is-active" data-period="month" aria-pressed="true">Monthly</button>
  <button type="button" data-period="year" aria-pressed="false">Yearly <span class="save">2 months free</span></button>
</div>
<article class="pricing__item">
  <h3 class="item-title">Studio</h3>
  <p class="price"><span data-price-month>$29</span><span data-price-year hidden>$290</span><span class="per">/ month</span></p>
  <ul class="item-features"><li><i class="fa-solid fa-check" aria-hidden="true"></i> 3 team seats</li></ul>
  <a href="contact.html" class="common-btn v2">Start with Studio</a>
</article>
```
Add a small `initPricingToggle()` to main.js (example in js-animation.md §5) that swaps `hidden` on `[data-price-month]` /
`[data-price-year]` and `aria-pressed`. One highlighted plan (accent border or ink button),
not a glowing card.

### FAQ (Bootstrap accordion, zero JS — without Bootstrap use the `<details>` version in options.md)
```html
<div class="accordion faq__accordion" id="faqAccordion">
  <div class="accordion-item fade-anim">
    <h3 class="accordion-header">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
              data-bs-target="#faq-1" aria-expanded="false" aria-controls="faq-1">Can I change a booking?</button>
    </h3>
    <div id="faq-1" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
      <div class="accordion-body">Yes, up to two hours before …</div>
    </div>
  </div>
</div>
```
Restyle `.accordion-button` (remove Bootstrap's blue focus/active, plus/minus icon via
pseudo-element) in `sections/_faq.scss`.

### Blog cards
```html
<article class="blog__item fade-anim">
  <a href="blog-details.html" class="item-thumb img-frame"><img src="assets/images/blog/blog-thumb-1.jpg" alt="Wood-fired flatbread on a slate board" width="800" height="560" loading="lazy" /></a>
  <div class="item-meta"><time datetime="2026-03-14">Mar 14, 2026</time><span>Kitchen notes</span></div>
  <h3 class="item-title"><a href="blog-details.html">Why we proof our dough for 48 hours</a></h3>
</article>
```

### CTA
Solid surface step or a photo with an overlay; headline that names the action, one button.
No glow blob behind it.

### Contact / booking form
Use the field markup, custom dropdown and custom date picker in **forms.md** (never a bare
`<select>` or `type="date"`). Minimal contact example:
```html
<form class="contact__form" action="#" method="post" novalidate>
  <div class="row g-3">
    <div class="col-md-6">
      <label class="form-label" for="name">Name</label>
      <input class="form-control" id="name" name="name" type="text" autocomplete="name" required />
    </div>
    <div class="col-md-6">
      <label class="form-label" for="email">Email</label>
      <input class="form-control" id="email" name="email" type="email" autocomplete="email" required />
    </div>
    <div class="col-12">
      <label class="form-label" for="message">Message</label>
      <textarea class="form-control" id="message" name="message" rows="5" required></textarea>
    </div>
    <div class="col-12"><button type="submit" class="common-btn"><span class="btn-text">Send message</span></button></div>
  </div>
</form>
```
Every input has a visible `<label>`. Placeholders are examples, not labels. If the user
wants client-side validation, add a small `initContactForm()` that sets `.is-invalid` +
`aria-invalid` and shows one message area (`role="status"`).

## 9. Accessibility checklist (the sources were weak here — do better)

- Skip link first in `<body>`, `<main id="main">`.
- One `<h1>` per page; headings in order.
- Icon-only buttons/links have `aria-label`; decorative icons `aria-hidden="true"`.
- Hamburger: `aria-label`, `aria-expanded`; drawer `role="dialog"`, closes on Esc.
- Breadcrumb `nav[aria-label="breadcrumb"]`, last item `aria-current="page"`.
- Real `alt` text; form labels; visible `:focus-visible` (starter provides it).
- Text contrast ≥ 4.5:1 (check muted text and text on accent).
- Sliders: prev/next are `<button>`s with labels; autoplay pauses on hover and stops under
  reduced motion.
