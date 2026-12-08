'use client';

// ─────────────────────────────────────────────
//  PONDITI · CONTACT PAGE
//  Rebuilt on the Ponditi Design System:
//  hero backdrop + ambient orbs + ghost word,
//  Badge → Title(+gradient) → Subtitle headers,
//  Playfair Display / Cabinet Grotesk pairing,
//  filterBar-style form card, instructorCard-style
//  team cards, fadeUp stagger motion.
// ─────────────────────────────────────────────

import React, { useState } from 'react';
import Link from 'next/link';
import s from '@/styles/Contact.module.scss';
import CircleRing from '@/components/svg/CircleRing';
import DotsGrid from '@/components/svg/DotsGrid';
import StarBurst from '@/components/svg/StarBurst';

// ── Inline icons (24px, currentColor — same idiom as components/icons) ──

const MapPinIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);

const MailIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const ClockIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2}>
    <line x1={3} y1={8} x2={13} y2={8} />
    <polyline points="9,4 13,8 9,12" />
  </svg>
);

// ── Data (content carried over from the previous contact page) ──

interface IContactInfo {
  icon: React.ReactNode;
  title: string;
  details: string[];
}

const contactInfo: IContactInfo[] = [
  {
    icon: <MapPinIcon />,
    title: 'Visit Us',
    details: ['House 12, Road 5', 'Block A, Banani', 'Dhaka - 1213, Bangladesh'],
  },
  {
    icon: <PhoneIcon />,
    title: 'Call Us',
    details: ['+880 1234-567890', '+880 1987-654321', '24/7 Support Available'],
  },
  {
    icon: <MailIcon />,
    title: 'Email Us',
    details: ['info@ponditi.com', 'support@ponditi.com', 'careers@ponditi.com'],
  },
  {
    icon: <ClockIcon />,
    title: 'Working Hours',
    details: ['Sat - Thu: 9:00 AM - 8:00 PM', 'Friday: 2:00 PM - 8:00 PM', '24/7 Online Support'],
  },
];

interface ISupportMember {
  name: string;
  role: string;
  avatar: string;
  email: string;
  response: string;
}

const supportTeam: ISupportMember[] = [
  {
    name: 'Rafiq Ahmed',
    role: 'Customer Support Lead',
    avatar: '/team/rafiq.jpg',
    email: 'rafiq@ponditi.com',
    response: 'Usually responds in 5min',
  },
  {
    name: 'Fatima Begum',
    role: 'Technical Support',
    avatar: '/team/fatima.jpg',
    email: 'fatima@ponditi.com',
    response: 'Usually responds in 10min',
  },
  {
    name: 'Hasan Mahmud',
    role: 'Tutor Support',
    avatar: '/team/hasan.jpg',
    email: 'hasan@ponditi.com',
    response: 'Usually responds in 15min',
  },
];

const subjectOptions = [
  { value: 'general', label: 'General Inquiry' },
  { value: 'support', label: 'Technical Support' },
  { value: 'tutor', label: 'Become a Tutor' },
  { value: 'payment', label: 'Payment Issue' },
  { value: 'feedback', label: 'Feedback' },
  { value: 'other', label: 'Other' },
];

