### 🎨 Design System Analysis

Based on the provided `LoginPage`, here is the extracted, reusable design system. This serves as the source of truth for maintaining visual and structural consistency across all future pages.

#### 1. Layout Structure
- **Page Wrapper**: `<main>` containing a `<section>` with `py-5` and `min-vh-100` for full-viewport, vertically centered layouts.
- **Grid System**: Responsive two-column layout (`col-12 col-lg-6`). Left column for primary content/actions, right column for visual illustration (hidden on mobile via `d-none d-lg-flex`).
- **Alignment**: `row align-items-center g-5` ensures perfect vertical centering and consistent column spacing.
- **Positioning**: `container position-relative` to allow absolute positioning of background decorations.

#### 2. Spacing Rules
- **Section Padding**: `py-5` (Bootstrap standard).
- **Grid Gaps**: `g-5` for major column splits, `g-4` for internal form/content rows, `gap-3` for button groups and badge rows.
- **Component Margins**: `mt-4` for secondary elements (e.g., trust badges below the main card).

#### 3. Typography Hierarchy
- **Badge**: Small, pill-like element with an emoji prefix (e.g., `🔐 Welcome Back`).
- **Headline**: `h1` using `styles.headline`, featuring a colored/highlighted span (`styles.highlight`) for emphasis.
- **Subtext**: Descriptive paragraph using `styles.subtext` (typically muted/secondary text color).
- **Card Title**: `h2` using `styles.cardTitle`, paired with an emoji icon (`styles.cardIcon`).

#### 4. Color Palette & Visual Accents
- **Primary Accent**: `#4A3D8F` (Deep Purple/Blue) – used in `DotsGrid`.
- **Secondary Accent**: `#3EC878` (Vibrant Green) – used in `CircleRing`.
- **Background**: Clean white/light with ambient, blurred orbs (`styles.ambientOrb1`, `styles.ambientOrb2`) for depth.
- **Actions**: Bootstrap `btn-primary` for primary CTAs, `btn-outline-*` for secondary actions.

#### 5. Component Styles
- **Card Container**: `styles.loginCard` + `shadow-lg` (repurposable as a generic content/action card).
- **Card Header**: `styles.cardHeader` wrapping `styles.cardIcon` and `styles.cardTitle`.
- **Footer Links**: `styles.adminLinks` with `styles.adminLink` and `styles.separator` (`•`) for inline, space-efficient navigation.
- **Trust Badges**: `styles.trustRow` (`d-flex gap-3 flex-wrap`) containing `styles.trustBadge` elements with emoji prefixes.
- **Illustration Wrapper**: `styles.illustrationWrap` → `styles.illustrationCard` → `styles.illustration` (image).
- **Floating Cards**: `styles.floatCard` (variants 1–4) absolutely positioned around the illustration, following the "4-card rule" with emoji + short text.

#### 6. Overall Visual Language
Modern, clean, approachable, and slightly playful. It balances professionalism (shadows, structured grids, clear typography) with friendliness (emojis, floating elements, ambient background primitives).

---

### 🚀 Rebuilt `NotFound` Page

Applying the exact design system above, here is the production-ready `NotFound` page. It uses Bootstrap classes extensively, maintains the same layout rhythm, and includes realistic placeholder content matching the platform's tone.

