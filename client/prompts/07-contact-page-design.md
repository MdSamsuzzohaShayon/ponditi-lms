Here is my DESIGN_SYSTEM.md file:

```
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


```


Please analyze and extract the complete design system of this page in detail, including layout structure, spacing rules, typography hierarchy, color palette, component styles, and overall visual language.

Treat this as a reusable design reference system. The goal is to replicate the same design consistency across future pages while maintaining the same look, feel, and interaction patterns.

When I later provide a page requirement, you should rebuild it using the same design system, ensuring consistency in layout, styling, and component behavior.

If I provide content, use it as the primary data source. If no content is provided, generate realistic placeholder (dummy) content that matches the context and tone of the design.





And create a beautiful contact page. 
Here is my previous contact page:

```
'use client'

import React, { useState } from 'react';
import Link from 'next/link';
import styles from '@/styles/Contact.module.scss';

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    // Reset form after submission
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  // Contact information
  const contactInfo = [
    {
      icon: "📍",
      title: "Visit Us",
      details: ["House 12, Road 5", "Block A, Banani", "Dhaka - 1213, Bangladesh"]
    },
    {
      icon: "📞",
      title: "Call Us",
      details: ["+880 1234-567890", "+880 1987-654321", "24/7 Support Available"]
    },
    {
      icon: "✉️",
      title: "Email Us",
      details: ["info@ponditi.com", "support@ponditi.com", "careers@ponditi.com"]
    },
    {
      icon: "🕐",
      title: "Working Hours",
      details: ["Sat - Thu: 9:00 AM - 8:00 PM", "Friday: 2:00 PM - 8:00 PM", "24/7 Online Support"]
    }
  ];

  // Support team
  const supportTeam = [
    {
      name: "Rafiq Ahmed",
      role: "Customer Support Lead",
      avatar: "/team/rafiq.jpg",
      email: "rafiq@ponditi.com",
      response: "Usually responds in 5min"
    },
    {
      name: "Fatima Begum",
      role: "Technical Support",
      avatar: "/team/fatima.jpg",
      email: "fatima@ponditi.com",
      response: "Usually responds in 10min"
    },
    {
      name: "Hasan Mahmud",
      role: "Tutor Support",
      avatar: "/team/hasan.jpg",
      email: "hasan@ponditi.com",
      response: "Usually responds in 15min"
    }
  ];

  return (
    <main>
      <section className={`py-5 ${styles.hero}`}>
        {/* Decorative blobs - EXACT same as MainPage */}
        <span className={styles.blob1} aria-hidden="true" />
        <span className={styles.blob2} aria-hidden="true" />
        <span className={styles.gridOverlay} aria-hidden="true" />

        <div className="container position-relative">
          <div className="row align-items-center g-5">
            
            {/* ── LEFT COLUMN: Contact Info ── */}
            <div className="col-12 col-lg-6">
              <div className={styles.badge}>📞 Get in Touch</div>

              <h1 className={styles.headline}>
                We'd Love to{" "}
                <span className={styles.highlight}>Hear</span>
                <br />From You
              </h1>

              <p className={styles.subtext}>
                Have questions about our platform? Need help finding a tutor? 
                Our support team is here to help you 24/7.
              </p>

              {/* Contact Info Cards Grid */}
              <div className={styles.infoGrid}>
                {contactInfo.map((info, index) => (
                  <div key={index} className={styles.infoCard}>
                    <div className={styles.infoIcon}>{info.icon}</div>
                    <div className={styles.infoContent}>
                      <h3>{info.title}</h3>
                      {info.details.map((detail, i) => (
                        <p key={i}>{detail}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className={styles.socialSection}>
                <h4>Follow Us</h4>
                <div className={styles.socialLinks}>
                  <a href="#" className={styles.socialLink}>
                    <img src="/icons/fb.svg" alt="Facebook" />
                  </a>
                  <a href="#" className={styles.socialLink}>
                    <img src="/icons/twitter.svg" alt="Twitter" />
                  </a>
                  <a href="#" className={styles.socialLink}>
                    <img src="/icons/linkedin.svg" alt="LinkedIn" />
                  </a>
                  <a href="#" className={styles.socialLink}>
                    <img src="/icons/instagram.svg" alt="Instagram" />
                  </a>
                </div>
              </div>
            </div>

            {/* ── RIGHT COLUMN: Contact Form ── */}
            <div className={`col-lg-6 ${styles.formColumn}`}>
              <div className={`${styles.formCard} shadow-lg`}>
                <h2 className={styles.formTitle}>Send us a Message</h2>
                <p className={styles.formSubtitle}>
                  Fill out the form below and we'll get back to you within 24 hours
                </p>

                {isSubmitted ? (
                  <div className={styles.successMessage}>
                    <span className={styles.successIcon}>✓</span>
                    <h3>Message Sent Successfully!</h3>
                    <p>Thank you for contacting us. We'll respond within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="row g-4">
                      <div className="col-md-6">
                        <label htmlFor="name" className={styles.label}>
                          👤 Full Name
                        </label>
                        <input
                          type="text"
                          className={`form-control ${styles.input}`}
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="email" className={styles.label}>
                          📧 Email Address
                        </label>
                        <input
                          type="email"
                          className={`form-control ${styles.input}`}
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="phone" className={styles.label}>
                          📱 Phone Number
                        </label>
                        <input
                          type="tel"
                          className={`form-control ${styles.input}`}
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="017XXXXXXXX"
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="subject" className={styles.label}>
                          📌 Subject
                        </label>
                        <select
                          className={`form-select ${styles.input}`}
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select a subject</option>
                          <option value="general">General Inquiry</option>
                          <option value="support">Technical Support</option>
                          <option value="tutor">Become a Tutor</option>
                          <option value="payment">Payment Issue</option>
                          <option value="feedback">Feedback</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div className="col-12">
                        <label htmlFor="message" className={styles.label}>
                          💬 Message
                        </label>
                        <textarea
                          className={`form-control ${styles.textarea}`}
                          id="message"
                          name="message"
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us how we can help you..."
                          required
                        />
                      </div>

                      <div className="col-12">
                        <div className={styles.formFooter}>
                          <p className={styles.privacyNote}>
                            By submitting, you agree to our{' '}
                            <Link href="/privacy">Privacy Policy</Link>
                          </p>
                          <button type="submit" className={`btn ${styles.submitBtn}`}>
                            Send Message →
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* ── Support Team Section ── */}
          <div className={`row mt-5 pt-5 ${styles.teamSection}`}>
            <div className="col-12 text-center">
              <div className={styles.teamBadge}>👥 Our Support Heroes</div>
              <h2 className={styles.teamTitle}>
                Meet Our <span className={styles.highlight}>Support Team</span>
              </h2>
              <p className={styles.teamSubtitle}>
                Friendly experts ready to help you 24/7
              </p>
            </div>

            {supportTeam.map((member, index) => (
              <div key={index} className="col-md-4">
                <div className={styles.teamCard}>
                  <div className={styles.teamAvatar}>
                    <img src={member.avatar} alt={member.name} />
                    <div className={styles.statusDot} />
                  </div>
                  <h3>{member.name}</h3>
                  <p className={styles.teamRole}>{member.role}</p>
                  <a href={`mailto:${member.email}`} className={styles.teamEmail}>
                    {member.email}
                  </a>
                  <p className={styles.teamResponse}>{member.response}</p>
                </div>
              </div>
            ))}
          </div>

          {/* ── Map Section ── */}
          <div className={`row mt-5 ${styles.mapSection}`}>
            <div className="col-12">
              <div className={styles.mapCard}>
                <div className={styles.mapPlaceholder}>
                  {/* Replace with actual Google Maps iframe */}
                  <div className={styles.mapOverlay}>
                    <img src="/shape/map-placeholder.svg" alt="Map" />
                    <div className={styles.mapLocation}>
                      <span className={styles.pin}>📍</span>
                      <p>Ponditil HQ, Banani, Dhaka</p>
                    </div>
                  </div>
                </div>
                <div className={styles.mapInfo}>
                  <h3>Visit Our Office</h3>
                  <p>We'd love to meet you in person!</p>
                  <Link href="https://maps.google.com" target="_blank" className={styles.mapBtn}>
                    Get Directions →
                  </Link>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}

export default ContactPage;
```