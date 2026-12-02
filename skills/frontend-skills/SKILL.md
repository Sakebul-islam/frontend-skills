---
name: frontend-skills
description: "Entry point and router for the frontend-skills family — the developer's house system for building animated, multi-demo website templates in plain HTML/SCSS/jQuery or Next.js, with a no-AI-look design pass, always-latest packages, Bootstrap-or-not and Font Awesome / Remix Icon / Lucide options. Use this whenever the user mentions frontend skills, asks which skill to use, wants to create a new website/template/landing page/project without saying HTML or Next.js, asks for a starter pack, documentation, or a sales/preview page for a template, or asks to update a template project's packages. It picks and loads the right skill: frontend-html-starter, frontend-html, frontend-html-documentation, frontend-nextjs-starter, frontend-nextjs, frontend-nextjs-documentation."
---

# frontend-skills

One family, seven skills, shared rules. Pick the skill that matches the request, tell the
user in one line which one you are using (and which ones come next), then follow it.

| The user wants… | Use | Then |
| --- | --- | --- |
| a new HTML / static template, landing page or starter pack | **frontend-html-starter** | frontend-html |
| to build or change pages, sections, buttons, animation in an HTML template | **frontend-html** | — |
| documentation, preview/sales landing or item description for an HTML template | **frontend-html-documentation** | — |
| a new Next.js / React template or starter | **frontend-nextjs-starter** | frontend-nextjs |
| to build or change a Next.js template (demos, sections, forms, SEO, porting HTML → Next) | **frontend-nextjs** | — |
| documentation, preview/sales landing or item description for a Next.js template | **frontend-nextjs-documentation** | — |
| "update packages / make it latest" | the starter skill of that stack (`ensure-latest.mjs`; Next core via `npx @next/codemod@canary upgrade latest`) | — |

If the stack is not stated, ask one question: **HTML (jQuery + SCSS) or Next.js?** If the
user has no preference: Next.js for apps with many pages/data or when they will deploy to a
Node host; HTML for marketplace templates that buyers open directly.

## Shared rules (every skill in the family)

1. **Newest packages every time.** npm `@latest` for everything; existing projects are
   brought current before any work (ensure-latest.mjs; Next core through create-next-app /
   the Next codemod). Never old packages, old vendor files or scripts copied from old
   templates. `package.json` is only changed by package-manager commands (npm by default;
   bun/yarn/pnpm when the user uses them).
2. **Options asked once per project:** Bootstrap (default) or no Bootstrap; icon set — Font
   Awesome Free (default), Remix Icon or Lucide.
3. **House code architecture** (Sass 7-1 with tokens, hook-class animation, content/types
   in Next, numbered main.js blocks in HTML) — details in each skill's references.
4. **No AI look:** a written direction (product, character, world, moments, signature) per
   home variant; no purple/blue gradients, glow blobs, gradient text, emoji, uppercase
   tracked labels, floating/pulsing loops, hype copy. Animation is always present but calm,
   purposeful and reduced-motion safe. (Adapted from unslop by Damir Sokolovsky,
   @heydamir, CC BY 4.0.)
5. **Verify before done:** build/lint clean, browser check at desktop and mobile widths,
   reduced-motion check, slop audit, honest report of anything not verified.
6. **Safety:** never copy `.vscode/` folders or run files from reference repositories.

## Where the skills live

These are plain Agent Skills folders (`<name>/SKILL.md` + `references/`, `assets/`,
`scripts/`), so the same files work in any AI agent that reads SKILL.md. Skills refer to
each other by name; keep all seven installed side by side.
