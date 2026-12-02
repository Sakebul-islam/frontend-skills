# Design direction — no AI look

This file decides how a new template LOOKS. The code architecture (folders, SCSS, JS,
naming) comes from the other references and never changes. The visual choices come
from here, because the old visual defaults in the source projects are exactly what
reads as "made by AI" today.

Adapted from **unslop** by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)),
CC BY 4.0. Keep this credit in copies and adaptations.

## Contents
1. The idea in one paragraph
2. Direction — five lines, written before any code
3. Old house defaults → what replaces them
4. Tokens (spacing, neutrals, accent, type, radius, depth)
5. Copy rules
6. Layout rules for template pages
7. Visuals and image slots
8. Motion policy (animation is required, slop motion is not)
9. Signs of slop — audit list
10. Template check

---

## 1. The idea

AI-looking pages spread colour and effects over the chrome: gradient buttons, glowing
borders, blurred purple blobs, gradient headline words, emoji labels, pulsing dots.
A designed page keeps the chrome quiet (tinted neutrals, one accent) and puts the
richness into one or two **moments** of real content: a product preview built in
code, a food photo, a chart whose colours mean something, an object from the niche's
world. Each home variant gets its own direction, so ten demos never look like one
template recoloured ten times.

## 2. Direction — write it first

Before the first line of HTML/SCSS for a new project **or a new home variant**, write
these five lines (in the reply and as a comment at the top of `_variables.scss`):

- **Product** — what the business does and for whom, one plain sentence
  (e.g. "A neighbourhood bistro that takes table bookings online").
- **Character** — two or three concrete words, like `warm, unhurried, generous` or
  `exact, technical, quiet`. Banned: clean, modern, sleek, minimal, premium,
  cutting-edge, innovative — they describe every template.
- **World** — the place or material the niche belongs to. Restaurant → linen, wood,
  enamel, candle light. Accounting SaaS → paper ledgers, ink, receipts. Education →
  notebooks, chalk, library light. The world tints the neutrals and picks the accent.
- **Moments** — one or two places per page that get rich colour and detail, chosen
  from what the niche actually shows: the menu photo, a booking card, a dashboard
  preview with plausible data, a course card with a real cover.
- **Signature** — one small detail only this demo has, used consistently: a
  hand-drawn underline, a ticket-stub edge on cards, a mono time-stamp, a route line.
  One detail, not five.

Derive it from the niche and the brief, never from what is trending. If the user
gives a brand colour, logo or font that is not slop, it wins and the direction is
built around it.

## 3. Old house defaults → replacements

The source projects share these visual defaults. Keep the **mechanism** (the class,
the mixin, the JS hook) when useful, change the **look**:

| Old default (seen across the source repos) | Replace with |
| --- | --- |
| `--gradient-1: #864ffe; --gradient-2: #60cdff` purple→blue brand gradient | One accent from the world (§4): `--accent-color` (+`-rgb`), `--accent-ink-color` for accent text on light surfaces, `--on-accent-color` for text on the accent |
| Gradient text on the `<span>` inside `.title` (`background-clip:text`) | Solid colour. Emphasis via the accent colour, a different family (display serif word) or the signature underline |
| Glow blob `&::before { filter: blur(250px); background: linear-gradient(rgba(162,89,255,.2), rgba(54,197,240,.2)) }` behind hero/CTA | Delete. Depth from a surface step (`--surface-2`) or a real image |
| Tri-colour "glow card" gradient backgrounds | Plain raised surface + 1px hairline (`var(--line-color)`) |
| Gradient-filled buttons, `::before` gradient sweep on hover | Solid fill (accent or ink), hover = colour/surface step 150ms; keep the dual-icon arrow swap (it is a real, small micro-interaction) |
| `pulseRipple` glows, breathing shadows on buttons | Remove |
| `randomFloat`, floating shapes, spinning decorative rings, orbiting icon "constellations" | Remove, or turn into a static composed visual |
| Uppercase, wide-tracked `.sub-title` labels and pill badges with `✨`/emoji | Sentence-case sub-title, normal tracking, muted colour, optional small line icon or the signature mark |
| `<mark>`/pill "New ✨", "AI-powered", "🚀 Introducing" above the hero headline | Remove, or a quiet text link if it is real news |
| Material Symbols `auto_awesome` sparkles for anything AI | A plain line icon that explains the thing, or nothing |
| Glassmorphism cards (white inner highlight + coloured shadow) | Raised surface + hairline |
| Avatar stacks + "Trusted by 10,000+" + 5 stars under the hero CTA | Move social proof to its own section with specific, sourced copy, or remove |
| Headings at weight 700-900 | 400-500 (600 at most for small UI), hierarchy by size |
| Dark navy page + neon accents for every niche | A ramp tinted toward the world; dark only when the world is dark (night, cinema, studio) |

