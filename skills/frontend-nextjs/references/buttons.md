# Buttons (Next.js)

Same library and classes as the HTML templates (`src/sass/components/_button.scss` +
`_buttons-extra.scss`); JSX keeps the class names. Two variants need behaviour, provided as
client components in the starter: `CircleButton` and `MagneticWrap`. Full mechanism notes,
choosing guide and removed patterns: identical to frontend-html → references/buttons.md
(summarised here).

## Choosing
One primary, one secondary, one text link per template/demo; delete unused blocks from
`_buttons-extra.scss` before release.

## JSX

```tsx
import Link from "next/link";
import ArrowRight from "@/icons/ArrowRight";
import CircleButton from "@/components/common/CircleButton";
import MagneticWrap from "@/components/common/MagneticWrap";

// Core primary with dual-icon swap (two identical icons)
<Link href="/restaurant/reservations" className="common-btn">
  <span className="btn-text">Book a table</span>
  <span className="btn-icon" aria-hidden="true"><ArrowRight width={14} height={14} /><ArrowRight width={14} height={14} /></span>
</Link>
<Link href="/restaurant/menu" className="common-btn v2"><span className="btn-text">View menu</span></Link>

// Text roll
<Link href="/restaurant/cart" className="btn-roll"><span className="btn-label" data-text="View cart">View cart</span></Link>

// Pill + icon circle
<Link href="/about" className="btn-pill arrow-tilt">
  <span className="btn-label">About us</span>
  <span className="btn-icon-circle" aria-hidden="true"><ArrowRight width={16} height={16} /></span>
</Link>

// Swap
<Link href="/contact" className="btn-swap">
  <span className="swap-icon swap-icon-left" aria-hidden="true"><ArrowRight /></span>
  <span className="swap-label">Contact us</span>
  <span className="swap-icon swap-icon-right" aria-hidden="true"><ArrowRight /></span>
</Link>

// Trio (only the pill is focusable)
<div className="btn-trio">
  <Link className="trio-circle" href="/contact" tabIndex={-1} aria-hidden="true"><ArrowRight /></Link>
  <Link className="trio-pill" href="/contact">Let&apos;s talk</Link>
  <Link className="trio-circle" href="/contact" tabIndex={-1} aria-hidden="true"><ArrowRight /></Link>
</div>

// Rise / wipe / underline draw
<Link href="/menu" className="btn-rise"><span className="btn-text">See the menu</span></Link>
<Link href="/contact" className="btn-wipe split">Start a project</Link>
<Link href="/about" className="text-link draw">Read our story</Link>

// Circle CTA with fill from the pointer + magnetic pull (one per page)
<MagneticWrap strength={0.25}>
  <CircleButton href="/contact">Let&apos;s talk <ArrowRight /></CircleButton>
</MagneticWrap>

// Form submit
<button type="submit" className="common-btn" disabled={isSubmitting}>
  <span className="btn-text">{isSubmitting ? "Sending…" : "Send message"}</span>
</button>
```

Content-icon alternatives inside buttons: Font Awesome `<i className="fa-solid fa-arrow-right" aria-hidden="true" />`,
Remix `<i className="ri-arrow-right-line" aria-hidden="true" />`, Lucide `<ArrowRight aria-hidden />` from `lucide-react`.

## Rules
`<Link>` for navigation, `<button type>` for actions; labels from content files; icons
`aria-hidden`; icon-only buttons `aria-label`; transitions on the base state; tokens only;
`:focus-visible` on every variant; magnetic/circle effects are fine-pointer only and off under
reduced motion (handled inside the components).
