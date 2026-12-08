Here is my navbar component:

```
'use client'

import { memo, useMemo, useState, useEffect } from "react";
import s from '@/styles/Navbar.module.scss';
import { BrandLogo } from "@/components/icons";
import { useUser } from "@/lib/UserContent";

// ─────────────────────────────────────────────
//  NAVBAR COMPONENT
// ─────────────────────────────────────────────



const Navbar = memo(() => {

  const [scrolled, setScrolled] = useState<boolean>(false);

  const user = useUser();

  console.log("Navbar user:", user);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = useMemo(() => [
    { label: "Home", chevron: "▲", active: true },
    { label: "About", chevron: null, active: false },
    { label: "Courses", chevron: "▾", active: false },
    { label: "Blog", chevron: "▾", active: false },
    { label: "Contact", chevron: null, active: false },
  ], []);

  return (
    <nav className={`${s.navbar} ${scrolled ? s.navScrolled : ""}`}>
      <div className="container-xl px-4 px-lg-5">
        <div className="d-flex align-items-center justify-content-between">
          <a href="#" className={`d-flex align-items-center gap-2 text-decoration-none ${s.navBrand}`}>
            <BrandLogo />
            <span>Ponditi</span>
          </a>

          <ul className={`d-none d-lg-flex align-items-center list-unstyled mb-0 ${s.navLinks}`}>
            {navLinks.map(({ label, chevron, active }) => (
              <li key={label}>
                <a href="#" className={`${s.navLink} ${active ? s.navLinkActive : ""} d-flex align-items-center gap-1`}>
                  {label}{chevron && <span className={s.chevron}>{chevron}</span>}
                </a>
              </li>
            ))}
          </ul>

          <div className="d-flex align-items-center gap-3">
            <img src="https://randomuser.me/api/portraits/men/52.jpg" alt="User" className={s.navAvatar} loading="lazy" />
            <div className={`${s.menuLines} d-lg-none`}><span /><span /></div>
            <a href="#" className={`d-none d-md-flex align-items-center gap-2 text-decoration-none ${s.navReg}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="15" y2="18" />
              </svg>
              Student Registration
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
});

Navbar.displayName = 'Navbar';

export default Navbar;

```

Hade is Navbar.module.scss file:

```
@use './abstracts/_variables' as *;



// ═══════════════════════════════════════════════
//  NAVBAR
// ═══════════════════════════════════════════════
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1000;
  padding: 18px 0;
  transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.navScrolled {
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  box-shadow: 0 2px 32px rgba(74, 61, 143, 0.1);
  padding: 10px 0;
  border-bottom: 1px solid rgba(74, 61, 143, 0.06);
}

.navBrand {
  font-family: 'Playfair Display', serif;
  font-weight: 900;
  font-size: 1.35rem;
  color: $dark !important;
  text-decoration: none;
  letter-spacing: -0.3px;
}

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
}

.chevron {
  font-size: 9px;
  opacity: 0.6;
}

.navAvatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  border: 2.5px solid $green;
  box-shadow: 0 2px 12px rgba(62, 200, 120, 0.3);
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: scale(1.08);
    box-shadow: 0 4px 18px rgba(62, 200, 120, 0.45);
  }
}

.menuLines {
  display: flex;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
  padding: 4px;

  span {
    display: block;
    width: 22px;
    height: 2.5px;
    background: $purple;
    border-radius: 2px;
    transition: 0.3s;

    &:last-child { width: 15px; }
  }

  &:hover span { background: $green; }
}

.navReg {
  font-size: 13px;
  font-weight: 700;
  color: $purple !important;
  text-decoration: none;
  padding: 9px 18px;
  border-radius: 12px;
  border: 1.5px solid rgba(74, 61, 143, 0.2);
  background: white;
  transition: all 0.25s;
  letter-spacing: 0.2px;

  &:hover {
    background: $purple;
    color: white !important;
    border-color: $purple;
    box-shadow: 0 6px 20px rgba(74, 61, 143, 0.3);
    transform: translateY(-1px);
  }
}
```

user type:

```
export interface IAuthTokenPayload extends Pick<ICustomer, 'id' | 'email' | 'role' | 'name'> { }

Or 

null
```

based on user,  show login, register, dashboard, etc button. 
Make the component very responsive and interactive.
Use bootstrap classes as much as possible