Here is the fully revamped, highly responsive, and interactive `Navbar` component. It dynamically adapts to the user's authentication state, uses Bootstrap utility classes extensively for layout, and strictly adheres to the **Ponditi Design System** (colors, typography, shadows, and animations).

### 1. Updated `Navbar.tsx` Component

```tsx
'use client'

import { memo, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import s from '@/styles/Navbar.module.scss';
import { BrandLogo } from "@/components/icons"; // Adjust path as needed

// Adjust this import to match your actual user context/hook location
import { useUser } from "@/lib/UserContent"; 
import type { IAuthTokenPayload } from "@/types"; // Adjust path as needed

const Navbar = memo(() => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  
  const user = useUser() as IAuthTokenPayload | null;
  const pathname = usePathname();
  const isAuthenticated = !!user;

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Courses", href: "/courses" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <nav className={`${s.navbar} ${scrolled ? s.navScrolled : ""}`}>
      <div className="container-xl px-4 px-lg-5">
        <div className="d-flex align-items-center justify-content-between" style={{ minHeight: "80px" }}>
          
          {/* ── BRAND ── */}
          <Link href="/" className={`d-flex align-items-center gap-2 text-decoration-none ${s.navBrand}`}>
            <BrandLogo />
            <span>Ponditi</span>
          </Link>

          {/* ── DESKTOP LINKS ── */}
          <ul className="d-none d-lg-flex align-items-center list-unstyled mb-0 gap-1">
            {navLinks.map(({ label, href }) => (
              <li key={label}>
                <Link 
                  href={href} 
                  className={`${s.navLink} ${isActive(href) ? s.navLinkActive : ""} d-flex align-items-center gap-1`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* ── DESKTOP AUTH ACTIONS ── */}
          <div className="d-none d-lg-flex align-items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link href="/user/dashboard" className={`text-decoration-none ${s.dashboardLink}`}>
                  Dashboard
                </Link>
                <div className="d-flex align-items-center gap-2 px-3 py-2 rounded-pill bg-light border border-light-subtle">
                  <div className={s.userAvatar}>
                    {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                  </div>
                  <span className={`fw-semibold text-dark small d-none d-xl-inline`}>
                    {user.name || "User"}
                  </span>
                </div>
                <button className="btn btn-sm btn-outline-danger rounded-pill px-3">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/user/login" className={`btn btn-outline-primary rounded-pill px-4 fw-semibold`}>
                  Log In
                </Link>
                <Link href="/user/register" className={`btn btn-primary rounded-pill px-4 fw-semibold shadow-sm`}>
                  Register
                </Link>
              </>
            )}
          </div>

          {/* ── MOBILE TOGGLE ── */}
          <button 
            className={`d-lg-none btn btn-link text-dark p-2 ${s.mobileToggle}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
          >
            <div className={`${s.hamburger} ${mobileMenuOpen ? s.open : ""}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </div>
      </div>

      {/* ── MOBILE MENU DROPDOWN ── */}
      <div className={`${s.mobileMenu} ${mobileMenuOpen ? s.open : ""}`}>
        <div className="container-xl px-4 px-lg-5 py-4">
          <ul className="list-unstyled mb-4">
            {navLinks.map(({ label, href }) => (
              <li key={label} className="mb-2">
                <Link 
                  href={href} 
                  className={`d-block py-3 px-3 rounded-3 text-decoration-none fw-semibold ${isActive(href) ? s.mobileLinkActive : "text-dark"}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          
          <div className="d-grid gap-3 pt-3 border-top">
            {isAuthenticated ? (
              <>
                <div className="d-flex align-items-center gap-3 mb-2">
                  <div className={`${s.userAvatar} ${s.userAvatarLg}`}>
                    {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                  </div>
                  <div>
                    <div className="fw-bold text-dark">{user.name || "User"}</div>
                    <div className="small text-muted">{user.email || "user@example.com"}</div>
                  </div>
                </div>
                <Link href="/user/dashboard" className="btn btn-primary rounded-pill py-3 fw-bold">
                  Go to Dashboard
                </Link>
                <button className="btn btn-outline-danger rounded-pill py-3 fw-semibold">
                  Log Out
                </button>
              </>
            ) : (
              <>
                <Link href="/user/login" className="btn btn-outline-primary rounded-pill py-3 fw-bold">
                  Log In
                </Link>
                <Link href="/user/register" className="btn btn-primary rounded-pill py-3 fw-bold shadow-sm">
                  Student Registration
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
});

Navbar.displayName = 'Navbar';
export default Navbar;
```

---

### 2. Updated `Navbar.module.scss`

This SCSS file ensures the navbar perfectly matches the Ponditi design system, including the scroll transition, hover effects, gradient buttons, and the smooth mobile menu animation.

```scss
@use './abstracts/_variables' as *;
@use './abstracts/_keyframes' as *; // Ensure this points to your keyframes file

// ═══════════════════════════════════════════════
//  NAVBAR BASE
// ═══════════════════════════════════════════════
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1000;
  padding: 18px 0;
  transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
  background: transparent;

  &.navScrolled {
    background: rgba(255, 255, 255, 0.94);
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    box-shadow: 0 2px 32px rgba(74, 61, 143, 0.1);
    padding: 10px 0;
    border-bottom: 1px solid rgba(74, 61, 143, 0.06);
  }
}

// ═══════════════════════════════════════════════
//  BRAND
// ═══════════════════════════════════════════════
.navBrand {
  font-family: 'Playfair Display', serif;
  font-weight: 900;
  font-size: 1.35rem;
  color: $dark !important;
  text-decoration: none;
  letter-spacing: -0.3px;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.02);
  }
}

