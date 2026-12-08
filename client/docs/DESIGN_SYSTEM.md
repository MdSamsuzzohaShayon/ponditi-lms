# Ponditi Design System

> Single source of truth for building new pages that match the home page's look, feel and interaction patterns. Stack: Next.js (App Router) + React 18 + Bootstrap 5 grid + SCSS Modules. Styles live in `styles/HomePage.module.scss` and shared partials `styles/abstracts/_variables.scss` + `_keyframes.scss` (import via `@use './abstracts/variables' as *;`).

## 1. Color Palette

| Token | Value | Usage |
|---|---|---|
| `$purple` | `#4A3D8F` | Primary brand: buttons, badges, accents, stats banner |
| `$purple-light` | `#6355B5` | Gradient partner of purple (135deg pair) |
| `$purple-pale` | `#EEE9FF` | Icon boxes, selected states, avatar-plus |
| `$purple-deep` | `#2D2460` | Deep emphasis text |
| `$green` | `#3EC878` | Secondary accent: section badges, borders on hover, CTA dots |
| `$green-dark` | `#25A85A` | Search button, dark image backdrop |
| `$green-pale` | `#E6FAF0` | Badge pills, price chip background |
| `$dark` | `#120F2E` | All headings / primary text |
| `$mid` | `#7B72AA` | Body text, labels, muted copy |
| `$light` | `#F7F5FF` | Alternating section background, input fills |
| `$gold` | `#F5C842` | Experience badge (with `#E8A800` gradient) |

Signature gradients: purple pair `linear-gradient(135deg, $purple, $purple-light)`, green pair `(135deg, $green-dark, $green)`, hero backdrop `(145deg, #F0ECFF 0%, #F7F5FF 40%, #EAF9F1 100%)`, CTA banner `linear-gradient(135deg, $purple 0%, $green 100%)`. Text gradient: `background: linear-gradient(135deg, $purple, $green)` + `background-clip: text` + transparent fill.

## 2. Typography

- **Display / headings / big numbers:** `'Playfair Display', serif`, weight 700–900. Hero `clamp(2.4rem, 4.8vw, 4rem)`; section titles `2.5rem` (2rem @ ≤992px, 1.8rem @ ≤768px); card titles `1.1–1.2rem`; stat numbers `3rem` (→2.5rem, →2rem responsive).
- **Body / UI / buttons:** `'Cabinet Grotesk', sans-serif`, weight 500–800. Body `1rem`, subtitles `1.1rem`, labels `0.75–0.9rem`.
- **Section header pattern (every section):** `<span class={s.sectionBadge}>` — uppercase eyebrow, `0.8rem`, weight 800, letter-spacing `2px`, green text on `$green-pale`, radius `30px` → `<h2 class={s.sectionTitle}>` with one gradient phrase inside → optional `.sectionSubtitle` in `$mid`, `max-width: 600px`.

## 3. Layout & Spacing

- Page wrapper: every section uses `container-xl px-4 px-lg-5`; sections padded `80px 0` (features `100px`, CTA `60px`, stats `60px`; 60px @ ≤768px). Alternate backgrounds: white ↔ `$light`.
- Grid rhythm: cards in `row g-4`; category `col-6 col-md-4 col-lg-2`, courses/instructors `col-12 col-md-6 col-lg-3`, testimonials `col-12 col-md-4`.
- Section order on a landing page: Hero → StatsBanner → Categories → Courses → Features (2-col text/image) → Instructors → Testimonials → CTA.
- Cards: radius `20–24px`, padding `20–30px`, `border: 1.5px solid rgba(74,61,143,0.06)`, `box-shadow: 0 10px 30px rgba(74,61,143,0.06)`; hover `translateY(-8…-10px)` + shadow `0 20px 40px rgba(74,61,143,0.12)` + `border-color: $green`.

## 4. Component Recipes

- **Primary button** (`.heroCta`): purple gradient, radius `16px`, padding `15px 30px`, weight 800, shadow `0 10px 32px rgba(74,61,143,0.35)`, hover lift `-3px` with green-gradient `::before` fade-in, arrow in a white 22%-alpha circle that nudges right on hover.
- **Search button** (`.searchBtn`): green gradient, radius `12px`, weight 800, green shadow; full-width in mobile filter stack.
- **Outline button** (`.viewAllBtn`): transparent, `2px solid $purple`, radius `16px`, padding `15px 35px`; hover fills purple, white text, lift `-2px`.
- **Pills / badges:** `border-radius: 999px/30px/20px`; status dot `9px` green with 4px halo + `pulse` animation.
- **Filter bar** (`.filterBar`): white card, radius `24px`, padding `22px 26px`, big purple shadow `0 20px 70px rgba(74,61,143,0.14)`; label row: 10.5px uppercase, letter-spacing 1.5px, 24×3px green→purple gradient dash; fields `min-width:130px` `$light` fills, radius `12px`; dropdown white, radius `14px`, shadow `0 12px 40px …0.18`.
- **Hero:** full-height section, decorative SVG layer (`.deco`, absolute-positioned, pointer-events none, float/spin animations), split layout — content `col-lg-6`, right 50% clipped image (`clip-path: polygon(14% 0,100% 0,100% 100%,0 100%)`) with green backdrop, diagonal white stripes at 7% opacity, gradient overlay, floating stat pills, gold `expBadge` (108px circle, `12+ Years Expert`), white float cards (radius 20px, purple shadow) and huge ghost words (Playfair, `opacity: 0.035`).
- **Stats banner:** purple gradient band, white Playfair numbers, decorative radial orbs `::before/::after`.
- **CTA banner:** purple→green gradient, radius `40px`, padding `60px`, white text, white button with purple text, corner decorations.

## 5. Motion Language

Stagger entrances use `.fadeUp` (`0.75s cubic-bezier(0.22,1,0.36,1) both`) with delays `.d1–.d5` = 0.1/0.25/0.4/0.55/0.7s. Looping ambient animations: `floatBob`/`floatBobAlt` (bob ±7–10px), `spinSlow`/`spinSlowReverse` (16–25s), `orbFloat` (12–18s), `pulse`, `glow`, `shimmerText` (gradient text 4s), `scanLine` (4s), `popIn` (0.6s, delayed 0.8–1.4s for float cards). Cards fade in with `fadeUp 0.6s` + `animation-delay: calc(0.1s * var(--i))`. All hover transitions `0.2–0.35s ease`.

## 6. Responsive Rules

Breakpoints: `992px` (image showcase hidden → single-column hero; title/stat sizes shrink; CTA centers), `768px` (sections 60px padding; filter row stacks vertically, search button full-width; CTA button full-width), `576px` (tabs compress to 8px 16px / 0.85rem).

## 7. Rebuild Checklist (apply to every new page)

1. Import `variables`/`keyframes` partials; only use tokens above, never hardcode colors.
2. Open each section with `container-xl px-4 px-lg-5` + the Badge → Title (+gradient span) → Subtitle header.
3. Cards follow recipe §3; interactive elements get hover lift + `$green` border + green/purple shadow.
4. Animate: fadeUp stagger on entrance, one ambient float/spin per decorative element; `aria-hidden="true"` on all decoration.
5. If content is provided, use it verbatim; otherwise generate realistic placeholder copy matching this tone (education, confident, concise).
6. Verify mobile at 375px: filter/CTA stack full-width, no horizontal overflow.