## 4. Tokens

Starting values — the direction may move them, but keep the system.

**Spacing.** 4px grid: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128. Inside
controls 4-12, related items 8-16, groups 24-32, landing sections 96-128 desktop /
64-80 mobile (this is what `.section-padding` should encode). Equal things get equal
sizes; space inside a group is smaller than space between groups. No one-off values
like `margin-top: 13px`.

**Neutral ramp** (pick by world; tint your own the same way, saturation very low):

| Role (house variable, each with an `-rgb` twin) | Warm light | Ink light | Graphite dark | Warm dark | Ink dark |
| --- | --- | --- | --- | --- | --- |
| `--background-color` page | #f7f4ee | #f5f7fa | #141415 | #161513 | #0b0d14 |
| `--surface-color` card | #fdfbf7 | #ffffff | #19191b | #1c1a18 | #11141c |
| `--surface-color2` raised | #efe9df | #eceff4 | #232325 | #262421 | #1a1e28 |
| `--text-color` primary | #1f1b16 | #111827 | #ededed | #efe9de | #eef0f5 |
| `--text-color2` secondary | #5e554a | #4b5565 | #a1a1a6 | #aaa398 | #a3a9b8 |
| `--text-color3` muted | #7b7266 | #6b7487 | #85858b | #8a847a | #7a8296 |
| `--line-color` hairline | `rgba(var(--text-color-rgb), .08)` | same | same | same | same |

Landing/marketing pages may tint surfaces further toward the world than app UIs.
Three text roles only — not ten near-identical greys.

**Accent.** One. Warm worlds: amber, coral, ember, terracotta, tomato. Cool worlds:
cobalt, teal, clear sky blue. Natural: moss, sage, olive. Avoid the violet/blue
family unless the brand truly is purple. Text on the accent reaches 4.5:1 — darken
it (`--accent-ink-color`) or put dark text on it (`--on-accent-color`). The accent covers a few percent of the
page: primary buttons, one key figure, the active state, the signature.

**Semantic.** positive #16a34a (light) / #4cc38a (dark); negative #dc2626 / #e5484d.

**Type.** One interface family + at most one partner. Pick by character:
- precise/technical: Geist, Inter, IBM Plex Sans (+ Geist Mono / JetBrains Mono for figures)
- warm/human: Instrument Sans, DM Sans, Figtree (+ Instrument Serif / Newsreader for hero headline only)
- editorial/crafted: Inter or Instrument Sans (+ Fraunces / Newsreader / Instrument Serif for headlines)
- playful/bold: Space Grotesk, Bricolage Grotesque (+ a mono for small labels)
Scale: meta 12-13, body 15-17, lead 18-20, h4 20-24, h3 28-32, h2 40-56, hero 56-80
desktop / 36-44 mobile. Line height 1.5-1.65 body, 1.05-1.15 display. Weights 400 and
500 (600 rare). Letter spacing 0 under 16px; display ≥40px may go -0.02em, ≥56px
-0.03em. Sentence case everywhere. No italic for emphasis. `font-variant-numeric:
tabular-nums` on prices, stats, counters.

