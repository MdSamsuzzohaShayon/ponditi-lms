'use client'

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { toggleLoading } from '@/redux/reducers/elementsSlice';
import { fetchAllClassTypes } from '@/redux/reducers/classtypeReducer';
import { fetchAllSubjects } from '@/redux/reducers/subjectReducer';
import { fetchAllTuitionms } from '@/redux/reducers/tuitionmReducer';
import { resetSendOTP, resetVerifyCode, resetRegisterableUser } from '@/redux/reducers/userReducer';
import SendCode from '@/components/register/SendCode';
import VerifyCode from '@/components/register/VerifyCode';
import MessageList from '@/components/elements/MessageList';
import Loader from '@/components/elements/Loader';
import DotsGrid from '@/components/svg/DotsGrid';
import CircleRing from '@/components/svg/CircleRing';
import styles from '@/styles/Auth.module.scss';
import Image from 'next/image';

function RegisterPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const userSendVerifyStep = useAppSelector((state) => state.user.userSendVerifyStep);
  const authUserInfo = useAppSelector((state) => state.user.authUserInfo);
  const isLoading = useAppSelector((state) => state.elements.isLoading);

  const renderForm = () => {
    switch (userSendVerifyStep) {
      case 'VERIFY_CODE':
        return <VerifyCode />;
      default:
        return <SendCode styles={styles} />;
    }
  };

  useEffect(() => {
    dispatch(resetSendOTP());
    dispatch(resetVerifyCode());
    dispatch(resetRegisterableUser());
    dispatch(toggleLoading(false));

    Promise.all([
      dispatch(fetchAllClassTypes(null)),
      dispatch(fetchAllSubjects(null)),
      dispatch(fetchAllTuitionms(null)),
    ]);

  }, [dispatch]);

  useEffect(() => {
    if (authUserInfo?.id) {
      router.push('/user/dashboard');
    }
  }, [authUserInfo, router]);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <main>
      <section className={`py-5 ${styles.hero}`}>
        {/* Ambient orbs — matching admin login / user login / landing */}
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

            {/* ── LEFT COLUMN: Form ── */}
            <div className="col-12 col-lg-6">
              <div className={styles.badge}>🚀 Join Ponditil Community</div>

              <h1 className={styles.headline}>
                Create Your{" "}
                <span className={styles.highlight}>Account</span>
                <br />Start Your Learning Journey
              </h1>

              <p className={styles.subtext}>
                Join thousands of students and tutors across Bangladesh.
                Get verified in minutes and start learning today.
              </p>

              {/* Form Card — same structural shell as Admin / User login */}
              <div className={`${styles.formCard} shadow-lg`}>
                <div className={styles.cardHeader}>
                  <div className={styles.cardIcon}>📝</div>
                  <h2 className={styles.cardTitle}>Create Account</h2>
                </div>

                <MessageList />
                {renderForm()}

                {/* Footer links — same bullet-separator pattern as Admin/Login */}
                <div className={styles.adminLinks}>
                  <span className={styles.footerText}>Already have an account?</span>
                  <Link href="/user/login" className={styles.adminLink}>
                    Sign In
                  </Link>
                  <span className={styles.separator}>•</span>
                  <Link href="/" className={styles.adminLink}>
                    Back to Main Site
                  </Link>
                </div>
              </div>

              {/* Trust badges — same wrapper, same 3-count */}
              <div className={`d-flex gap-3 mt-4 flex-wrap ${styles.trustRow}`}>
                <span className={styles.trustBadge}>✅ 1000+ Happy Students</span>
                <span className={styles.trustBadge}>⭐ Verified Tutors</span>
                <span className={styles.trustBadge}>🔒 Secure Registration</span>
              </div>
            </div>

            {/* ── RIGHT COLUMN: Illustration ── */}
            <div className={`col-lg-6 d-none d-lg-flex justify-content-center ${styles.illustrationWrap}`}>
              <div className={styles.illustrationCard}>
                <Image
                  width={400}
                  height={300}
                  src="/shape/learner.svg"
                  alt="Registration illustration"
                  className={styles.illustration}
                />
                {/* Floating stats — 4-card rule from the system */}
                <div className={`${styles.floatCard} ${styles.floatCard1}`}>
                  <span>📱</span> 2-Step Verification
                </div>
                <div className={`${styles.floatCard} ${styles.floatCard2}`}>
                  <span>🔐</span> 100% Secure
                </div>
                <div className={`${styles.floatCard} ${styles.floatCard3}`}>
                  <span>🎓</span> 1000+ Enrolled
                </div>
                <div className={`${styles.floatCard} ${styles.floatCard4}`}>
                  <span>⚡</span> 2-Min Setup
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}

export default RegisterPage;