```tsx
'use client'

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import DotsGrid from '@/components/svg/DotsGrid';
import CircleRing from '@/components/svg/CircleRing';
import styles from '@/styles/Auth.module.scss'; // Reusing the established design system

export default function NotFound() {
  const router = useRouter();

  return (
    <main>
      <section className={`py-5 ${styles.hero} d-flex align-items-center min-vh-100`}>
        {/* Ambient orbs — matching admin login / landing page */}
        <span className={styles.ambientOrb1} aria-hidden="true" />
        <span className={styles.ambientOrb2} aria-hidden="true" />
        
        {/* Floating SVG accents — reused primitives */}
        <div className={`${styles.deco} ${styles.decoDots}`} aria-hidden="true">
          <DotsGrid color="#4A3D8F" cols={5} rows={5} />
        </div>
        <div className={`${styles.deco} ${styles.decoRing}`} aria-hidden="true">
          <CircleRing size={80} color="#3EC878" strokeWidth={2} />
        </div>

        <div className="container position-relative">
          <div className="row align-items-center g-5 min-vh-100">

            {/* ── LEFT COLUMN: 404 Message & Actions ── */}
            <div className="col-12 col-lg-6">
              <div className={styles.badge}>⚠️ 404 Error</div>

              <h1 className={styles.headline}>
                Oops! <span className={styles.highlight}>Page Not Found</span>
              </h1>

              <p className={styles.subtext}>
                We couldn't find the requested resource. It might have been moved, deleted, or the URL might be incorrect.
              </p>

              {/* Action Card (Repurposed loginCard for consistency) */}
              <div className={`${styles.loginCard} shadow-lg`}>
                <div className={styles.cardHeader}>
                  <div className={styles.cardIcon}>🧭</div>
                  <h2 className={styles.cardTitle}>Where to next?</h2>
                </div>

                <div className="p-4 pt-0">
                  <div className="d-grid gap-3">
                    <button 
                      type="button"
                      onClick={() => router.back()} 
                      className="btn btn-outline-secondary"
                    >
                      ← Go Back
                    </button>
                    <Link href="/" className="btn btn-primary text-center">
                      Return Home →
                    </Link>
                  </div>

                  {/* Footer Links — same bullet-separator pattern */}
                  <div className={`${styles.adminLinks} mt-4`}>
                    <Link href="/contact" className={styles.adminLink}>
                      Contact Support
                    </Link>
                    <span className={styles.separator}>•</span>
                    <Link href="/user/dashboard" className={styles.adminLink}>
                      User Dashboard
                    </Link>
                    <span className={styles.separator}>•</span>
                    <Link href="/" className={styles.adminLink}>
                      Main Site
                    </Link>
                  </div>
                </div>
              </div>

              {/* Trust badges — same wrapper, same 3-count */}
              <div className={`d-flex gap-3 mt-4 flex-wrap ${styles.trustRow}`}>
                <span className={styles.trustBadge}>✅ Helpful Resources</span>
                <span className={styles.trustBadge}>⭐ Fast Support</span>
                <span className={styles.trustBadge}>🔒 Secure Platform</span>
              </div>
            </div>

            {/* ── RIGHT COLUMN: Illustration ── */}
            <div className={`col-lg-6 d-none d-lg-flex justify-content-center ${styles.illustrationWrap}`}>
              <div className={styles.illustrationCard}>
                {/* Placeholder illustration matching the /shape/ directory pattern */}
                <img
                  src="/shape/404.svg"
                  alt="404 Not Found illustration"
                  className={styles.illustration}
                />
                
                {/* Floating stats — 4-card rule from the system */}
                <div className={`${styles.floatCard} ${styles.floatCard1}`}>
                  <span>🔍</span> Check the URL
                </div>
                <div className={`${styles.floatCard} ${styles.floatCard2}`}>
                  <span>🏠</span> Return Home
                </div>
                <div className={`${styles.floatCard} ${styles.floatCard3}`}>
                  <span>📞</span> Contact Support
                </div>
                <div className={`${styles.floatCard} ${styles.floatCard4}`}>
                  <span>💡</span> Try Searching
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
```

### 💡 Key Adaptations Made:
1. **Repurposed Card Component**: The `styles.loginCard` is reused as an "Action Card" to maintain the exact same shadow, border-radius, and header styling (`cardHeader`, `cardIcon`, `cardTitle`), ensuring perfect visual continuity.
2. **Bootstrap-First Actions**: Used `d-grid gap-3` for stacked, full-width buttons on mobile that remain clean and accessible, leveraging native Bootstrap button variants.
3. **Contextual Floating Cards**: Adapted the 4-card floating rule to provide helpful, actionable hints specific to a 404 state, maintaining the playful yet professional tone.
4. **Client Component**: Added `'use client'` and `useRouter` to enable the native "Go Back" browser history functionality, enhancing UX. 

*Note: Ensure you have a `/shape/404.svg` asset in your public directory. If not, you can temporarily swap it with `/shape/learner.svg` or any placeholder illustration until the specific asset is created.*