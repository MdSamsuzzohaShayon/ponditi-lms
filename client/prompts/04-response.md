### 🎨 Ponditi Design System: Complete Reference Guide

Based on the provided Next.js components and SCSS files, here is the comprehensive, reusable design system. This serves as the **single source of truth** for maintaining visual, structural, and interactive consistency across all future pages.

---

### 1. 🎯 Overall Visual Language
- **Vibe**: Premium, refined, playful yet professional, and highly engaging.
- **Depth & Layering**: Heavy use of `z-index`, ambient background orbs, drop shadows, and floating SVG primitives to create a 3D, layered feel.
- **Motion**: Smooth, staggered entrance animations (`fadeUp`) combined with continuous, subtle ambient movements (`floatBob`, `spinSlow`) to make the page feel "alive" without being distracting.
- **Framework**: Hybrid approach. Bootstrap 5 utility classes (`container-xl`, `row`, `g-4`, `d-flex`, `col-*`) handle macro-layout and responsiveness, while CSS Modules (`HomePage.module.scss`) handle micro-styling, theming, and complex animations.

---

### 2. 🎨 Color Palette
Derived from `_variables.scss`. Always use these exact hex codes or their SCSS variable equivalents.

| Role | Variable | Hex Code | Usage Context |
| :--- | :--- | :--- | :--- |
| **Primary Purple** | `$purple` | `#4A3D8F` | Primary buttons, headings, active states, borders. |
| **Light Purple** | `$purple-light` | `#6355B5` | Gradients, hover states. |
| **Pale Purple** | `$purple-pale` | `#EEE9FF` | Backgrounds for badges, icon boxes, selected states. |
| **Deep Purple** | `$purple-deep` | `#2D2460` | Dark text alternatives, deep shadows. |
| **Primary Green** | `$green` | `#3EC878` | Accents, success states, hover borders, gradients. |
| **Dark Green** | `$green-dark` | `#25A85A` | Green button gradients, dark accents. |
| **Pale Green** | `$green-pale` | `#E6FAF0` | Section badges, price tags, subtle icon backgrounds. |
| **Dark (Text)** | `$dark` | `#120F2E` | Primary headings, body text, high-contrast elements. |
| **Mid (Text)** | `$mid` | `#7B72AA` | Subtitles, secondary text, labels, inactive states. |
| **Light (Bg)** | `$light` | `#F7F5FF` | Section backgrounds, alternate card backgrounds. |
| **White** | `$white` | `#FFFFFF` | Card backgrounds, primary text on dark backgrounds. |
| **Gold (Accent)** | `$gold` | `#F5C842` | Special badges (e.g., "12+ Years Expert"), highlights. |

---

### 3. 🔤 Typography Hierarchy
Fonts are loaded via Google Fonts: `'Playfair Display'`, `'Cabinet Grotesk'`, and `'Instrument Serif'`.

| Element | Font Family | Size / Weight | Styling Rules |
| :--- | :--- | :--- | :--- |
| **Section Badge** | Cabinet Grotesk | `0.8rem` / `800` | Uppercase, `letter-spacing: 2px`, pale bg, primary text. |
| **Section Title (H2)** | Playfair Display | `2.5rem` (clamp `1.8–2.5rem`) / `900` | Often uses `.text-gradient` (Purple → Green). |
| **Section Subtitle** | Cabinet Grotesk | `1.1rem` / `400` | `$mid` color, `max-width: 600px`, centered. |
| **Hero Heading (H1)** | Playfair Display | `clamp(2.4rem, 4.8vw, 4rem)` / `900` | Tight line-height (`1.05`), letter-spacing `-1px`. |
| **Card Title (H5)** | Playfair Display | `1.1rem - 1.2rem` / `700` | `$dark` color, tight line-height (`1.4`). |
| **Body / UI Text** | Cabinet Grotesk | `0.9rem - 1rem` / `500` | Default UI text, labels, descriptions. |
| **Gradient Text** | Any | N/A | `background: linear-gradient(135deg, $purple, $green); -webkit-background-clip: text;` |

---

### 4. 📐 Layout & Spacing Rules
- **Page Container**: `<div className="container-xl px-4 px-lg-5">` (Standard wrapper for all sections).
- **Section Padding**: `80px 0` (or `100px 0` for major sections like Features). Mobile: `60px 0`.
- **Grid System**: 
  - Use Bootstrap `row g-4` (24px gap) for standard card grids.
  - Responsive columns: `col-12 col-md-6 col-lg-3` (4 cols desktop), `col-6 col-md-4 col-lg-2` (6 cols desktop for small items).
- **Card Padding**: `30px 20px` (standard), `20px` (compact).
- **Element Gaps**: `gap-2` (8px), `gap-3` (16px), `gap-4` (24px) for flex containers.

---

### 5. 🧩 Component Library

#### A. Cards (Universal)
- **Background**: `$white`
- **Border**: `1.5px solid rgba(74, 61, 143, 0.06)`
- **Border Radius**: `20px` or `24px`
- **Shadow**: `0 10px 30px rgba(74, 61, 143, 0.06)`
- **Hover State**: `transform: translateY(-8px)`, `box-shadow: 0 20px 40px rgba(74, 61, 143, 0.12)`, `border-color: $green`.
- **Animation**: `animation: fadeUp 0.6s ease both` (with staggered delays if in a grid).

