'use client'

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import {
  toggleLoading,
  resetSuccessMessageList,
  setNoValidate,
} from '@/redux/reducers/elementsSlice';
import { setLoginInfo, resetLoginInfo } from '@/redux/reducers/userReducer';
import axios from '@/config/axios';
import MessageList from '@/components/elements/MessageList';
import Loader from '@/components/elements/Loader';
import DotsGrid from '@/components/svg/DotsGrid';
import CircleRing from '@/components/svg/CircleRing';
import styles from '@/styles/Auth.module.scss';
import { useToast } from '@/lib/ToastProvider';

function LoginPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { addToast } = useToast();

  // Redux state
  const isLoading = useAppSelector((state) => state.elements.isLoading);
  const loginInfo = useAppSelector((state) => state.user.loginInfo);
  const authUserInfo = useAppSelector((state) => state.user.authUserInfo);
  const noValidate = useAppSelector((state) => state.elements.noValidate);

  let validationPassed = true;

  const inputChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setLoginInfo({ [e.target.name]: e.target.value }));
  };

  const loginHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setNoValidate(false));

    if (!validationPassed) return;

    try {
      dispatch(toggleLoading(true));

      const response = await axios.post('/user/login', loginInfo, {
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.status === 200) {
        addToast('Successfully logged in.', 'success');
        window.localStorage.setItem('user', JSON.stringify(response.data.user));
        router.push('/user/dashboard');
      }
      console.error('Login Response:', response);
    } catch (error: unknown) {
      console.error('Login Error:', error);
      addToast('Failed to login. Please try again.', 'error');
    } finally {
      dispatch(toggleLoading(false));
    }

  };

  // Field-level validation (design-system extension — see §4)
  const validatePhone = (phone: string) => {
    if (!phone || phone === '') {
      validationPassed = false;
      return (
        <p className={!noValidate ? styles.errorMessage : `${styles.errorMessage} d-none`}>
          Phone number cannot be empty
        </p>
      );
    }
    if (phone.length < 11) {
      validationPassed = false;
      return (
        <p className={!noValidate ? styles.errorMessage : `${styles.errorMessage} d-none`}>
          Please enter a valid 11-digit phone number
        </p>
      );
    }
    return null;
  };

  const validatePassword = (password: string) => {
    if (!password || password === '') {
      validationPassed = false;
      return (
        <p className={!noValidate ? styles.errorMessage : `${styles.errorMessage} d-none`}>
          Password cannot be empty
        </p>
      );
    }
    if (password.length < 6) {
      validationPassed = false;
      return (
        <p className={!noValidate ? styles.errorMessage : `${styles.errorMessage} d-none`}>
          Password must be at least 6 characters long
        </p>
      );
    }
    return null;
  };

  useEffect(() => {
    dispatch(setNoValidate(true));
    dispatch(toggleLoading(false));

    return () => {
      dispatch(resetSuccessMessageList());
      dispatch(resetLoginInfo());
    };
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

            {/* ── LEFT COLUMN: Login Form ── */}
            <div className="col-12 col-lg-6">
              <div className={styles.badge}>🔐 Welcome Back</div>

              <h1 className={styles.headline}>
                Sign In to{" "}
                <span className={styles.highlight}>Your Account</span>
              </h1>

              <p className={styles.subtext}>
                Access your dashboard, manage sessions, and connect with tutors or students.
              </p>

              {/* Login Form Card */}
              <div className={`${styles.loginCard} shadow-lg`}>
                <div className={styles.cardHeader}>
                  <div className={styles.cardIcon}>👤</div>
                  <h2 className={styles.cardTitle}>Member Login</h2>
                </div>

                <MessageList />

                <form onSubmit={loginHandler} noValidate={noValidate}>
                  <div className="row g-4">
                    {/* Phone / Email Field */}
                    <div className="col-12">
                      <label htmlFor="phone" className={styles.label}>
                        📱 Phone Number / Email
                      </label>
                      <input
                        type="text"
                        className={`form-control ${styles.input}`}
                        id="phone"
                        name="phone"
                        value={loginInfo.phone || ''}
                        onChange={inputChangeHandler}
                        placeholder="Enter your phone or email"
                        required
                      />
                      {loginInfo.phone && validatePhone(loginInfo.phone)}
                    </div>

                    {/* Password Field */}
                    <div className="col-12">
                      <label htmlFor="password" className={styles.label}>
                        🔒 Password
                      </label>
                      <input
                        type="password"
                        className={`form-control ${styles.input}`}
                        id="password"
                        name="password"
                        value={loginInfo.password || ''}
                        onChange={inputChangeHandler}
                        placeholder="Enter your password"
                        required
                      />
                      {loginInfo.password && validatePassword(loginInfo.password)}
                    </div>


                    {/* Submit Button */}
                    <div className="col-12">
                      <div className={styles.formFooter}>
                        <button type="submit" className={`btn btn-primary`}>
                          Sign In →
                        </button>
                      </div>
                    </div>
                  </div>
                </form>

                {/* Footer Links — same bullet-separator pattern as admin */}
                <div className={styles.adminLinks}>
                  <Link href="/user/passwordrecover" className={styles.adminLink}>
                    Forgot password?
                  </Link>
                  <span className={styles.separator}>•</span>
                  <Link href="/user/register" className={styles.adminLink}>
                    Create free account
                  </Link>
                  <span className={styles.separator}>•</span>
                  <Link href="/" className={styles.adminLink}>
                    Back to Main Site
                  </Link>
                </div>
              </div>

              {/* Trust badges — same wrapper, same 3-count */}
              <div className={`d-flex gap-3 mt-4 flex-wrap ${styles.trustRow}`}>
                <span className={styles.trustBadge}>✅ 1000+ Active Users</span>
                <span className={styles.trustBadge}>⭐ Secure Login</span>
                <span className={styles.trustBadge}>🔒 256-bit Encrypted</span>
              </div>
            </div>

            {/* ── RIGHT COLUMN: Illustration ── */}
            <div className={`col-lg-6 d-none d-lg-flex justify-content-center ${styles.illustrationWrap}`}>
              <div className={styles.illustrationCard}>
                <img
                  src="/shape/learner.svg"
                  alt="Login illustration"
                  className={styles.illustration}
                />
                {/* Floating stats — 4-card rule from the system */}
                <div className={`${styles.floatCard} ${styles.floatCard1}`}>
                  <span>🚀</span> 500+ Active Sessions
                </div>
                <div className={`${styles.floatCard} ${styles.floatCard2}`}>
                  <span>⭐</span> 4.8 Rating
                </div>
                <div className={`${styles.floatCard} ${styles.floatCard3}`}>
                  <span>⚡</span> Instant Access
                </div>
                <div className={`${styles.floatCard} ${styles.floatCard4}`}>
                  <span>👥</span> 1000+ Users
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}

export default LoginPage;