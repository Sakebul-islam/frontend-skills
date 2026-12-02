# Buttons

The house button library: every distinct button mechanism found across the developer's
templates (dinevo, zyntrix, boostly, feux, nicholls, orvio, saaslyn), rebuilt on tokens.
Styles: `components/_button.scss` (core `.common-btn`) + `components/_buttons-extra.scss`
(library) in the starter. JS for two of them: `initButtonEffects()` ([19]) in main.js.

## Contents
1. Choosing buttons for a template
2. Core: `.common-btn` (+ `.v2` `.v3` `.v4`, `.btn-sm`, dual-icon swap)
3. Library: roll · pill · swap · trio · rise · wipe · circle · magnetic · underline draw · arrow tilt
4. Rules every button follows
5. What was removed from the sources and why

---

## 1. Choosing

Per template (or per home variant): **one primary style, one secondary, one text link.**
Choose by character (design-direction.md):
- calm / exact → `.common-btn` + `.v2`, `.text-link.draw`
- warm / crafted → `.btn-rise` or `.btn-pill`, `.text-link.draw`
- bold / agency → `.btn-trio` or `.btn-swap`, `.btn-circle` + magnetic for one hero/CTA moment
- playful → `.btn-roll`, `.btn-pill`
Delete the unused blocks from `_buttons-extra.scss` (and `[19]` if no circle/magnetic
button) before release.

## 2. Core `.common-btn`

```html
<a href="contact.html" class="common-btn">                <!-- primary: accent fill -->
  <span class="btn-text">Book a table</span>
  <span class="btn-icon" aria-hidden="true">              <!-- dual-icon swap: two identical icons -->
    <svg class="icon" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
    <svg class="icon" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  </span>
</a>
<a href="menu.html" class="common-btn v2"><span class="btn-text">View menu</span></a>     <!-- secondary: surface + hairline -->
<a href="#" class="common-btn v3"><span class="btn-text">…</span></a>                     <!-- ink fill -->
<a href="#" class="common-btn v4"><span class="btn-text">…</span></a>                     <!-- white, on dark -->
<a href="#" class="common-btn btn-sm"><span class="btn-text">…</span></a>                 <!-- 36px, header -->
<button type="submit" class="common-btn"><span class="btn-text">Send</span></button>
```
Icons inside `.btn-icon` can be inline SVG or the chosen icon set (`<i class="fa-solid fa-arrow-right">`,
`<i class="ri-arrow-right-line">`, `<i data-lucide="arrow-right">`) — always two identical ones.

## 3. Library

### Text roll — `.btn-roll` (dinevo)
```html
<a class="btn-roll" href="cart.html"><span class="btn-label" data-text="View cart">View cart</span></a>
<a class="btn-roll v2" href="#"><span class="btn-label" data-text="Details">Details</span></a>
```
`data-text` must equal the label. Reversible (transition, not keyframes).

### Pill + icon circle — `.btn-pill` (boostly .button-v1, orvio .orvio-btn)
```html
<a class="btn-pill" href="about.html">
  <span class="btn-label">About us</span>
  <span class="btn-icon-circle" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
</a>
```
Hover inverts colours; press scales 0.97. Combine with `.arrow-tilt` for a diagonal arrow.

### Swap — `.btn-swap` (dinevo .submit-btn)
```html
<a class="btn-swap" href="contact.html">
  <span class="swap-icon swap-icon-left" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
  <span class="swap-label">Contact us</span>
  <span class="swap-icon swap-icon-right" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
</a>
```
Size via `--swap-size` (48px). Works on `<button>` too.

### Trio — `.btn-trio` (feux .t-btn-group, nicholls .common-btn__group)
```html
<div class="btn-trio">
  <a class="trio-circle" href="contact.html" tabindex="-1" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
  <a class="trio-pill" href="contact.html">Let's talk</a>
  <a class="trio-circle" href="contact.html" tabindex="-1" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
</div>
```
Only the pill is focusable/announced (the circles are decorative duplicates of the link).
Size via `--trio-size` (48px).

