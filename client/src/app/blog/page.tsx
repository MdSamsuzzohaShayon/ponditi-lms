'use client';

// ─────────────────────────────────────────────
//  PONDITI · BLOG PAGE
//  Built on the Ponditi Design System:
//  hero backdrop + ambient orbs + ghost word,
//  Badge → Title(+gradient) → Subtitle headers,
//  featured post card (filterBar-style elevation),
//  courseCard-recipe post grid with tab filter,
//  sidebar cards, CTA banner newsletter,
//  fadeUp stagger motion.
// ─────────────────────────────────────────────

import React, { useState } from 'react';
import s from '@/styles/BlogPage.module.scss';
import CircleRing from '@/components/svg/CircleRing';
import DotsGrid from '@/components/svg/DotsGrid';
import StarBurst from '@/components/svg/StarBurst';

// ── Inline icons (24px, currentColor — same idiom as components/icons) ──

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

const ArrowRightIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2}>
    <line x1={3} y1={8} x2={13} y2={8} />
    <polyline points="9,4 13,8 9,12" />
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3,8.5 6.5,12 13,4.5" />
  </svg>
);

// ── Static Data ───────────────────────────────

interface IAuthor {
  name: string;
  role?: string;
  avatar: string;
}

interface IPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;   // key used for filtering
  image: string;
  author: IAuthor;
  date: string;
  readTime: string;
}

const featuredPost: IPost = {
  id: 0,
  title: 'The Complete Guide to Choosing the Right Tutor for Your Child',
  excerpt:
    'The right tutor can change how a child feels about learning itself. In this in-depth guide we break down qualifications vs. rapport, online vs. in-person sessions, red flags to watch for, and the three questions every parent should ask before booking a first lesson.',
  category: 'learning',
  image:
    'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900&auto=format&fit=crop&q=80',
  author: {
    name: 'Dr. Farhana Rahman',
    role: 'Head of Academics',
    avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
  },
  date: 'Dec 5, 2026',
  readTime: '12 min read',
};

