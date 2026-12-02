# Components and data

How sections, data, images, icons, sliders, forms and interactive widgets are written.

## Contents
1. Server by default, client islands
2. Content + types files
3. Images
4. Icons and links
5. A section, end to end
6. Sliders (Swiper)
7. Forms (react-hook-form + react-hot-toast)
8. Custom dropdown
9. Video modal, lightbox, accordion, tabs, counters, marquee
10. Converting an HTML template section to Next

---

## 1. Server by default, client islands

- Sections are **server components**: markup + house classes + animation hook attributes.
  They import their content directly.
- Interactivity lives in small `"use client"` children next to the section:
  `Hero.tsx` (server) renders `HeroSlider.tsx` (client); `Pricing.tsx` renders
  `PricingToggle.tsx`. Sub-components go in a folder named after the parent when there are
  several (`Testimonials/TestimonialSlider.tsx`).
- Component-owned behaviour (house rule "components handle their own behavior — no global
  script loader"): port the relevant slice of the HTML template's main.js into the
  component that needs it, inside `useEffect` / `useGsapScope`, scoped to its own ref, with
  cleanup.
- Context only for state that several components share (mobile menu, video modal, cart,
  search). One provider per concern, composed in `context/AppProviders.tsx`.

## 2. Content + types files

Every visible string, link and image of a section comes from a typed content file —
nothing hardcoded in JSX except structural labels like "Skip to content".

```ts
// src/types/restaurant/home.ts
import type { StaticImageData } from "next/image";
export type ImageAsset = { src: StaticImageData; alt: string };
export type MenuItem = { id: string; name: string; description: string; price: number; image: ImageAsset };
export type MenuContent = { subTitle: string; title: string; items: MenuItem[] };
```
```ts
// src/content/restaurant/home.ts
import type { MenuContent } from "@/types/restaurant/home";
import scallops from "@/assets/images/restaurant/menu/seared-scallops.jpg";

export const menuContent: MenuContent = {
  subTitle: "This week's menu",
  title: "Six plates, one wood fire",
  items: [
    { id: "scallops", name: "Seared scallops", description: "Brown butter, charred leek, lemon", price: 24, image: { src: scallops, alt: "Seared scallops on charred leek" } },
  ],
};
```
- One content file per page (`home.ts`, `about.ts`) or per big section; `content/common/`
  for navigation, footer, contact, socials.
- Prices are numbers, formatted once (`formatPrice` in `lib/`). Plausible, varied data —
  no `John Doe` ×6, no `$123,456`.
- Lists that drive dynamic routes carry a `slug` and a `find<Thing>(slug)` helper.

## 3. Images

- Static import from `src/assets/images/…` and render with `next/image`:
  `<Image src={item.image.src} alt={item.image.alt} sizes="(min-width: 992px) 33vw, 100vw" />`
  (width/height come from the import; add `priority` only for the hero / LCP image).
- Wrap in the house `.img-frame` (rounded, neutral background, hover zoom) and add
  `.img-reveal` for the wipe animation.
- Backgrounds: `style={{ backgroundImage: \`url(${bg.src})\` }}` + class
  `background-image` (or `data-background={bg.src}`, which AnimationProvider applies).
- SVG placeholders work with `next/image` static imports; replace them with real images
  before release and keep `alt` meaningful.
- Remote images need `images.remotePatterns` in `next.config.ts`.

## 4. Icons and links

- Content icons from the set chosen at setup (options.md): Font Awesome Free classes
  (`<i className="fa-solid fa-arrow-right" aria-hidden="true" />`, Free names only), Remix
  (`<i className="ri-arrow-right-line" aria-hidden="true" />`) or `lucide-react` components.
- Custom SVG: one component per file in `src/icons/` (house rule: never inline SVG in a
  section), `currentColor`, `aria-hidden="true"`, optional `width/height/className` props.
  Repeated SVGs with `clipPath`/gradient ids derive them with `useId()`.
- Navigation with `next/link`. Real routes only; dropdown parents may point to their first
  child. No `javascript:void(0)`.
- Icon-only buttons/links get `aria-label`.

## 5. A section, end to end

```tsx
// src/components/restaurant/Menu.tsx  (server)
import Image from "next/image";
import { menuContent } from "@/content/restaurant/home";
import { formatPrice } from "@/lib/format";

const Menu = () => {
  const { subTitle, title, items } = menuContent;
  return (
    <section className="menu-list section section-padding" id="menu">
      <div className="container">
        <div className="section__header">
          <span className="sub-title fade-anim">{subTitle}</span>
          <h2 className="title title-animation">{title}</h2>
        </div>
        <div className="menu-list__wrapper row-padding-top">
          {items.map((item, index) => (
            <article className="menu-list__item fade-anim" data-delay={(index % 6) * 0.08} key={item.id}>
              <div className="item-thumb img-frame">
                <Image src={item.image.src} alt={item.image.alt} sizes="(min-width: 992px) 25vw, 50vw" />
              </div>
              <h3 className="item-title">{item.name}</h3>
              <p className="item-text">{item.description}</p>
              <span className="price">{formatPrice(item.price)}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
```
Plus `src/sass/sections/_menu-list.scss` registered in `style.scss` (scss-architecture.md).

## 6. Sliders (Swiper)

`swiper/react` + modules; CSS only from `swiper/css/bundle` in the root layout. External
controls through the Swiper instance ref (dinevo rule) — never selector strings, which
collide when a slider appears twice:
```tsx
"use client";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { prefersReducedMotion } from "@/lib/motion";
import type { Testimonial } from "@/types/restaurant/home";

type Props = { items: Testimonial[] };

const TestimonialSlider = ({ items }: Props) => {
  const swiperRef = useRef<SwiperType | null>(null);
  return (
    <div className="testimonial__slider-wrap">
      <Swiper
        modules={[A11y, Autoplay]}
        onSwiper={(swiper) => { swiperRef.current = swiper; }}
        slidesPerView={1}
        spaceBetween={24}
        speed={700}
        loop
        autoplay={prefersReducedMotion() ? false : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        breakpoints={{ 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3, spaceBetween: 32 } }}
        className="testimonial__slider"
      >
        {items.map((item) => (
          <SwiperSlide key={item.id}>{/* figure.testimonial__item … */}</SwiperSlide>
        ))}
      </Swiper>
      <div className="testimonial__nav">
        <button type="button" className="navigation-prev" aria-label="Previous testimonial" onClick={() => swiperRef.current?.slidePrev()}>
          <i className="fa-solid fa-arrow-left" aria-hidden="true" />
        </button>
        <button type="button" className="navigation-next" aria-label="Next testimonial" onClick={() => swiperRef.current?.slideNext()}>
          <i className="fa-solid fa-arrow-right" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default TestimonialSlider;
```
Continuous logo strip: `slidesPerView="auto"`, `speed={6000}`, `allowTouchMove={false}`,
`autoplay={{ delay: 1, disableOnInteraction: false, pauseOnMouseEnter: true }}` (false under
reduced motion), wrapper class `linear`. Call `prefersReducedMotion()` only in client
components.

## 7. Forms (house rule: react-hook-form for every form)

**Full pattern, Select and DatePicker APIs: forms.md.** Summary:

- `useForm({ mode: "onTouched" })`, `<form noValidate>`, no hand-rolled `useState`
  validation, no native `required` popups.
- Required rules carry the field label (`validate: { filled: (v) => filled(v) || "Email" }`),
  format rules carry a sentence.
- Invalid fields: `is-invalid` class + `aria-invalid`. Submit button disabled with a busy
  label while submitting. `reset()` after success (dropdowns and date pickers too).
- Feedback **only** through react-hot-toast: one error toast per failed submit in a fixed
  slot (`toastFormErrorsIn(id, errs)` — use the `onError` argument, not render-time
  `formState.errors`), async submits via `toast.promise` in the same slot
  (`submitWithToast`). No inline success paragraphs that repeat the toast.
- No backend: submit through `fakeRequest()` until a real API exists.

```tsx
"use client";
import { useForm } from "react-hook-form";
import { EMAIL, fakeRequest, fieldClass, filled, submitWithToast, toastFormErrorsIn } from "@/lib/formKit";

type Values = { name: string; email: string; message: string };

const ContactForm = () => {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<Values>({ mode: "onTouched", defaultValues: { name: "", email: "", message: "" } });

  const onSubmit = handleSubmit(
    () => submitWithToast("contact", () => fakeRequest(), { loading: "Sending…", success: "Thanks — we reply within one working day" }).then(() => reset()).catch(() => {}),
    (errs) => toastFormErrorsIn("contact-invalid", errs),
  );

  return (
    <form className="contact__form" noValidate onSubmit={onSubmit}>
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label" htmlFor="contact-name">Name</label>
          <input id="contact-name" autoComplete="name" className={fieldClass(errors.name)} aria-invalid={errors.name ? "true" : undefined}
            {...register("name", { validate: { filled: (v) => filled(v) || "Name" } })} />
        </div>
        <div className="col-md-6">
          <label className="form-label" htmlFor="contact-email">Email</label>
          <input id="contact-email" type="email" autoComplete="email" className={fieldClass(errors.email)} aria-invalid={errors.email ? "true" : undefined}
            {...register("email", { validate: { filled: (v) => filled(v) || "Email", email: (v) => EMAIL.test(v.trim()) || "Please enter a valid email address." } })} />
        </div>
        <div className="col-12">
          <label className="form-label" htmlFor="contact-message">Message</label>
          <textarea id="contact-message" rows={5} className={fieldClass(errors.message)} aria-invalid={errors.message ? "true" : undefined}
            {...register("message", { validate: { filled: (v) => filled(v) || "Message" } })} />
        </div>
        <div className="col-12">
          <button type="submit" className="common-btn" disabled={isSubmitting}>
            <span className="btn-text">{isSubmitting ? "Sending…" : "Send message"}</span>
          </button>
        </div>
      </div>
    </form>
  );
};

export default ContactForm;
```

## 8. Custom dropdown and date picker (house rule: never a bare `<select>` / `type="date"`)

The starter ships both: `src/components/common/form/Select.tsx` and `DatePicker.tsx` (forms.md).

A React dropdown bound with react-hook-form `Controller`: renders the template's dropdown
markup, `button[aria-haspopup="listbox"][aria-expanded]` + `ul[role="listbox"] > li[role="option"][aria-selected]`,
keyboard ↑/↓, Enter/Space, Esc, Tab; closes on outside click; one open at a time; follows
`reset()`. Don't restyle selects with a DOM script after load.

## 9. Other widgets

- **Video modal:** global `VideoModal` (native `<dialog>`) + `useVideoModal().openVideo("YOUTUBE_ID")`
  from a `<button>`.
- **Lightbox:** `yet-another-react-lightbox` (+ `/plugins/thumbnails`, `/plugins/video`),
  CSS imported in the root layout.
- **Accordion / FAQ:** with Bootstrap, react-bootstrap `Accordion`; without it, `<details name="faq">` items — with the template's classes
  (`className="faq__accordion"`, `Accordion.Item eventKey`, `Accordion.Header as="h3"`).
- **Tabs:** react-bootstrap `Tab.Container` / `Nav` or a small client component with
  `role="tablist"`, ←/→ keys, `aria-selected`.
- **Counters:** `.counter-item` span in server markup (AnimationProvider counts it); text
  starts with the number, units in a sibling.
- **Marquee:** Swiper strip (above) or `react-fast-marquee` with `pauseOnHover`; static under
  reduced motion.
- **Sticky header:** scroll listener with rAF in the Header client component, classes
  `sticky` / `transformed` (starter).
- **Mobile menu:** starter `MobileMenu` (hamburger-area + React accordion); closes on route
  change and Esc, stops Lenis while open.
- **Hover-to-activate cards:** client wrapper with `useState` active id and
  `onMouseEnter`, toggling `.active` (pricing, services lists).
- **Current year:** `new Date().getFullYear()` in the component.

## 10. Converting an HTML template section to Next

1. Copy the section markup into a server component; `class` → `className`, `for` →
   `htmlFor`, self-close void tags, `style` → object, keep every class and `data-*`.
2. Move text, links and images into `content/<demo>/<page>.ts` with types.
3. Inline `<svg>` → `src/icons/<Name>.tsx`.
4. `<img>` → `next/image` with static imports; `data-background` → style or keep attribute.
5. The section's main.js slice → a client child with `useGsapScope` / `useEffect`, cleanup,
   reduced-motion check. Hook-class animations need no code (AnimationProvider).
6. SCSS partial copied byte-for-byte from the HTML template into `src/sass/`; Next-only
   additions in `_next-*.scss`. Fix asset `url()` paths if images moved.
