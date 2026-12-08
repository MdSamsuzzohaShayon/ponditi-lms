import Link from 'next/link';
import DotsGrid from '@/components/svg/DotsGrid';
import CircleRing from '@/components/svg/CircleRing';
import styles from '@/styles/Auth.module.scss'; // Reusing the established design system

export default function NotFound() {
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
                    <Link 
                      href="/"
                      className="btn btn-outline-secondary"
                    >
                      ← Go Back
                    </Link>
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