### Rise — `.btn-rise` (dinevo .common-button-two…five)
```html
<a class="btn-rise" href="menu.html"><span class="btn-text">See the menu</span></a>
```
A dome-shaped fill rises from the bottom and ends flat. Change radius with `--btn-radius`
(0 for square, 100px for pill).

### Wipe — `.btn-wipe` (zyntrix .common-btn-seven, nicholls .button-v2)
```html
<a class="btn-wipe" href="#">Start a project</a>            <!-- wipes in from the left, out to the right -->
<a class="btn-wipe from-center" href="#">Start a project</a>
<a class="btn-wipe split" href="#">Start a project</a>      <!-- two halves meet -->
```

### Circle CTA — `.btn-circle` (nicholls __circle-move, boostly .button-v3) — needs [19]
```html
<div data-magnetic="0.25">
  <a class="btn-circle magnetic-item" href="contact.html">
    Let's talk
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
    <span class="btn-dot" aria-hidden="true"></span>
  </a>
</div>
```
The fill grows from the pointer's entry point and leaves through its exit point. Size
`--circle-size` (176px, 136px on mobile). Use once per page — it is a moment, not a default.

### Magnetic — `[data-magnetic]` (feux .btn-move, boostly .tw-hover-btn) — needs [19]
Wrap any button: `<div data-magnetic="0.25"><a class="common-btn magnetic-item" …>`. The value
is the share of the wrapper's size the item may travel (0.15–0.4; the old 180px travel was
too much). Fine pointers only; off under reduced motion; no scale-up.

### Underline draw — `.text-link.draw` (feux .t-btn-normal)
```html
<a class="text-link draw" href="about.html">Read our story</a>
```

### Arrow tilt — `.arrow-tilt` modifier (feux .t-btn-link)
Add to any button whose arrow should rest at −45° and straighten on hover:
`<a class="btn-pill arrow-tilt" …>`.

## 4. Rules every button follows

- Real elements: `<a href>` for navigation, `<button type="…">` for actions. Never `<div>`.
- Label: short verb phrase, sentence case, no trailing period, no emoji.
- Icons are `aria-hidden="true"`; icon-only buttons have `aria-label`.
- Transitions live on the base state (effects reverse on leave), animate transform /
  opacity / colors only (width in `.btn-swap` and margin in `.btn-trio` are deliberate
  exceptions on small elements).
- Pseudo-element fills need `isolation: isolate` + `overflow: hidden` on the button.
- `:focus-visible` ring on every variant; `:active` press (scale 0.97) where it fits.
- Min height 44–48px for primary actions (touch target), 36px for header/small.
- Colors only from tokens (`--accent-color`, `--on-accent-color`, `--text-color`,
  `--surface-color`, `--line-color-strong`) — one accent, contrast ≥ 4.5:1.

## 5. Removed from the sources (AI-look or fragile)

| Source | Why removed | Replacement |
| --- | --- | --- |
| zyntrix `.common-btn`/`-five`/`-six`, saaslyn `-4/-5/-6` gradient crossfades | purple→blue / 3-stop gradients | `.common-btn` flat fill + surface step |
| nicholls `.common-btn` hover `scaleLoop` infinite pulse | looping motion on hover | press scale 0.97 |
| saaslyn `.saaslyn-1-btn` skewX(-10deg) + gradient flip | gimmicky morph | `.btn-wipe` |
| saaslyn `.saaslyn-3-btn` blurred light blob | glow effect | `.btn-wipe.from-center` |
| orvio `.orvio-btn5` infinite sway on the icon | looping motion | `.arrow-tilt` / dual-icon swap |
| feux `.btn-hover-mask` sprite from raw.githubusercontent.com | external dependency | — |
| jQuery `mouseout` + `pageX/offset()` handlers paired by array index | bubbling bugs, fragile pairing | pointer events + `getBoundingClientRect`, scoped per button |
| zyntrix/boostly transitions only inside `:hover` | snapped back on leave | transitions on the base state |
