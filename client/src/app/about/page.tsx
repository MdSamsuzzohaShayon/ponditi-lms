'use client'

import React from 'react';
import Link from 'next/link';
import s from '@/styles/AboutPage.module.scss';
import DotsGrid from '@/components/svg/DotsGrid';
import CircleRing from '@/components/svg/CircleRing';
import StarBurst from '@/components/svg/StarBurst';
import WaveLine from '@/components/svg/WaveLine';

// Placeholder Icons (Replace with your actual icon components)
const HeartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
);
const TargetIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
);
const LightbulbIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-1 1.5-2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path></svg>
);
const UsersIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
);

export default function AboutPage() {
  return (
    <main className={s.aboutPage}>
      
      {/* ── HERO SECTION ── */}
      <section className={s.heroSection}>
        <div className={s.ambientOrb1} aria-hidden="true" />
        <div className={s.ambientOrb2} aria-hidden="true" />
        
        {/* Floating Decorations */}
        <div className={`${s.deco} ${s.decoDots}`} aria-hidden="true">
          <DotsGrid color="#4A3D8F" cols={6} rows={6} />
        </div>
        <div className={`${s.deco} ${s.decoRing}`} aria-hidden="true">
          <CircleRing size={100} color="#3EC878" strokeWidth={2} dashed />
        </div>

        <div className="container-xl px-4 px-lg-5">
          <div className="row align-items-center g-5 min-vh-75" style={{ minHeight: '80vh' }}>
            
            {/* Left: Content */}
            <div className="col-12 col-lg-6">
              <div className={`${s.badge} fadeUp d1`}>👋 WHO WE ARE</div>
              <h1 className={`${s.headline} fadeUp d2`}>
                Empowering Minds, <br />
                <span className="text-gradient">Shaping Futures</span>
              </h1>
              <p className={`${s.subtext} fadeUp d3`}>
                Ponditi was born from a simple belief: everyone deserves access to personalized, 
                high-quality education. We bridge the gap between passionate educators and 
                eager learners, creating a community where growth knows no bounds.
              </p>
              <div className="d-flex gap-3 flex-wrap fadeUp d4">
                <Link href="/courses" className="btn btn-primary rounded-pill px-4 py-3 fw-bold shadow-sm">
                  Explore Courses
                </Link>
                <Link href="/contact" className="btn btn-outline-primary rounded-pill px-4 py-3 fw-bold">
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Right: Illustration / Image */}
            <div className="col-12 col-lg-6 position-relative d-none d-lg-block">
              <div className={s.imageWrapper}>
                <img 
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&auto=format&fit=crop&q=85" 
                  alt="Students collaborating" 
                  className={s.heroImage}
                  loading="eager"
                />
                {/* Floating Stats Cards */}
                <div className={`${s.floatCard} ${s.floatCard1}`}>
                  <span className="fs-4">🎯</span>
                  <div>
                    <div className="fw-bold text-dark">98%</div>
                    <div className="small text-muted">Success Rate</div>
                  </div>
                </div>
                <div className={`${s.floatCard} ${s.floatCard2}`}>
                  <span className="fs-4">🌍</span>
                  <div>
                    <div className="fw-bold text-dark">15+</div>
                    <div className="small text-muted">Countries Reached</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── MISSION & VISION SECTION ── */}
      <section className={s.missionSection}>
        <div className="container-xl px-4 px-lg-5">
          <div className="row g-4">
            {/* Mission Card */}
            <div className="col-12 col-lg-6">
              <div className={`${s.mvCard} fadeUp d1`}>
                <div className={s.mvIconBox}>
                  <TargetIcon />
                </div>
                <h3 className={s.mvTitle}>Our Mission</h3>
                <p className={s.mvText}>
                  To democratize education by providing an intuitive, supportive, and 
                  technologically advanced platform that connects students with world-class 
                  tutors, fostering lifelong learning and academic excellence.
                </p>
              </div>
            </div>
            {/* Vision Card */}
            <div className="col-12 col-lg-6">
              <div className={`${s.mvCard} fadeUp d2`}>
                <div className={s.mvIconBox}>
                  <LightbulbIcon />
                </div>
                <h3 className={s.mvTitle}>Our Vision</h3>
                <p className={s.mvText}>
                  To become the global standard for personalized online learning, where 
                  geographical boundaries no longer limit a student's potential, and every 
                  learner has the tools they need to thrive in the modern world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CORE VALUES SECTION ── */}
      <section className={s.valuesSection}>
        <div className="container-xl px-4 px-lg-5">
          <div className="text-center mb-5">
            <span className={s.sectionBadge}>OUR FOUNDATION</span>
            <h2 className={s.sectionTitle}>Core <span className="text-gradient">Values</span></h2>
            <p className={s.sectionSubtitle}>The principles that guide every decision we make and every feature we build.</p>
          </div>

          <div className="row g-4">
            {[
              { icon: <HeartIcon />, title: 'Empathy First', desc: 'We understand the unique challenges of every learner and tailor our support accordingly.' },
              { icon: <TargetIcon />, title: 'Relentless Excellence', desc: 'We hold ourselves to the highest standards of teaching quality and platform reliability.' },
              { icon: <LightbulbIcon />, title: 'Continuous Innovation', desc: 'We constantly evolve our technology to provide cutting-edge learning experiences.' },
              { icon: <UsersIcon />, title: 'Community Driven', desc: 'We believe learning is a collaborative journey, not a solitary destination.' }
            ].map((value, index) => (
              <div key={index} className="col-12 col-md-6 col-lg-3">
                <div className={`${s.valueCard} fadeUp`} style={{ animationDelay: `${0.1 * (index + 1)}s` }}>
                  <div className={s.valueIcon}>{value.icon}</div>
                  <h5 className={s.valueTitle}>{value.title}</h5>
                  <p className={s.valueDesc}>{value.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── IMPACT STATS BANNER ── */}
      <section className={s.statsBanner}>
        <div className="container-xl px-4 px-lg-5">
          <div className="row g-4 text-center">
            {[
              { number: '15K+', label: 'Active Students' },
              { number: '480+', label: 'Expert Courses' },
              { number: '98%', label: 'Success Rate' },
              { number: '24/7', label: 'Dedicated Support' }
            ].map((stat, index) => (
              <div key={index} className="col-6 col-lg-3">
                <div className={s.statItem}>
                  <div className={s.statNumber}>{stat.number}</div>
                  <div className={s.statLabel}>{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Decorative background elements */}
        <div className={s.statsDeco1} aria-hidden="true"><StarBurst size={60} color="rgba(255,255,255,0.1)" /></div>
        <div className={s.statsDeco2} aria-hidden="true"><WaveLine color="rgba(255,255,255,0.1)" /></div>
      </section>

      {/* ── CTA SECTION ── */}
      <section className={s.ctaSection}>
        <div className="container-xl px-4 px-lg-5">
          <div className={s.ctaBanner}>
            <div className="row align-items-center">
              <div className="col-lg-8">
                <h3 className={s.ctaTitle}>Ready to Start Your Learning Journey?</h3>
                <p className={s.ctaText}>Join thousands of students who are already transforming their futures with Ponditi.</p>
              </div>
              <div className="col-lg-4 text-lg-end mt-4 mt-lg-0">
                <Link href="/user/register" className={s.ctaButton}>
                  Get Started Now
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth={2}>
                    <line x1={3} y1={9} x2={15} y2={9} />
                    <polyline points="11,5 15,9 11,13" />
                  </svg>
                </Link>
              </div>
            </div>
            <div className={s.ctaDeco1} aria-hidden="true">
              <StarBurst size={40} color="rgba(255,255,255,0.2)" />
            </div>
            <div className={s.ctaDeco2} aria-hidden="true">
              <CircleRing size={80} color="rgba(255,255,255,0.1)" dashed />
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}