// ── Page Component ────────────────────────────

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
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

  return (
    <main>
      {/* ═══ HERO: info column + form card ═══ */}
      <section className={s.hero}>
        <div className={s.ambientOrb1} aria-hidden="true" />
        <div className={s.ambientOrb2} aria-hidden="true" />
        <span className={s.bgWord} aria-hidden="true">contact</span>

        <div className={`${s.deco} ${s.decoRingTopRight}`} aria-hidden="true">
          <CircleRing size={80} color="#3EC878" strokeWidth={2} />
        </div>
        <div className={`${s.deco} ${s.decoRingLeft}`} aria-hidden="true">
          <CircleRing size={56} color="#4A3D8F" strokeWidth={2} dashed />
        </div>
        <div className={`${s.deco} ${s.decoDotsBottom}`} aria-hidden="true">
          <DotsGrid color="#3EC878" cols={7} rows={7} gap={15} />
        </div>
        <div className={`${s.deco} ${s.decoDotsTop}`} aria-hidden="true">
          <DotsGrid color="#4A3D8F" cols={5} rows={5} />
        </div>
        <div className={`${s.deco} ${s.decoStar}`} aria-hidden="true">
          <StarBurst size={30} color="rgba(62,200,120,0.65)" />
        </div>
        <div className={`${s.deco} ${s.decoSquare}`} aria-hidden="true">
          <StarBurst size={22} color="rgba(74,61,143,0.32)" />
        </div>

        <div className="container-xl px-4 px-lg-5 w-100" style={{ position: 'relative', zIndex: 4 }}>
          <div className="row align-items-start g-5">
            {/* ── LEFT COLUMN: Contact Info ── */}
            <div className="col-12 col-lg-6">
              <div className={s.heroContent}>
                <div className={`${s.badge} ${s.fadeUp}`}>Get in Touch</div>

                <h1 className={`${s.headline} ${s.fadeUp} ${s.d1}`}>
                  We&rsquo;d Love to <span className={s.highlight}>Hear</span>
                  <br />
                  From You
                </h1>

                <p className={`${s.subtext} ${s.fadeUp} ${s.d2}`}>
                  Have questions about our platform? Need help finding a tutor?
                  Our support team is here to help you 24/7.
                </p>

                {/* Contact Info Cards Grid */}
                <div className={`${s.infoGrid} ${s.fadeUp} ${s.d3}`}>
                  {contactInfo.map((info, index) => (
                    <div key={index} className={s.infoCard}>
                      <div className={s.infoIcon}>{info.icon}</div>
                      <h3>{info.title}</h3>
                      {info.details.map((detail, i) => (
                        <p key={i}>{detail}</p>
                      ))}
                    </div>
                  ))}
                </div>

                {/* Social Links */}
                <div className={`${s.socialSection} ${s.fadeUp} ${s.d4}`}>
                  <h4>Follow Us</h4>
                  <div className={s.socialLinks}>
                    <a href="#" className={s.socialLink} aria-label="Facebook">
                      <img src="/icons/fb.svg" alt="" />
                    </a>
                    <a href="#" className={s.socialLink} aria-label="Twitter">
                      <img src="/icons/twitter.svg" alt="" />
                    </a>
                    <a href="#" className={s.socialLink} aria-label="LinkedIn">
                      <img src="/icons/linkedin.svg" alt="" />
                    </a>
                    <a href="#" className={s.socialLink} aria-label="Instagram">
                      <img src="/icons/instagram.svg" alt="" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* ── RIGHT COLUMN: Contact Form ── */}
            <div className="col-12 col-lg-6">
              <div className={`${s.formCard} ${s.fadeUp} ${s.d2}`}>
                <h2 className={s.formTitle}>Send us a Message</h2>
                <p className={s.formSubtitle}>
                  Fill out the form below and we&rsquo;ll get back to you within 24 hours
                </p>

                {isSubmitted ? (
                  <div className={s.successMessage}>
                    <span className={s.successIcon}>✓</span>
                    <h3>Message Sent Successfully!</h3>
                    <p>Thank you for contacting us. We&rsquo;ll respond within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label htmlFor="name" className={s.label}>Full Name</label>
                        <input
                          type="text"
                          className={`form-control ${s.input}`}
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="email" className={s.label}>Email Address</label>
                        <input
                          type="email"
                          className={`form-control ${s.input}`}
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="phone" className={s.label}>Phone Number</label>
                        <input
                          type="tel"
                          className={`form-control ${s.input}`}
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="017XXXXXXXX"
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="subject" className={s.label}>Subject</label>
                        <select
                          className={`form-select ${s.input}`}
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select a subject</option>
                          {subjectOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="col-12">
                        <label htmlFor="message" className={s.label}>Message</label>
                        <textarea
                          className={`form-control ${s.input} ${s.textarea}`}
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
                        <div className={s.formFooter}>
                          <p className={s.privacyNote}>
                            By submitting, you agree to our{' '}
                            <Link href="/privacy">Privacy Policy</Link>
                          </p>
                          <button type="submit" className={s.submitBtn}>
                            Send Message
                            <ArrowRightIcon />
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* ═══ SUPPORT TEAM SECTION ═══ */}
          <div className={`row mt-5 pt-5 ${s.teamSection}`}>
            <div className="col-12 text-center mb-5">
              <span className={s.sectionBadge}>SUPPORT HEROES</span>
              <h2 className={s.sectionTitle}>
                Meet Our <span className={s.highlight}>Support Team</span>
              </h2>
              <p className={s.sectionSubtitle}>
                Friendly experts ready to help you 24/7
              </p>
            </div>

            {supportTeam.map((member, index) => (
              <div key={index} className="col-12 col-md-4">
                <div className={s.teamCard} style={{ animationDelay: `${0.1 * (index + 1)}s` }}>
                  <div className={s.teamAvatar}>
                    <img src={member.avatar} alt={member.name} className={s.teamAvatarImg} />
                    <div className={s.statusDot} />
                  </div>
                  <h3>{member.name}</h3>
                  <p className={s.teamRole}>{member.role}</p>
                  <a href={`mailto:${member.email}`} className={s.teamEmail}>
                    {member.email}
                  </a>
                  <br />
                  <span className={s.teamResponse}>{member.response}</span>
                </div>
              </div>
            ))}
          </div>

          {/* ═══ MAP SECTION ═══ */}
          <div className={`row mt-5 ${s.mapSection}`}>
            <div className="col-12">
              <div className={s.mapCard}>
                <div className={s.mapVisual}>
                  <div className={s.mapPattern} aria-hidden="true" />
                  {/* Replace this visual with the Google Maps iframe when ready */}
                  <div className={s.mapPinChip}>
                    <MapPinIcon />
                    <p>Ponditi HQ, Banani, Dhaka</p>
                  </div>
                </div>
                <div className={s.mapInfo}>
                  <h3>Visit Our Office</h3>
                  <p>
                    We&rsquo;d love to meet you in person! Drop by our Banani office —
                    our team will be happy to walk you through the platform.
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={s.mapBtn}
                  >
                    Get Directions
                    <ArrowRightIcon />
                  </a>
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