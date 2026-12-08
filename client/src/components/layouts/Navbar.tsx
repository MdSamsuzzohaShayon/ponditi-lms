'use client'

import { memo, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import s from '@/styles/Navbar.module.scss';
import { BrandLogo } from "@/components/icons"; // Adjust path as needed

// Adjust this import to match your actual user context/hook location
import { useUser } from "@/lib/UserContent";
import axios from "@/config/axios";
import { navLinks } from "@/utils/staticData";

const Navbar = memo(() => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const user = useUser();
  const pathname = usePathname();
  

  const handleLogout = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    try {

      const response = await axios.post('/user/logout');

      if (response.status === 204) {
        window.localStorage.removeItem('user');
        window.location.reload();
      }
    } catch (error: unknown) {
      console.error('Admin Login Error:', error);
    } 
  };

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



  const isActive = (href: string) => pathname === href;
  const isAuthenticated = !!user;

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
                <button className="btn btn-sm btn-outline-danger rounded-pill px-3" type="button" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/user/login" className={`btn btn--primary`}>
                  Log In
                </Link>
                <Link href="/user/register" className={`btn btn--secondary`}>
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