#### B. Buttons
- **Primary (Solid)**: 
  - `background: linear-gradient(135deg, $purple, $purple-light)` (or green variant).
  - `color: white`, `border-radius: 12px` or `16px`, `padding: 11px 22px` (sm) / `15px 30px` (lg).
  - `font-weight: 800`, `font-family: 'Cabinet Grotesk'`.
  - **Hover**: `transform: translateY(-2px)`, enhanced shadow.
- **Secondary (Outline)**: 
  - `background: transparent`, `border: 2px solid $purple`, `color: $purple`.
  - **Hover**: `background: $purple`, `color: white`.
- **Icon Buttons**: Circular or rounded-square (`border-radius: 12px`), often with a pale background (`$purple-pale` or `$green-pale`).

#### C. Badges & Pills
- **Section Badge**: `display: inline-block`, `border-radius: 30px`, `padding: 5px 15px`, `background: $green-pale`, `color: $green`, `font-weight: 800`, `letter-spacing: 2px`.
- **Status Pill**: `border-radius: 999px`, `background: rgba(255,255,255,0.95)`, `backdrop-filter: blur(5px)`, subtle shadow.

#### D. Image Treatments
- **Borders**: `border-radius: 20px` to `30px`.
- **Shadows**: Deep, colored shadows (e.g., `box-shadow: 0 30px 60px rgba(74,61,143,0.15)`).
- **Overlays**: Gradient overlays (`linear-gradient(to right, $light 0%, transparent 20%)`) to blend images into backgrounds.
- **Clip Paths**: Used for dynamic section breaks (e.g., `clip-path: polygon(14% 0%, 100% 0%, 100% 100%, 0% 100%)`).

#### E. Decorative Primitives (The "Ponditi" Signature)
Always wrap decorative SVGs in a container with:
```css
.deco {
  position: absolute;
  pointer-events: none;
  z-index: 1; /* or 3, depending on layer */
}
```
- **Common SVGs**: `DotsGrid`, `CircleRing`, `StarBurst`, `Zigzag`, `TriangleOutline`, `CrossPlus`, `WaveLine`.
- **Colors**: Use `rgba(74, 61, 143, 0.2)` (purple) or `rgba(62, 200, 120, 0.3)` (green) for low-opacity decorations.

---

### 6. 🎬 Animation & Interaction Rules
All animations are defined in `_keyframes.scss`. Use these consistently:

| Animation | Duration / Easing | Usage Context |
| :--- | :--- | :--- |
| `fadeUp` | `0.75s cubic-bezier(0.22, 1, 0.36, 1)` | Initial page load entrance for text/cards. |
| `popIn` | `0.6s cubic-bezier(0.22, 1, 0.36, 1)` | Floating cards, badges appearing. |
| `floatBob` / `floatBobAlt` | `5s - 8s ease-in-out infinite` | Continuous gentle floating for images, cards, deco. |
| `spinSlow` / `spinSlowReverse`| `15s - 25s linear infinite` | Rotating rings, dots, or geometric shapes. |
| `shimmerText` | `4s linear infinite` | Gradient text that subtly shifts color. |
| `pulse` | `2s ease-in-out infinite` | Active status indicators (e.g., green dot in badge). |

**Staggering Rule**: Use `.d1`, `.d2`, `.d3`, `.d4` classes alongside `.fadeUp` to delay animations by `0.1s`, `0.25s`, `0.4s`, `0.55s` respectively for a cascading effect.

---

### 7. 📱 Responsive Behavior
- **Mobile First**: Default styles apply to mobile. Use `@media (min-width: 768px)` and `@media (min-width: 992px)` for enhancements.
- **Filter/Search Bars**: On mobile (`<768px`), `flex-direction: column`, full width (`width: 100%`), stacked vertically.
- **Typography Scaling**: Use `clamp()` for all major headings to ensure smooth scaling between mobile and desktop.
- **Hidden Elements**: Decorative SVGs and right-column illustrations should be hidden on mobile (`d-none d-lg-flex`) to prevent clutter and performance issues.

---

### 8. 🛠️ Implementation Checklist for Future Pages
When building a new page based on this system, ensure:
1. [ ] Wrap the page in `<main>` and sections with `padding: 80px 0`.
2. [ ] Use `container-xl px-4 px-lg-5` for all section content.
3. [ ] Apply `row g-4` and appropriate `col-*` classes for grids.
4. [ ] Use the exact color variables for backgrounds, text, and borders.
5. [ ] Apply the universal Card style (white bg, 1.5px pale purple border, soft shadow, hover lift + green border).
6. [ ] Include at least 2-3 decorative SVG primitives (`DotsGrid`, `CircleRing`) with `floatBob` or `spinSlow` animations in the background.
7. [ ] Use `fadeUp` with staggered delays (`.d1`, `.d2`) for sequential content loading.
8. [ ] Ensure all interactive elements (buttons, cards) have the specified `transform: translateY(-Xpx)` hover state.

---

### 💡 Ready for Your Next Prompt
I have fully internalized this design system. When you provide a new page requirement (e.g., "Build a Tutor Profile page" or "Build a Contact Us page"), I will generate the React/Next.js code and SCSS modules strictly adhering to these layout, typography, color, component, and animation rules, utilizing Bootstrap classes for structure and CSS modules for the "Ponditi" premium styling. 

*Provide your next page requirement whenever you're ready!*