**Radius.** Tags/keycaps 4-6, buttons/inputs 8-12, cards 12-20, large panels 20-28.
Nested: inner = outer − padding (min 4). Not everything is a pill — pick one button
shape per variant and keep it.

**Depth.** Light: `0 1px 2px rgba(0,0,0,.05)` small, `0 12px 32px rgba(0,0,0,.06)`
floating. Dark: surface steps + hairline, optional `inset 0 1px 0 rgba(255,255,255,.08)`
top highlight. Never coloured shadows or glows.

**Icons.** One set per project (Font Awesome *or* Remix *or* lucide/Phosphor SVG — the
project picks one), one size per context, stroke 1.5 for line sets, colour = text
role. No emoji anywhere in UI.

## 5. Copy rules

Template copy is placeholder copy, but it must read like a real business:
- Headlines say what the business does for whom, in the niche's own nouns
  ("Seasonal plates, booked in two taps" not "Elevate your dining experience").
- No hype words: supercharge, seamless, unlock, elevate, revolutionize, game-changing,
  next-level, magic, cutting-edge, "AI-powered" on everything.
- No exclamation marks. No trailing periods on headings, buttons, labels.
- Short labels: `Search`, `Book a table`, `View menu`.
- Plausible data: real-looking names, prices with one format (`$18.50`, `$24.00`),
  dates, ratings with a source. Never `[X]`, `123,456`, `Lorem ipsum` in headings
  (lorem is acceptable only in long body paragraphs of blog details, and even there
  prefer real-sounding text).
- Stats say what they compare to ("+18% bookings vs last season").
- Unverifiable claims ("10,000+ happy clients") only as clearly editable demo
  content, quiet and specific.

## 6. Layout rules for template pages

- Keep the section rhythm of the niche (hero → proof → features/services → showcase →
  process → testimonials → pricing → FAQ → blog → CTA → footer), but each home variant
  composes differently.
- Hero: prefer an asymmetric split (text one side, the visual ≥ half width) or a
  full-bleed scene image with the headline on its calm part, or text over a large
  product preview rising from the bottom. Stacked-and-centered only for short heroes
  with no visual.
- One primary + at most one secondary action in the hero. Nothing stacked under them.
- Long headlines align left; centered only for 1-2 short lines.
- Navigation quiet: logo, links, one button. "Log in" as a text link.
- First screen composed as a whole — hero fills the viewport without a dead band.
- Vary card widths: not every row is 3 identical cards. Mix a wide feature card with
  narrow ones, a list next to a visual, etc.
- Mobile: stack in reading order, visual after the actions, no text below 12px.

## 7. Visuals and image slots

- Templates ship with placeholder images. Every slot gets fixed dimensions
  (width/height attributes or aspect-ratio), a real `alt`, and a file name in
  `assets/images/<section>/` (`src/assets/images/<demo>/<section>/` in Next, rendered with next/image).
- Hero visual = something true about the niche: a product preview built in HTML/CSS
  with plausible data, a real-looking photo slot, or one object from the world.
  Never glossy blobs, orbs, nebulas, chrome liquid, floating cubes, neon circuits,
  holograms, glowing brains, robots, rockets.
- If an image-generation tool is connected, follow the prompt recipe: subject (one
  concrete sentence) → setting → light + the exact page background colour → one style
  → composition (where the calm space for text is) → exclusions (no text, logos, UI,
  watermark) → aspect ratio at 2× display size. Ask before generating (it may cost
  money). Otherwise leave a neutral `--surface-2` slot of the right size and list the
  prompt in the report.
- Blend image edges into the page colour (mask or overlay); no hard rectangle of a
  different black on a dark page.
- One visual per section at most; not every section needs one.

## 8. Motion policy