// ═══════════════════════════════════════════════
//  DESKTOP LINKS
// ═══════════════════════════════════════════════
.navLinks { gap: 4px; }

.navLink {
  font-size: 14px;
  font-weight: 500;
  color: $mid !important;
  text-decoration: none;
  padding: 7px 14px;
  border-radius: 10px;
  transition: color 0.2s, background 0.2s;
  letter-spacing: 0.1px;

  &:hover {
    color: $purple !important;
    background: $purple-pale;
  }
}

.navLinkActive {
  color: $purple !important;
  font-weight: 700;
  background: $purple-pale;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: 2px;
    left: 50%;
    transform: translateX(-50%);
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: $green;
  }
}

// ═══════════════════════════════════════════════
//  DESKTOP AUTH
// ═══════════════════════════════════════════════
.dashboardLink {
  font-size: 14px;
  font-weight: 600;
  color: $dark !important;
  text-decoration: none;
  padding: 7px 14px;
  border-radius: 10px;
  transition: color 0.2s, background 0.2s;

  &:hover {
    color: $purple !important;
    background: $purple-pale;
  }
}

.userAvatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, $purple, $green);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 0.9rem;
  flex-shrink: 0;
  box-shadow: 0 2px 12px rgba(74, 61, 143, 0.2);
}

.userAvatarLg {
  width: 48px;
  height: 48px;
  font-size: 1.2rem;
}

// Bootstrap button overrides for navbar to match design system
.btn-primary {
  background: linear-gradient(135deg, $purple 0%, $purple-light 100%);
  border: none;
  color: white !important;
  transition: all 0.25s ease;

  &:hover {
    background: linear-gradient(135deg, $purple-light 0%, $purple 100%);
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(74, 61, 143, 0.3);
  }
}

.btn-outline-primary {
  border: 2px solid $purple;
  color: $purple !important;
  background: transparent;
  transition: all 0.25s ease;

  &:hover {
    background: $purple;
    color: white !important;
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(74, 61, 143, 0.2);
  }
}

.btn-outline-danger {
  border: 2px solid #dc3545;
  color: #dc3545 !important;
  background: transparent;
  transition: all 0.25s ease;

  &:hover {
    background: #dc3545;
    color: white !important;
    transform: translateY(-2px);
  }
}

// ═══════════════════════════════════════════════
//  MOBILE TOGGLE (Hamburger)
// ═══════════════════════════════════════════════
.mobileToggle {
  &:focus {
    box-shadow: none;
  }
}

.hamburger {
  width: 24px;
  height: 18px;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: all 0.3s ease;

  span {
    display: block;
    width: 100%;
    height: 2.5px;
    background: $purple;
    border-radius: 2px;
    transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
    transform-origin: center;
  }

  &.open {
    span:nth-child(1) {
      transform: translateY(7.5px) rotate(45deg);
      background: $green;
    }
    span:nth-child(2) {
      opacity: 0;
      transform: scaleX(0);
    }
    span:nth-child(3) {
      transform: translateY(-7.5px) rotate(-45deg);
      background: $green;
    }
  }
}

// ═══════════════════════════════════════════════
//  MOBILE MENU
// ═══════════════════════════════════════════════
.mobileMenu {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(16px);
  border-top: 1px solid rgba(74, 61, 143, 0.08);
  box-shadow: 0 20px 40px rgba(74, 61, 143, 0.1);
  max-height: 0;
  overflow: hidden;
  opacity: 0;
  transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
  z-index: 999;

  &.open {
    max-height: 85vh; // Allow scrolling if content is tall
    opacity: 1;
    overflow-y: auto;
    animation: fadeUp 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
}

.mobileLinkActive {
  color: $purple !important;
  background: $purple-pale;
  border-left: 4px solid $green;
}

// ═══════════════════════════════════════════════
//  RESPONSIVE ADJUSTMENTS
// ═══════════════════════════════════════════════
@media (max-width: 991px) {
  .navbar {
    background: rgba(255, 255, 255, 0.94);
    backdrop-filter: blur(20px) saturate(180%);
    box-shadow: 0 2px 32px rgba(74, 61, 143, 0.1);
    padding: 10px 0;
  }
}
```

---

### 💡 Key Improvements & Design System Alignment:

1. **Dynamic Auth State**: 
   - Checks `!!user` to determine if the user is logged in.
   - **Guest**: Shows clean "Log In" (outline) and "Register" (gradient primary) buttons.
   - **Authenticated**: Shows a "Dashboard" text link, a sleek gradient-colored circular avatar with the user's initial, their name (on larger screens), and a "Logout" button.
2. **Active State Tracking**: Uses `usePathname()` to automatically highlight the current page with a purple background pill and a subtle green dot indicator (`::after`), replacing the hardcoded `chevron: "▲"`.
3. **Premium Scroll Effect**: The navbar starts transparent but gains a frosted-glass effect (`backdrop-filter: blur(20px)`), white background, and soft purple shadow when scrolled past `10px`.
4. **Mobile-First Hamburger**: Replaced the basic 2-line icon with a smooth, 3-line animated hamburger that transforms into an "X" with green accent colors when the mobile menu is open.
5. **Mobile Menu Animation**: Uses the design system's `fadeUp` keyframe combined with `max-height` transitions for a buttery-smooth slide-down effect, complete with stacked, full-width buttons for easy thumb tapping.
6. **Bootstrap Integration**: Heavily utilizes `container-xl`, `d-flex`, `gap-*`, `rounded-pill`, `shadow-sm`, and `btn` classes to ensure structural reliability while SCSS handles the premium visual polish.

*Note: Ensure your `useUser` hook and `IAuthTokenPayload` type are imported from the correct paths in your project structure.*