const blogPosts: IPost[] = [
  {
    id: 1,
    title: '10 Proven Techniques to Make Online Classes More Engaging',
    excerpt:
      'Attention drops after minute eight of any online lesson. Here are ten field-tested techniques our top tutors use to keep energy high.',
    category: 'teaching',
    image:
      'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=700&auto=format&fit=crop&q=80',
    author: { name: 'Nusrat Jahan', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
    date: 'Dec 1, 2026',
    readTime: '6 min read',
  },
  {
    id: 2,
    title: 'How to Prepare for SSC Exams Without Burning Out',
    excerpt:
      'A realistic 90-day revision plan for Class 10 students — what to study each week, when to rest, and how to use past papers properly.',
    category: 'exam-prep',
    image:
      'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=700&auto=format&fit=crop&q=80',
    author: { name: 'Tanvir Hasan', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
    date: 'Nov 28, 2026',
    readTime: '8 min read',
  },
  {
    id: 3,
    title: 'The Science of Spaced Repetition: Study Smarter, Not Longer',
    excerpt:
      'Cramming fades in days; spaced review sticks for months. A practical walkthrough of the method, with free tools to get started today.',
    category: 'learning',
    image:
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=700&auto=format&fit=crop&q=80',
    author: { name: 'Ayesha Siddiqua', avatar: 'https://randomuser.me/api/portraits/women/12.jpg' },
    date: 'Nov 24, 2026',
    readTime: '7 min read',
  },
  {
    id: 4,
    title: 'From Student to Tutor: Building a Career in Online Education',
    excerpt:
      'What separates tutors who earn ৳50k/month from those who struggle to find students? Pricing, positioning and patience — explained.',
    category: 'career',
    image:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=700&auto=format&fit=crop&q=80',
    author: { name: 'Mahmudul Karim', avatar: 'https://randomuser.me/api/portraits/men/75.jpg' },
    date: 'Nov 20, 2026',
    readTime: '9 min read',
  },
  {
    id: 5,
    title: '5 Common Grammar Mistakes Bangladeshi Students Make in English',
    excerpt:
      'Tense shifts, article dropping, preposition swaps — the five patterns we see most in student writing, with simple fixes for each.',
    category: 'learning',
    image:
      'https://images.unsplash.com/photo-1588072432836-e10032774350?w=700&auto=format&fit=crop&q=80',
    author: { name: 'Sadia Islam', avatar: 'https://randomuser.me/api/portraits/women/26.jpg' },
    date: 'Nov 15, 2026',
    readTime: '5 min read',
  },
  {
    id: 6,
    title: 'How Parents Can Support Home Tutoring the Right Way',
    excerpt:
      'Sitting next to your child in every session usually backfires. Here is the support role that actually improves outcomes.',
    category: 'teaching',
    image:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=700&auto=format&fit=crop&q=80',
    author: { name: 'Rafiul Amin', avatar: 'https://randomuser.me/api/portraits/men/45.jpg' },
    date: 'Nov 10, 2026',
    readTime: '6 min read',
  },
  {
    id: 7,
    title: 'Inside Ponditi: Our AI-Powered Tutor Matching Is Live',
    excerpt:
      'Our new matching engine reads 14 signals — subjects, schedule, learning style, budget — to suggest the right tutor in seconds.',
    category: 'news',
    image:
      'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=700&auto=format&fit=crop&q=80',
    author: { name: 'Nusrat Jahan', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
    date: 'Nov 5, 2026',
    readTime: '4 min read',
  },
  {
    id: 8,
    title: 'Time Management for Class 9–10: A Practical Weekly Plan',
    excerpt:
      'School, coaching, homework, exams — a printable weekly template that fits it all without stealing your evenings.',
    category: 'learning',
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&auto=format&fit=crop&q=80',
    author: { name: 'Tanvir Hasan', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
    date: 'Oct 30, 2026',
    readTime: '7 min read',
  },
];

interface ICategory {
  key: string;
  label: string;
}

const CATEGORIES: ICategory[] = [
  { key: 'all', label: 'All Posts' },
  { key: 'teaching', label: 'Teaching Tips' },
  { key: 'learning', label: 'Learning' },
  { key: 'exam-prep', label: 'Exam Prep' },
  { key: 'career', label: 'Career' },
  { key: 'news', label: 'News' },
];

const TAGS: string[] = [
  'Tutoring', 'Online Class', 'SSC', 'HSC', 'Study Plan',
  'English', 'Mathematics', 'Parents', 'Productivity', 'Exam Tips',
];

const POPULAR_POSTS: IPost[] = [blogPosts[1], blogPosts[2], blogPosts[0], blogPosts[6]];

// ── Page Component ────────────────────────────

function BlogPage() {
  const [activeCat, setActiveCat] = useState<string>('all');
  const [search, setSearch] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const categoryCount = (key: string): number =>
    key === 'all' ? blogPosts.length : blogPosts.filter((p) => p.category === key).length;

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCat = activeCat === 'all' || post.category === activeCat;
    const matchesSearch =
      !search.trim() ||
      post.title.toLowerCase().includes(search.trim().toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.trim().toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleCategory = (key: string) => setActiveCat(key);

  const handleSearch = (e: React.FormEvent) => e.preventDefault();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter subscription:', email);
    setIsSubscribed(true);
    setEmail('');
    setTimeout(() => setIsSubscribed(false), 4000);
  };

  return (
    <main>
      {/* ═══ HERO ═══ */}
      <section className={s.hero}>
        <div className={s.ambientOrb1} aria-hidden="true" />
        <div className={s.ambientOrb2} aria-hidden="true" />
        <span className={s.bgWord} aria-hidden="true">insights</span>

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

        <div className="container-xl px-4 px-lg-5 w-100" style={{ position: 'relative', zIndex: 4 }}>
          <div className={s.heroContent}>
            <div className={`${s.badge} ${s.fadeUp}`}>Ponditi Blog</div>

            <h1 className={`${s.headline} ${s.fadeUp} ${s.d1}`}>
              Learning <span className={s.highlight}>Insights</span>
              <br />
              &amp; Teaching Wisdom
            </h1>

            <p className={`${s.subtext} ${s.fadeUp} ${s.d2}`}>
              Practical guides, study strategies and tutoring know-how from our
              educators — written for students, parents and teachers alike.
            </p>

            <div className={`${s.heroMeta} ${s.fadeUp} ${s.d3}`}>
              <div className={s.metaChip}>
                <strong>120+</strong> <span>Articles</span>
              </div>
              <div className={s.metaChip}>
                <strong>15</strong> <span>Topics</span>
              </div>
              <div className={s.metaChip}>
                <strong>Weekly</strong> <span>New Posts</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FEATURED POST ═══ */}
      <section className={s.featuredSection}>
        <div className="container-xl px-4 px-lg-5">
          <div className={`${s.featuredCard} ${s.fadeUp}`}>
            <div className="row g-0">
              <div className="col-lg-6">
                <div className={s.featuredImageWrapper}>
                  <span className={s.featuredBadge}>★ Featured</span>
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className={s.featuredImage}
                    loading="eager"
                  />
                </div>
              </div>
              <div className="col-lg-6">
                <div className={s.featuredBody}>
                  <span className={s.featuredTag}>Learning</span>
                  <a href="#" className={s.featuredTitle} style={{ textDecoration: 'none' }}>
                    {featuredPost.title}
                  </a>
                  <div className={s.featuredMeta}>
                    {featuredPost.date} <span>•</span> {featuredPost.readTime}
                  </div>
                  <p className={s.featuredExcerpt}>{featuredPost.excerpt}</p>
                  <div className={s.authorRow}>
                    <img
                      src={featuredPost.author.avatar}
                      alt={featuredPost.author.name}
                      className={s.authorAvatar}
                      loading="lazy"
                    />
                    <div>
                      <div className={s.authorName}>{featuredPost.author.name}</div>
                      <div className={s.authorRole}>{featuredPost.author.role}</div>
                    </div>
                  </div>
                  <a href="#" className={s.readBtn}>
                    Read Article
                    <ArrowRightIcon />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ BLOG LIST + SIDEBAR ═══ */}
      <section className={s.listSection}>
        <div className="container-xl px-4 px-lg-5">
          <div className="row g-4">
            {/* ── LEFT: tabs + post grid ── */}
            <div className="col-12 col-lg-8">
              <div className="mb-4">
                <span className={s.sectionBadge}>FRESH PERSPECTIVES</span>
                <h2 className={s.sectionTitle}>
                  Latest <span className={s.highlight}>Articles</span>
                </h2>
                <p className={s.sectionSubtitle}>
                  Handpicked reads from our educators, updated every week
                </p>
              </div>

              <div className="d-flex flex-wrap align-items-center justify-content-between mb-4">
                <div className={s.tabsRow} role="tablist">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.key}
                      type="button"
                      role="tab"
                      aria-selected={activeCat === cat.key}
                      className={`${s.tabButton} ${activeCat === cat.key ? s.tabButtonActive : ''}`}
                      onClick={() => handleCategory(cat.key)}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredPosts.length === 0 ? (
                <div className={s.noResults}>
                  <h4>No articles found</h4>
                  <p>Try a different keyword or browse another category.</p>
                </div>
              ) : (
                <div className="row g-4">
                  {filteredPosts.map((post, index) => (
                    <div key={post.id} className="col-12 col-md-6">
                      <article
                        className={s.postCard}
                        style={{ animationDelay: `${0.1 * (index + 1)}s` }}
                      >
                        <div className={s.postImageWrapper}>
                          <img
                            src={post.image}
                            alt={post.title}
                            className={s.postImage}
                            loading="lazy"
                          />
                          <span className={s.postCategory}>
                            {CATEGORIES.find((c) => c.key === post.category)?.label}
                          </span>
                        </div>
                        <div className={s.postBody}>
                          <div className={s.postMetaTop}>
                            <img
                              src={post.author.avatar}
                              alt={post.author.name}
                              className={s.postAuthorAvatar}
                              loading="lazy"
                            />
                            <span className={s.postAuthorName}>{post.author.name}</span>
                          </div>
                          <a href="#" className={s.postTitle} style={{ textDecoration: 'none' }}>
                            {post.title}
                          </a>
                          <p className={s.postExcerpt}>{post.excerpt}</p>
                          <div className={s.postFooter}>
                            <span className={s.postDate}>{post.date} · {post.readTime}</span>
                            <a href="#" className={s.readLink}>
                              Read
                              <ArrowRightIcon size={13} />
                            </a>
                          </div>
                        </div>
                      </article>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ── RIGHT: sidebar ── */}
            <div className="col-12 col-lg-4">
              <div className="d-flex flex-column gap-4">
                {/* Search */}
                <div className={s.sideCard}>
                  <div className={s.sideTitle}>Search Articles</div>
                  <form className={s.searchBox} onSubmit={handleSearch}>
                    <input
                      type="text"
                      className={s.searchInput}
                      placeholder="Search by keyword..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      aria-label="Search articles"
                    />
                    <button type="submit" className={s.searchIconBtn} aria-label="Search">
                      <SearchIcon />
                    </button>
                  </form>
                </div>

                {/* Popular posts */}
                <div className={s.sideCard}>
                  <div className={s.sideTitle}>Popular Posts</div>
                  {POPULAR_POSTS.map((post) => (
                    <a key={post.id} href="#" className={s.popularItem}>
                      <img
                        src={post.image}
                        alt=""
                        className={s.popularThumb}
                        loading="lazy"
                      />
                      <div>
                        <p className={s.popularTitle}>{post.title}</p>
                        <span className={s.popularDate}>{post.date}</span>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Categories */}
                <div className={s.sideCard}>
                  <div className={s.sideTitle}>Categories</div>
                  {CATEGORIES.filter((c) => c.key !== 'all').map((cat) => (
                    <button
                      key={cat.key}
                      type="button"
                      className={`${s.catItem} ${activeCat === cat.key ? s.catItemActive : ''}`}
                      onClick={() => handleCategory(cat.key)}
                    >
                      <span className={s.catName}>{cat.label}</span>
                      <span className={s.catCount}>{categoryCount(cat.key)}</span>
                    </button>
                  ))}
                </div>

                {/* Tags */}
                <div className={s.sideCard}>
                  <div className={s.sideTitle}>Popular Tags</div>
                  <div className={s.tagCloud}>
                    {TAGS.map((tag) => (
                      <a key={tag} href="#" className={s.tagChip}>
                        #{tag}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ NEWSLETTER CTA ═══ */}
      <section className={s.ctaSection}>
        <div className="container-xl px-4 px-lg-5">
          <div className={s.ctaBanner}>
            <h3 className={s.ctaTitle}>Never Miss a Study Tip</h3>
            <p className={s.ctaText}>
              Join 8,000+ readers who get our best articles in their inbox every week.
            </p>
            {isSubscribed ? (
              <div className={s.subscribeDone}>
                <CheckIcon />
                You&rsquo;re subscribed — see you next week!
              </div>
            ) : (
              <form className={s.newsletterForm} onSubmit={handleSubscribe}>
                <input
                  type="email"
                  className={s.newsletterInput}
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  aria-label="Email address"
                />
                <button type="submit" className={s.subscribeBtn}>
                  Subscribe
                  <ArrowRightIcon size={14} />
                </button>
              </form>
            )}
            <div className={s.ctaDeco1}>
              <StarBurst size={40} color="rgba(255,255,255,0.2)" />
            </div>
            <div className={s.ctaDeco2}>
              <CircleRing size={80} color="rgba(255,255,255,0.1)" dashed />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default BlogPage;