Every template in this house is **animated** — that is a requirement, not decoration.
The rule is: motion must explain or reveal something, run once, and stay calm.

**Use (the house animation set):**
- Preloader that exits fast (≤ 1s after `load`), then a hero entrance timeline:
  headline lines rise from a mask (SplitText lines/words), sub-copy and actions fade
  up with a 40-80ms stagger, the hero visual scales 0.96→1 / fades in.
- Scroll reveals via the `.fade-anim` hook: opacity 0→1 + 24-48px offset, 0.8-1s,
  one ease, play once.
- Heading reveals on scroll (SplitText lines, masked) for section titles.
- Image reveal: `clip-path: inset()` wipe or scale 1.1→1 inside an `overflow:hidden`
  frame, once.
- Counters tween once when visible, tabular figures.
- Pinned or scrubbed storytelling only where content has steps (process, timeline,
  stacking cards, horizontal showcase).
- Logo/brand marquee: linear, slow, pauses on hover, static under reduced motion.
- Hover: colour/surface step 150-200ms, the dual-icon arrow swap, image scale ≤1.05
  inside its frame, underline draw. Press: scale 0.97.
- Smooth scroll with Lenis synced to ScrollTrigger.

**Do not use:** infinite floating/bobbing decoration, pulsing glows, `animate-ping`
style rings on things that are not live, spinning decorative rings, shimmer on
headings, cursor-follower blobs, parallax on decoration, everything flying in from
different sides, bouncy/back/elastic easings on UI, `transition: all`, animating
`width/height/top/left/margin` (use transform/opacity; GSAP `height` only for
accordions/bars where it is the content).

**Values.** One easing family: CSS `cubic-bezier(0.22, 1, 0.36, 1)`, GSAP
`"power3.out"` (entrances) / `"power2.inOut"` (scrubbed). Durations: hover 150-200ms,
menus 200-250ms, reveals 0.8-1s, stagger 0.04-0.08s (cap ~6 items per group).

**Reduced motion is mandatory.** Wrap reveals in
`gsap.matchMedia()` / `(prefers-reduced-motion: no-preference)`; under reduce,
elements render in their final state, marquees stop, Lenis is not started, pins are
skipped. CSS: a global `@media (prefers-reduced-motion: reduce)` block that kills
keyframe loops and transitions.

## 9. Signs of slop — audit list

Run this over every page before calling it done. Each line: sign → fix.

- Hue-to-hue gradients on surfaces, buttons, text → one neutral surface; accent only where it means something
- Coloured glows / blurred colour blobs / radial washes → delete
- Neon or high-contrast coloured borders → hairline at 6-10% text opacity
- Gradient text anywhere → solid text
- Headings 700-900 → 400-500
- UPPERCASE TRACKED labels → sentence case, normal tracking
- Emoji as icons, in pills, in headings → one line-icon set or nothing
- `✨ New`, `PRO`, `Beta 🚀` badges → remove or quiet text
- Hype headline that fits any product → niche-specific sentence
- Three+ hero buttons, avatar stacks + star rows under CTA → one primary + one secondary
- Every section centered and stacked → vary composition
- Equal three-card rows everywhere → vary widths, mix lists and visuals
- Floating/pulsing/spinning decorations, parallax on shapes → static
- `transition: all`, hover scale on whole cards, bouncy easing → named properties, colour/surface step
- Off-grid spacing (13px, 7px, 31px) → 4px scale
- Mixed number formats (`$48`, `$1,240.5`) → one format, tabular figures
- Fake data (`$123,456`, `John Doe` x6) → plausible varied data
- Images with baked-in text or a hard edge on a different background → clean image, masked edges

## 10. Template check

Swap the demo's name for another niche's name. If the page would still fit, push the
direction harder in the copy, the hero visual, the accent and the signature detail.
Repeat per home variant: variants share the code system, not the look.

---

Design rules adapted from unslop by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)),
CC BY 4.0. Keep this credit in copies and adaptations.
