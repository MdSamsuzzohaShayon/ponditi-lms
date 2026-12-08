Here is my home page with a few sub components:

```
import React, { cache } from 'react';
import { BACKEND_URL } from '@/config/keys';
import { IClassType, IResponseData, ISubject, ITuitionm, IClassTypesResponse, ISubjectsResponse, ITuitionmsResponse, IFeatureItem } from '@/types';
import { fetchWithErrorHandling } from '@/utils/fetcher';
import s from '@/styles/HomePage.module.scss';
import { categories, FETCH_OPTIONS, EMPTY_RESPONSE_DATA, instructors, testimonials } from '@/utils/staticData';
import TestimonialCard from '@/components/home/TestimonialCard';
import HeroDecorations from '@/components/home/HeroDecorations';
import ImageShowcase from '@/components/home/ImageShowcase';
import HeroContent from '@/components/home/HeroContent';
import FloatCards from '@/components/home/FloatCards';
import StatsBanner from '@/components/home/StatsBanner';
import CategoryCard from '@/components/home/CategoryCard';
import CoursesSection from '@/components/home/CoursesSection';
import VideoIcon from '@/components/icons/VideoIcon';
import UsersIcon from '@/components/icons/UsersIcon';
import ClockIcon from '@/components/icons/ClockIcon';
import TrophyIcon from '@/components/icons/TrophyIcon';
import CircleRing from '@/components/svg/CircleRing';
import DotsGrid from '@/components/svg/DotsGrid';
import InstructorCard from '@/components/home/InstructorCard';
import StarBurst from '@/components/svg/StarBurst';


const FEATURES: readonly IFeatureItem[] = [
  { icon: <VideoIcon />, title: 'Live Sessions', description: 'Interactive classes with real-time feedback' },
  { icon: <UsersIcon />, title: 'Small Groups', description: 'Maximum 5 students per batch' },
  { icon: <ClockIcon />, title: 'Flexible Timing', description: 'Schedule classes at your convenience' },
  { icon: <TrophyIcon />, title: 'Certification', description: 'Get recognized certificates' },
];

// ─── Cached Fetch Functions ──────────────────────────────────
// React.cache deduplicates requests within a single render pass.
// Combined with Next.js Data Cache (via `revalidate`), this provides
// two levels of caching: request-level memoization + data-level ISR.

const fetchClassTypes = cache(async (): Promise<IClassType[]> => {
  try {
    const response = await fetchWithErrorHandling<IClassTypesResponse>(
      `${BACKEND_URL}/api/classtype/all`,
      FETCH_OPTIONS
    );
    return response?.classTypes ?? [];
  } catch (error) {
    console.error('[HomePage] Failed to fetch class types:', error);
    return [];
  }
});

const fetchSubjects = cache(async (): Promise<ISubject[]> => {
  try {
    const response = await fetchWithErrorHandling<ISubjectsResponse>(
      `${BACKEND_URL}/api/subject/all`,
      FETCH_OPTIONS
    );
    return response?.subjects ?? [];
  } catch (error) {
    console.error('[HomePage] Failed to fetch subjects:', error);
    return [];
  }
});

const fetchTuitionms = cache(async (): Promise<ITuitionm[]> => {
  try {
    const response = await fetchWithErrorHandling<ITuitionmsResponse>(
      `${BACKEND_URL}/api/tuitionm/all`,
      FETCH_OPTIONS
    );
    return response?.tuitionms ?? [];
  } catch (error) {
    console.error('[HomePage] Failed to fetch tuitionms:', error);
    return [];
  }
});

// ─── Data Aggregation with Parallel Fetching ─────────────────

async function fetchHomePageData(): Promise<IResponseData> {
  try {
    const [classTypes, subjects, tuitionms] = await Promise.all([
      fetchClassTypes(),
      fetchSubjects(),
      fetchTuitionms(),
    ]);

    return { classTypes, subjects, tuitionms };
  } catch (error) {
    console.error('[HomePage] Data fetch failed:', error);
    return EMPTY_RESPONSE_DATA;
  }
}








// ─── Page Component ──────────────────────────────────────────

export default async function HomePage(): Promise<React.ReactElement> {
  const homePageData = await fetchHomePageData();
  
  const { classTypes, subjects, tuitionms } = homePageData;
  return (
    <div className="w-100">
      {/* Hero section  */}
      <section className={s.hero}>
        <div className={s.ambientOrb1} aria-hidden="true" />
        <div className={s.ambientOrb2} aria-hidden="true" />
        <span className={`${s.bgWord} ${s.bgWordCareer}`} aria-hidden="true">career</span>
        <span className={`${s.bgWord} ${s.bgWordBusiness}`} aria-hidden="true">business</span>
        <HeroDecorations s={s} />
        <ImageShowcase s={s} />
        <div className="container-xl px-4 px-lg-5 w-100 h-100" style={{ position: 'relative', zIndex: 4 }}>
          <div className={`row ${s.heroRow}`}>
            <div className="col-12 col-lg-6 col-xl-5 d-flex align-items-center">
              <HeroContent classTypes={classTypes} subjects={subjects} tuitionms={tuitionms} s={s} />
            </div>
          </div>
        </div>
        <FloatCards s={s} />
      </section>

      <StatsBanner s={s} />
      {/* Category section  */}
      <section className={s.categoriesSection}>
        <div className="container-xl px-4 px-lg-5">
          <div className="text-center mb-5">
            <span className={s.sectionBadge}>EXPLORE TOPICS</span>
            <h2 className={s.sectionTitle}>Browse by <span className="text-gradient">Category</span></h2>
            <p className={s.sectionSubtitle}>Discover courses tailored to your interests and goals</p>
          </div>
          <div className="row g-4">
            {categories.map((category, index) => (
              <div key={index} className="col-6 col-md-4 col-lg-2">
                <CategoryCard {...category} s={s} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses section - client component */}
      <CoursesSection />



      {/* Features section  */}
      <section className={s.featuresSection}>
        <div className="container-xl px-4 px-lg-5">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-5 mb-lg-0">
              <span className={s.sectionBadge}>WHY Ponditi</span>
              <h2 className={s.sectionTitle}>Transform Your Learning <span className="text-gradient">Experience</span></h2>
              <p className={s.sectionSubtitle}>
                We combine expert instruction with personalized attention to help you achieve your goals.
              </p>
              <div className="row g-4 mt-4">
                {FEATURES.map((feature, index) => (
                  <div key={index} className="col-6">
                    <div className={s.featureItem}>
                      <div className={s.featureIcon}>{feature.icon}</div>
                      <h5>{feature.title}</h5>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-6">
              <div className={s.featuresImageWrapper}>
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format"
                  alt="Students learning"
                  className={s.featuresImage}
                  loading="lazy"
                />
                <div className={s.featuresDeco1}>
                  <CircleRing size={120} color="#3EC878" strokeWidth={2} />
                </div>
                <div className={s.featuresDeco2}>
                  <DotsGrid color="#4A3D8F" cols={4} rows={4} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instructor section  */}
      <section className={s.instructorsSection}>
        <div className="container-xl px-4 px-lg-5">
          <div className="text-center mb-5">
            <span className={s.sectionBadge}>EXPERT TEACHERS</span>
            <h2 className={s.sectionTitle}>Meet Our <span className="text-gradient">Instructors</span></h2>
            <p className={s.sectionSubtitle}>Learn from industry experts and passionate educators</p>
          </div>
          <div className="row g-4">
            {instructors.map((instructor, index) => (
              <div key={index} className="col-12 col-md-6 col-lg-3">
                <InstructorCard {...instructor} s={s} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial section  */}
      <section className={s.testimonialsSection}>
        <div className="container-xl px-4 px-lg-5">
          <div className="text-center mb-5">
            <span className={s.sectionBadge}>STUDENT SUCCESS</span>
            <h2 className={s.sectionTitle}>What Our <span className="text-gradient">Students Say</span></h2>
          </div>
          <div className="row g-4">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="col-12 col-md-4">
                <TestimonialCard {...testimonial} s={s} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section  */}
      <section className={s.ctaSection}>
        <div className="container-xl px-4 px-lg-5">
          <div className={s.ctaBanner}>
            <div className="row align-items-center">
              <div className="col-lg-8">
                <h3 className={s.ctaTitle}>Ready to Start Your Learning Journey?</h3>
                <p className={s.ctaText}>Join thousands of students who are already learning with Ponditi</p>
              </div>
              <div className="col-lg-4 text-lg-end">
                <a href="#" className={s.ctaButton}>
                  Get Started Now
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth={2}>
                    <line x1={3} y1={9} x2={15} y2={9} />
                    <polyline points="11,5 15,9 11,13" />
                  </svg>
                </a>
              </div>
            </div>
            <div className={s.ctaDeco1}>
              <StarBurst size={40} color="rgba(255,255,255,0.2)" />
            </div>
            <div className={s.ctaDeco2}>
              <CircleRing size={80} color="rgba(255,255,255,0.1)" dashed />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

```


Hero decorations component:

```
// ─────────────────────────────────────────────
//  DECORATIONS COMPONENT
// ─────────────────────────────────────────────

import { memo } from "react";
import Zigzag from "../svg/Zigzag";
import TriangleOutline from "../svg/TriangleOutline";
import TriangleSolid from "../svg/TriangleSolid";
import DotsGrid from "../svg/DotsGrid";
import CircleRing from "../svg/CircleRing";
import CrossPlus from "../svg/CrossPlus";
import StarBurst from "../svg/StarBurst";
import SquareRotated from "../svg/SquareRotated";
import WaveLine from "../svg/WaveLine";
import Hexagon from "../svg/Hexagon";
import ArcShape from "../svg/ArcShape";
import Diamond from "../svg/Diamond";
import OrbitRing from "../svg/OrbitRing";
import SpiralDots from "../svg/SpiralDots";

const HeroDecorations = memo(({s}: {s: Record<string, string>}) => (
    <>
      <div className={`${s.deco} ${s.decoZigzag}`} aria-hidden="true"><Zigzag /></div>
      <div className={`${s.deco} ${s.decoTriTop}`} aria-hidden="true"><TriangleOutline size={30} /></div>
      <div className={`${s.deco} ${s.decoTriMid}`} aria-hidden="true"><TriangleSolid size={20} /></div>
      <div className={`${s.deco} ${s.decoTriRight}`} aria-hidden="true"><TriangleSolid size={28} color="rgba(62,200,120,0.5)" /></div>
      <div className={`${s.deco} ${s.decoTriBottomRight}`} aria-hidden="true"><TriangleSolid size={24} color="rgba(74,61,143,0.4)" /></div>
      <div className={`${s.deco} ${s.decoDotsPurple}`} aria-hidden="true"><DotsGrid color="#4A3D8F" cols={5} rows={5} /></div>
      <div className={`${s.deco} ${s.decoDotsGreen}`} aria-hidden="true"><DotsGrid color="#3EC878" cols={7} rows={7} gap={15} /></div>
      <div className={`${s.deco} ${s.decoRingTopLeft}`} aria-hidden="true"><CircleRing size={80} color="#3EC878" strokeWidth={2} /></div>
      <div className={`${s.deco} ${s.decoRingBottom}`} aria-hidden="true"><CircleRing size={56} color="#4A3D8F" strokeWidth={2} dashed /></div>
      <div className={`${s.deco} ${s.decoCrossLeft}`} aria-hidden="true"><CrossPlus size={30} color="rgba(74,61,143,0.28)" /></div>
      <div className={`${s.deco} ${s.decoCrossRight}`} aria-hidden="true"><CrossPlus size={26} color="rgba(62,200,120,0.4)" /></div>
      <div className={`${s.deco} ${s.decoStar}`} aria-hidden="true"><StarBurst size={30} color="rgba(62,200,120,0.65)" /></div>
      <div className={`${s.deco} ${s.decoSquare}`} aria-hidden="true"><SquareRotated size={24} color="rgba(74,61,143,0.32)" /></div>
      <div className={`${s.deco} ${s.decoWave}`} aria-hidden="true"><WaveLine color="rgba(62,200,120,0.35)" /></div>
      <div className={`${s.deco} ${s.decoHexLeft}`} aria-hidden="true"><Hexagon size={44} color="rgba(74,61,143,0.25)" /></div>
      <div className={`${s.deco} ${s.decoArcTop}`} aria-hidden="true"><ArcShape size={60} color="rgba(62,200,120,0.35)" /></div>
      <div className={`${s.deco} ${s.decoSpiral}`} aria-hidden="true"><SpiralDots color="#4A3D8F" /></div>
      <div className={`${s.deco} ${s.decoDiamond}`} aria-hidden="true"><Diamond size={28} color="rgba(62,200,120,0.45)" /></div>
      <div className={`${s.deco} ${s.decoOrbitRing}`} aria-hidden="true"><OrbitRing size={70} color="rgba(74,61,143,0.2)" /></div>
    </>
  ));
  
  HeroDecorations.displayName = 'HeroDecorations';

  export default HeroDecorations;
```


ImageShowcase component:

```
// ─────────────────────────────────────────────
//  IMAGE SHOWCASE COMPONENT
// ─────────────────────────────────────────────

import { memo } from "react";
import AccentRingLg from "../svg/AccentRingLg";
import AccentRingSm from "../svg/AccentRingSm";
import AccentCross from "../svg/AccentCross";
import BookIcon from "../icons/BookIcon";
import AwardIcon from "../icons/AwardIcon";
import StarIcon from "../icons/StarIcon";

const ImageShowcase = memo(({s}: {s: Record<string, string>}) => (
    <div className={s.imageShowcase} aria-hidden="true">
      <div className={s.imageBgGreen} />
      <div className={s.imageBgPattern} />
      <div className={s.imageGradientOverlay} />
      <div className={s.imageScanLine} />
  
      <img
        src="https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=700&auto=format&fit=crop&q=85"
        alt="Instructor"
        className={s.instructorImg}
        loading="eager"
      />
  
      <div className={`${s.imageAccentRing} ${s.imageAccentRing1}`}><AccentRingLg /></div>
      <div className={`${s.imageAccentRing} ${s.imageAccentRing2}`}><AccentRingSm /></div>
      <div className={`${s.imageAccentRing} ${s.imageAccentRing3}`}><AccentCross /></div>
  
      <div className={s.expBadge}>
        <div className={s.expBadgeNum}>12+</div>
        <div className={s.expBadgeLabel}>Years<br />Expert</div>
      </div>
  
      <div className={s.imageStatsRibbon}>
        <div className={`${s.imageStatPill} d-flex align-items-center gap-2`}>
          <div className={s.imageStatIcon} style={{ background: "#E6FAF0" }}><BookIcon /></div>
          <div>
            <div className={s.imageStatNum}>480+</div>
            <div className={s.imageStatLabel}>Courses</div>
          </div>
        </div>
        <div className={`${s.imageStatPill} d-flex align-items-center gap-2`}>
          <div className={s.imageStatIcon} style={{ background: "#EEE9FF" }}><AwardIcon /></div>
          <div>
            <div className={s.imageStatNum}>98%</div>
            <div className={s.imageStatLabel}>Pass Rate</div>
          </div>
        </div>
        <div className={`${s.imageStatPill} d-flex align-items-center gap-2`}>
          <div className={s.imageStatIcon} style={{ background: "#FFF8E1" }}>
            <div className="d-flex gap-1">{[...Array(5)].map((_,i) => <StarIcon key={i}/>)}</div>
          </div>
          <div>
            <div className={s.imageStatNum}>4.9</div>
            <div className={s.imageStatLabel}>Rating</div>
          </div>
        </div>
      </div>
    </div>
  ));
  
  ImageShowcase.displayName = 'ImageShowcase';

  export default ImageShowcase;

```


HeroContent component:

```
'use client'

// ─────────────────────────────────────────────
//  HERO CONTENT COMPONENT
// ─────────────────────────────────────────────

import { ETuitionStyle, IClassType, IFilterOption, ISubject, ITuitionm} from "@/types";
import React, { memo, useCallback, useState } from "react";
import FilterSelect from "./FilterSelect";
import SearchIcon from "../icons/SearchIcon";
import LocationAutocomplete from "../ui/LocationAutocomplete";
import { useAppSelector } from "@/redux/store";
import axios from "@/config/axios";

/**
 * Previous code
 * https://github.com/MdSamsuzzohaShayon/ponditi-lms/blob/68085d9f1e77929ba99b5affff565f0544df6746/client/components/search/SearchForm.jsx
 */

interface HeroContentProps {
    s: Record<string, string>;
    // filterData: IFilterOption[];
    classTypes: IClassType[]; subjects: ISubject[]; tuitionms: ITuitionm[];
}

const tuitionStyleOptions = [{id: ETuitionStyle.ANY, name:  ETuitionStyle.ANY}
    , {id: ETuitionStyle.ONLINE, name:  ETuitionStyle.ONLINE}, 
    {id: ETuitionStyle.SL, name:  "Student's Location"},
     {id: ETuitionStyle.TL, name:  "Teacher's Location"}]

const HeroContent = ({ classTypes, subjects, tuitionms, s }: HeroContentProps) => {

    const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
    const searchParams = useAppSelector((state) => state.search.searchParams);


    const handleLocationChange = useCallback((location: string | null) => {
        setSelectedLocation(location);
        console.log("Location selected:", location); // You can see the selected value here
        // You can now use this location in your search logic, e.g., dispatch to Redux
        // dispatch(setSearchParams({ location: location }));
    }, []);

    const searchTeacherHandler = async (e: React.SyntheticEvent) => {
        e.preventDefault();
        try {
          const response = await axios.get('/search/teacher', {
            params: searchParams,
          });
          if (response.status === 200) {
            // dispatch(setSearchAllUserList(response.data.teachers));
            // // rpStart: 0, // rp = result pagination
            // dispatch(setRPStart(0));
            // // rpCurrentPage: 1,
            // dispatch(setRPCurrentPage(1));
            // // searchUserList: [],
            // const displayableItems = response.data.teachers.slice(rpStart, rpTotal);
            // dispatch(setSearchUserList(displayableItems));
            // // rpTotalPage: 1,
            // dispatch(setRPTotalPage(Math.ceil(response.data.teachers.length / rpTotal)));
          } else if (response.status === 204) {
            window.localStorage.removeItem('search');
            // dispatch(setErrorList(['No teacher found']));
            // dispatch(resetSearchUserList());
          }
        } catch (error) {
          console.log(error);
        //   window.localStorage.removeItem('search');
        //   if (error?.response?.data?.msg) {
        //     dispatch(setErrorList([error.response.data.msg]));
        //   }
        }
      };


    return (
        <div className={s.heroContent}>
            <div className={`${s.helloBadge} ${s.fadeUp}`}>Hello! I'm Master</div>

            <h1 className={`${s.heroHeading} ${s.fadeUp} ${s.d1}`}>
                Promoting<br />
                <span className={s.headingAccent}>Insight</span> &amp; Personal<br />
                Excellence
            </h1>

            <p className={`${s.heroSub} ${s.fadeUp} ${s.d2}`}>
                Transformative education for those who learn differently — discover your path to brilliance.
            </p>

            <a href="#" className={`d-inline-flex align-items-center gap-2 text-decoration-none ${s.heroCta} ${s.fadeUp} ${s.d3}`}>
                <span className={s.ctaArrowCircle}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="2" y1="7" x2="12" y2="7" />
                        <polyline points="8,3 12,7 8,11" />
                    </svg>
                </span>
                <span>All Courses</span>
            </a>

            {/* Filter Bar */}
            <div className={`${s.filterBar} ${s.fadeUp} ${s.d4}`}>
                <div className={s.filterLabel}>Find Your Tutor</div>
                <div className={s.filterRow}>
                    {/* {filterData.map(f => (
                        <FilterSelect s={s} key={f.label} label={f.label} icon={f.icon} options={f.options} />
                    ))} */}
                    <div className={`position-relative w-100 ${s.filterSelect}`}>
                        <LocationAutocomplete
                            onLocationChange={handleLocationChange}
                            placeholder="Location"
                            s={s}

                        />
                    </div>
                    <FilterSelect s={s} key="tuition-style" label="Tuition Style" icon={null} options={tuitionStyleOptions} />
                    <FilterSelect s={s} key="medium" label="Medium" icon={null} options={(tuitionms || []).map((t) => ({id: t.id, name: t.name}))} />
                    <FilterSelect s={s} key="class" label="Class" icon={null} options={(classTypes || []).map(ct => ({id: ct.id, name: ct.name}))} />
                    <FilterSelect s={s} key="subject" label="Subject" icon={null} options={(subjects || []).map((s) => ({id: s.id, name: s.name}))} />
                    <button className={s.searchBtn}>
                        <SearchIcon />
                        Search
                    </button>
                </div>
            </div>
        </div>
    );
}



export default HeroContent;

```


FloatCards component:

```
// ─────────────────────────────────────────────
//  FLOAT CARDS COMPONENT
// ─────────────────────────────────────────────

import { memo } from "react";
import PersonIcon from "../icons/PersonIcon";
import PersonPlusIcon from "../icons/PersonPlusIcon";
import CertIcon from "../icons/CertIcon";

const FloatCards = memo(({s}: {s: Record<string, string>}) => (
    <>
      <div className={`${s.floatCard} ${s.cardLearners} d-flex align-items-center gap-3`}>
        <div className={s.cardIconBox}><PersonIcon /></div>
        <div>
          <div className={s.cardBigNum}>240</div>
          <div className={s.cardSmLabel}>Active Learners</div>
        </div>
      </div>
  
      <div className={`${s.floatCard} ${s.cardStudents}`}>
        <div className="d-flex align-items-center gap-2 mb-2">
          <div className={`${s.cardIconBox} ${s.cardIconSm}`}><PersonPlusIcon /></div>
          <span className={s.cardSmLabel}>Total Students</span>
        </div>
        <div className={s.cardBigNum} style={{ fontSize: "1.9rem", marginBottom: 10 }}>1,265</div>
        <div className="d-flex align-items-center">
          {["women/44","men/32","women/68"].map((p,i)=>(
            <img key={i} src={`https://randomuser.me/api/portraits/${p}.jpg`} alt="" className={s.avatarImg} loading="lazy" />
          ))}
          <div className={s.avatarPlus}>+</div>
        </div>
      </div>
  
      <div className={`${s.floatCard} ${s.cardCertified} d-flex flex-column align-items-center justify-content-center`}>
        <CertIcon />
        <div className={s.certText}>Certified Online<br />Educator</div>
      </div>
    </>
  ));
  
  FloatCards.displayName = 'FloatCards';


  export default FloatCards;
  

```


StatsBanner component:

```
import { memo, useMemo } from "react";
import StatItem from "./StatItem";

const StatsBanner = memo(({s}:{s: Record<string, string>}) => {
    const stats = useMemo<{number: string, label: string}[]>(() => [
      { number: "15K+", label: "Active Students" },
      { number: "480+", label: "Expert Courses" },
      { number: "98%", label: "Success Rate" },
      { number: "24/7", label: "Support" }
    ], []);
  
    return (
      <section className={s.statsBanner}>
        <div className="container-xl px-4 px-lg-5">
          <div className="row g-4">
            {stats.map((stat, index) => (
              <div key={index} className="col-6 col-lg-3">
                <StatItem {...stat} s={s} />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  });
  
  StatsBanner.displayName = 'StatsBanner';


  export default StatsBanner;
```


CategoryCard component:

```
'use client'
import { memo } from "react";

interface CategoryCardProps {
    icon: string;
    title: string;
    courses: number;
    color: string;
    s: Record<string, string>;
  }
  
  const CategoryCard = memo(({ s,icon, title, courses, color }: CategoryCardProps) => (
    <div className={s.categoryCard}>
      <div className={s.categoryIcon} style={{ background: color }}>{icon}</div>
      <h5 className={s.categoryTitle}>{title}</h5>
      <div className={s.categoryCourses}>{courses} Courses</div>
    </div>
  ));
  
  CategoryCard.displayName = 'CategoryCard';


  export default CategoryCard;

```

CoursesSection component:

```
'use client';

import React, { useState, useCallback } from 'react';
import s from '@/styles/HomePage.module.scss';
import { popularCourses } from '@/utils/staticData';
import CourseCard from './CourseCard';

// ─── Type Definitions ────────────────────────────────────────

type CourseTab = 'popular' | 'new' | 'top';

interface TabConfig {
  key: CourseTab;
  label: string;
}

// ─── Constants (pre-computed labels, no string manipulation per render) ──

const COURSE_TABS: readonly TabConfig[] = [
  { key: 'popular', label: 'Popular' },
  { key: 'new', label: 'New' },
  { key: 'top', label: 'Top' },
];

// ─── Component ────────────────────────────────────────────────

export default function CoursesSection(): React.ReactElement {
  const [activeTab, setActiveTab] = useState<CourseTab>('popular');

  const handleTabChange = useCallback((tab: CourseTab): void => {
    setActiveTab(tab);
  }, []);

  return (
    <section className={s.coursesSection}>
      <div className="container-xl px-4 px-lg-5">
        <div className="d-flex flex-wrap align-items-center justify-content-between mb-5">
          <div>
            <span className={s.sectionBadge}>LEARN &amp; GROW</span>
            <h2 className={s.sectionTitle}>
              Popular <span className="text-gradient">Courses</span>
            </h2>
          </div>
          <div className="d-flex gap-2" role="tablist">
            {COURSE_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.key}
                className={`${s.tabButton} ${activeTab === tab.key ? s.tabButtonActive : ''}`}
                onClick={() => handleTabChange(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <div className="row g-4">
          {popularCourses.map((course, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-3">
              <CourseCard {...course} s={s} />
            </div>
          ))}
        </div>
        <div className="text-center mt-5">
          <a href="#" className={s.viewAllBtn}>
            View All Courses
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2}>
              <line x1={3} y1={8} x2={13} y2={8} />
              <polyline points="9,4 13,8 9,12" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
```


Here is HomePage.module.scss file:

```
@use './abstracts/variables' as *;
@use './abstracts//keyframes' as *;



// ─────────────────────────────────────────────
//  Ponditi  ·  HomePage.module.scss
//  Premium · Refined · Attention-grabbing
// ─────────────────────────────────────────────

// ── Google Fonts ─────────────────────────────
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Cabinet+Grotesk:wght@400;500;700;800&family=Instrument+Serif:ital@0;1&display=swap');

// ── Stagger helpers ───────────────────────────
.d1 { animation-delay: 0.1s !important; }
.d2 { animation-delay: 0.25s !important; }
.d3 { animation-delay: 0.4s !important; }
.d4 { animation-delay: 0.55s !important; }
.d5 { animation-delay: 0.7s !important; }
.fadeUp { animation: fadeUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) both; }


// ═══════════════════════════════════════════════
//  HERO
// ═══════════════════════════════════════════════
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: stretch;
  overflow: hidden;
  padding-top: 80px;
  background: linear-gradient(145deg, #F0ECFF 0%, #F7F5FF 40%, #EAF9F1 100%);
}

// Ambient orbs
.ambientOrb1 {
  position: absolute;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(74, 61, 143, 0.12) 0%, transparent 70%);
  top: -100px;
  left: -150px;
  pointer-events: none;
  animation: orbFloat 12s ease-in-out infinite;
  z-index: 0;
}

.ambientOrb2 {
  position: absolute;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(62, 200, 120, 0.1) 0%, transparent 70%);
  bottom: -80px;
  right: -100px;
  pointer-events: none;
  animation: orbFloat2 15s ease-in-out infinite;
  z-index: 0;
}

// Background words
.bgWord {
  position: absolute;
  font-family: 'Playfair Display', serif;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: -4px;
  pointer-events: none;
  user-select: none;
  z-index: 1;
  opacity: 0.035;
  color: $dark;
  line-height: 1;
}

.bgWordCareer {
  font-size: clamp(80px, 14vw, 180px);
  bottom: 3%;
  left: -1%;
}

.bgWordBusiness {
  font-size: clamp(50px, 9vw, 120px);
  top: 10%;
  right: -1%;
}

// ── Decorative SVG wrappers ───────────────────
.deco {
  position: absolute;
  pointer-events: none;
  z-index: 3;
}

.decoZigzag    { top: 16%; left: 3%;   animation: triFloat 5s ease-in-out infinite; }
.decoTriTop    { top: 28%; left: 39%;  animation: triFloat 4s ease-in-out infinite; }
.decoTriMid    { top: 54%; left: 45%;  animation: triFloat2 6s ease-in-out infinite; }
.decoTriRight  { top: 38%; right: 14%; animation: triFloat 5.5s 0.5s ease-in-out infinite; }
.decoTriBottomRight { bottom: 14%; right: 30%; animation: triFloat2 4.5s 1s ease-in-out infinite; }
.decoDotsPurple{ top: 60%; left: 4%;   animation: fadeIn 1s ease both; }
.decoDotsGreen { bottom: 6%; right: 56%; animation: fadeIn 1.2s ease both; }
.decoRingTopLeft { top: 10%; left: 26%; animation: ringExpand 0.8s ease both, spinSlow 18s 1s linear infinite; }
.decoRingBottom  { bottom: 20%; left: 16%; animation: ringExpand 0.9s 0.3s ease both, spinSlowReverse 22s 1s linear infinite; }
.decoCrossLeft   { top: 44%; left: 20%; animation: triFloat 7s ease-in-out infinite; }
.decoCrossRight  { top: 22%; right: 42%; animation: triFloat2 6s 0.3s ease-in-out infinite; }
.decoStar        { top: 68%; left: 35%; animation: glow 3s ease-in-out infinite, spinSlow 10s linear infinite; }
.decoSquare      { top: 33%; left: 12%; animation: triFloat 8s ease-in-out infinite; }
.decoWave        { bottom: 33%; right: 50%; animation: triFloat2 5s ease-in-out infinite; }
.decoHexLeft     { top: 50%; left: 30%; animation: spinSlow 20s linear infinite; }
.decoArcTop      { top: 5%; left: 55%; animation: triFloat 9s ease-in-out infinite; }
.decoSpiral      { bottom: 10%; left: 45%; animation: spinSlowReverse 14s linear infinite; }
.decoDiamond     { top: 75%; right: 45%; animation: triFloat2 6.5s ease-in-out infinite; }
.decoOrbitRing   { top: 20%; right: 48%; animation: spinSlow 25s linear infinite; }

// ═══════════════════════════════════════════════
//  IMAGE SHOWCASE
// ═══════════════════════════════════════════════
.imageShowcase {
  position: absolute;
  right: 0;
  top: 0;
  width: 50%;
  height: 100%;
  z-index: 2;
  clip-path: polygon(14% 0%, 100% 0%, 100% 100%, 0% 100%);
  overflow: hidden;

  @media (max-width: 991px) {
    display: none;
  }
}

.imageGradientOverlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to right, $light 0%, transparent 20%),
    linear-gradient(145deg, rgba(74,61,143,0.08) 0%, transparent 50%),
    linear-gradient(to bottom, transparent 60%, rgba(18,15,46,0.15) 100%);
  z-index: 2;
}

.imageBgGreen {
  position: absolute;
  inset: 0;
  background: linear-gradient(145deg, $green-dark 0%, #1E8A4C 50%, #16693A 100%);
  z-index: 0;
}

.imageBgPattern {
  position: absolute;
  inset: 0;
  z-index: 1;
  opacity: 0.07;
  background-image:
    repeating-linear-gradient(
      45deg,
      transparent,
      transparent 20px,
      rgba(255,255,255,0.5) 20px,
      rgba(255,255,255,0.5) 21px
    );
}

.instructorImg {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-44%);
  height: 95%;
  width: auto;
  object-fit: cover;
  z-index: 3;
  filter: drop-shadow(-8px 0 40px rgba(0,0,0,0.25));
  animation: fadeUp 1s 0.3s cubic-bezier(0.22, 1, 0.36, 1) both;
}

// Floating accent shapes on the image
.imageAccentRing {
  position: absolute;
  z-index: 4;
  pointer-events: none;
}

.imageAccentRing1 {
  top: 12%;
  right: 8%;
  animation: spinSlow 20s linear infinite;
}

.imageAccentRing2 {
  bottom: 18%;
  left: 8%;
  animation: spinSlowReverse 16s linear infinite;
}

.imageAccentRing3 {
  top: 42%;
  right: 4%;
  animation: spinSlow 28s linear infinite;
}

// Scan line effect on image
.imageScanLine {
  position: absolute;
  inset: 0;
  z-index: 5;
  pointer-events: none;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    left: 0; right: 0;
    height: 3px;
    background: linear-gradient(to right, transparent, rgba(62,200,120,0.3), transparent);
    animation: scanLine 4s ease-in-out infinite;
  }
}

// Stats ribbon on image
.imageStatsRibbon {
  position: absolute;
  bottom: 12%;
  left: -20px;
  z-index: 6;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.imageStatPill {
  background: rgba(255,255,255,0.96);
  border-radius: 14px;
  padding: 10px 16px;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 8px 28px rgba(74,61,143,0.18);
  border: 1px solid rgba(74,61,143,0.08);
  white-space: nowrap;

  &:first-child { animation: popIn 0.6s 1s cubic-bezier(0.22, 1, 0.36, 1) both, floatBob 5s 1.5s ease-in-out infinite; }
  &:nth-child(2) { animation: popIn 0.6s 1.2s cubic-bezier(0.22, 1, 0.36, 1) both, floatBobAlt 6s 2s ease-in-out infinite; }
  &:nth-child(3) { animation: popIn 0.6s 1.4s cubic-bezier(0.22, 1, 0.36, 1) both, floatBob 7s 1.8s ease-in-out infinite; }
}

.imageStatIcon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.imageStatNum {
  font-family: 'Playfair Display', serif;
  font-size: 1.2rem;
  font-weight: 700;
  color: $dark;
  line-height: 1;
}

.imageStatLabel {
  font-size: 11px;
  font-weight: 500;
  color: $mid;
  margin-top: 2px;
}

// Experience badge
.expBadge {
  position: absolute;
  top: 15%;
  right: 6%;
  z-index: 6;
  width: 108px;
  height: 108px;
  border-radius: 50%;
  background: linear-gradient(145deg, $gold, #E8A800);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 36px rgba(245,200,66,0.45);
  animation: popIn 0.7s 0.8s cubic-bezier(0.22, 1, 0.36, 1) both, floatBob 8s 1.5s ease-in-out infinite;
  border: 4px solid rgba(255,255,255,0.6);
}

.expBadgeNum {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  font-weight: 900;
  color: $dark;
  line-height: 1;
}

.expBadgeLabel {
  font-size: 10px;
  font-weight: 700;
  color: $dark;
  text-align: center;
  line-height: 1.3;
  opacity: 0.8;
}

// ═══════════════════════════════════════════════
//  HERO CONTENT
// ═══════════════════════════════════════════════
.heroRow { min-height: calc(100vh - 80px); }

.heroContent {
  position: relative;
  z-index: 4;
  padding: 48px 0;
}

.helloBadge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: white;
  border: 1.5px solid rgba(74, 61, 143, 0.15);
  border-radius: 999px;
  padding: 7px 18px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: $purple;
  margin-bottom: 22px;
  box-shadow: 0 4px 18px rgba(74, 61, 143, 0.1);
  animation: borderGlow 3s ease-in-out infinite;

  &::before {
    content: '';
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: $green;
    display: block;
    box-shadow: 0 0 0 4px rgba(62, 200, 120, 0.2);
    animation: pulse 2s ease-in-out infinite;
  }
}

.heroHeading {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.4rem, 4.8vw, 4rem);
  font-weight: 900;
  line-height: 1.05;
  color: $dark;
  margin-bottom: 22px;
  letter-spacing: -1px;
}

.headingAccent {
  display: inline;
  background: linear-gradient(135deg, $purple, $green, $purple);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: shimmerText 4s linear infinite;
}

.heroSub {
  font-size: 16px;
  color: $mid;
  line-height: 1.7;
  max-width: 420px;
  margin-bottom: 36px;
  font-weight: 400;
}

.heroCta {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: linear-gradient(135deg, $purple 0%, $purple-light 100%);
  color: white !important;
  text-decoration: none;
  border-radius: 16px;
  padding: 15px 30px;
  font-weight: 800;
  font-size: 15px;
  letter-spacing: 0.3px;
  box-shadow: 0 10px 32px rgba(74, 61, 143, 0.35), 0 2px 8px rgba(74, 61, 143, 0.2);
  transition: transform 0.25s, box-shadow 0.25s;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, $green, $green-dark);
    opacity: 0;
    transition: opacity 0.35s;
  }

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 18px 48px rgba(74, 61, 143, 0.45);

    &::before { opacity: 1; }
  }

  span, svg { position: relative; z-index: 1; }
}

.ctaArrowCircle {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.22);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s, transform 0.2s;

  .heroCta:hover & {
    background: rgba(255,255,255,0.3);
    transform: translateX(3px);
  }
}

// ── Filter Bar ────────────────────────────────
.filterBar {
  position: relative;
  z-index: 10;
  background: white;
  border-radius: 24px;
  padding: 22px 26px;
  box-shadow: 0 20px 70px rgba(74, 61, 143, 0.14), 0 4px 16px rgba(74, 61, 143, 0.06);
  border: 1.5px solid rgba(74, 61, 143, 0.07);
  margin-top: 44px;
}

.filterLabel {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: $mid;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 10px;

  &::before {
    content: '';
    display: block;
    width: 24px;
    height: 3px;
    background: linear-gradient(to right, $green, $purple);
    border-radius: 3px;
  }
}

.filterRow {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-items: center;
}

// FilterSelect styles
.filterSelect {
  position: relative;
  min-width: 130px;
  flex: 1 1 130px;
}

.filterBtn {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  background: $light;
  border: 1.5px solid transparent;
  border-radius: 12px;
  padding: 10px 14px;
  cursor: pointer;
  font-size: 13px;
  color: $mid;
  font-family: 'Cabinet Grotesk', sans-serif;
  font-weight: 500;
  transition: all 0.2s;

  &:hover {
    border-color: rgba(74, 61, 143, 0.2);
    background: white;
    color: $dark;
  }
}

.filterBtnActive {
  border-color: $purple !important;
  background: white !important;
  color: $dark !important;
  font-weight: 700 !important;
  box-shadow: 0 0 0 3px $purple-pale;
}

.filterBtnText {
  flex: 1;
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.filterChevron {
  color: $mid;
  transition: transform 0.2s;
  flex-shrink: 0;
}

.filterChevronOpen {
  transform: rotate(180deg) !important;
}

.filterDropdown {
  position: absolute;
  top: calc(100% + 8px);
  left: 0; right: 0;
  z-index: 999;
  background: white;
  border: 1.5px solid rgba(74, 61, 143, 0.1);
  border-radius: 14px;
  box-shadow: 0 12px 40px rgba(74, 61, 143, 0.18);
  overflow: hidden;
  animation: fadeUp 0.15s ease both;
}

.filterOption {
  padding: 10px 16px;
  font-size: 13px;
  cursor: pointer;
  color: $dark;
  font-weight: 500;
  transition: background 0.15s;

  &:hover { background: $light; color: $purple; }
}

.filterOptionSelected {
  background: $purple-pale !important;
  color: $purple !important;
  font-weight: 700 !important;
}

.searchBtn {
  display: flex;
  align-items: center;
  gap: 9px;
  background: linear-gradient(135deg, $green-dark, $green);
  color: white;
  border: none;
  border-radius: 12px;
  padding: 11px 22px;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  white-space: nowrap;
  font-family: 'Cabinet Grotesk', sans-serif;
  letter-spacing: 0.3px;
  box-shadow: 0 6px 20px rgba(37, 168, 90, 0.35);
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(37, 168, 90, 0.45);
  }
}

// ── Float Cards ───────────────────────────────
.floatCard {
  position: absolute;
  z-index: 5;
  background: white;
  border-radius: 20px;
  box-shadow: 0 12px 48px rgba(74, 61, 143, 0.16);
  padding: 16px 20px;
  border: 1.5px solid rgba(74, 61, 143, 0.06);
}

.cardLearners {
  top: 22%;
  left: 42%;
  animation: popIn 0.6s 0.8s ease both, floatBob 5s 1.5s ease-in-out infinite;
}

.cardStudents {
  bottom: 28%;
  right: 52%;
  animation: popIn 0.6s 1s ease both, floatBobAlt 6s 2s ease-in-out infinite;
}

.cardCertified {
  top: 18%;
  right: 5%;
  width: 116px;
  height: 116px;
  text-align: center;
  background: linear-gradient(145deg, $purple, $purple-light);
  animation: popIn 0.6s 1.2s ease both, floatBob 7s 1.8s ease-in-out infinite;
}

.cardIconBox {
  width: 44px;
  height: 44px;
  border-radius: 13px;
  background: $purple-pale;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.cardIconSm {
  width: 34px;
  height: 34px;
  border-radius: 9px;
}

.cardBigNum {
  font-family: 'Playfair Display', serif;
  font-size: 1.6rem;
  font-weight: 700;
  color: $dark;
  line-height: 1;
}

.cardSmLabel {
  font-size: 12px;
  color: $mid;
  font-weight: 500;
  margin-top: 3px;
}

.avatarImg {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  object-fit: cover;
  border: 2.5px solid white;
  margin-left: -9px;

  &:first-child { margin-left: 0; }
}

.avatarPlus {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: $purple-pale;
  color: $purple;
  font-size: 14px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: -9px;
  border: 2.5px solid white;
}

.certText {
  font-size: 10px;
  font-weight: 700;
  color: rgba(255,255,255,0.92);
  line-height: 1.4;
  margin-top: 8px;
  text-align: center;
}


// Add these styles to your existing HomePage.module.scss file

// ═══════════════════════════════════════════════
//  STATS BANNER
// ═══════════════════════════════════════════════
.statsBanner {
  background: linear-gradient(135deg, $purple 0%, $purple-light 100%);
  padding: 60px 0;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -20%;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
    border-radius: 50%;
    animation: orbFloat 15s ease-in-out infinite;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -50%;
    left: -20%;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(62,200,120,0.1) 0%, transparent 70%);
    border-radius: 50%;
    animation: orbFloat2 18s ease-in-out infinite;
  }
}

.statItem {
  text-align: center;
  color: white;
  position: relative;
  z-index: 2;
}

.statNumber {
  font-family: 'Playfair Display', serif;
  font-size: 3rem;
  font-weight: 900;
  line-height: 1;
  margin-bottom: 8px;
  text-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

.statLabel {
  font-size: 0.95rem;
  font-weight: 500;
  opacity: 0.9;
  letter-spacing: 0.5px;
}

// ═══════════════════════════════════════════════
//  CATEGORIES SECTION
// ═══════════════════════════════════════════════
.categoriesSection {
  padding: 80px 0;
  background: $light;
}

.categoryCard {
  background: white;
  border-radius: 20px;
  padding: 30px 20px;
  text-align: center;
  transition: all 0.3s ease;
  border: 1.5px solid rgba(74,61,143,0.06);
  box-shadow: 0 10px 30px rgba(74,61,143,0.04);
  animation: fadeUp 0.6s ease both;
  animation-delay: calc(0.1s * var(--i, 1));

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(74,61,143,0.1);
    border-color: $green;

    .categoryIcon {
      transform: scale(1.1) rotate(5deg);
    }
  }
}

.categoryIcon {
  width: 70px;
  height: 70px;
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  font-size: 2rem;
  transition: all 0.3s ease;
}

.categoryTitle {
  font-family: 'Playfair Display', serif;
  font-size: 1.2rem;
  font-weight: 700;
  color: $dark;
  margin-bottom: 8px;
}

.categoryCourses {
  font-size: 0.9rem;
  color: $mid;
  font-weight: 500;
}

// ═══════════════════════════════════════════════
//  COURSES SECTION
// ═══════════════════════════════════════════════
.coursesSection {
  padding: 80px 0;
  background: white;
}

.sectionBadge {
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: $green;
  background: $green-pale;
  padding: 5px 15px;
  border-radius: 30px;
  margin-bottom: 15px;
}

.sectionTitle {
  font-family: 'Playfair Display', serif;
  font-size: 2.5rem;
  font-weight: 900;
  color: $dark;
  margin-bottom: 15px;
  line-height: 1.2;

  .text-gradient {
    background: linear-gradient(135deg, $purple, $green);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

.sectionSubtitle {
  font-size: 1.1rem;
  color: $mid;
  max-width: 600px;
  margin: 0 auto;
}

.tabButton {
  background: transparent;
  border: 2px solid rgba(74,61,143,0.1);
  padding: 10px 24px;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 600;
  color: $mid;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: $purple;
    color: $purple;
  }

  &.tabButtonActive {
    background: linear-gradient(135deg, $purple, $purple-light);
    border-color: $purple;
    color: white;
    box-shadow: 0 8px 20px rgba(74,61,143,0.2);
  }
}

.courseCard {
  background: white;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(74,61,143,0.06);
  border: 1.5px solid rgba(74,61,143,0.06);
  transition: all 0.3s ease;
  animation: fadeUp 0.6s ease both;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(74,61,143,0.12);
    border-color: $green;

    .courseImage {
      transform: scale(1.05);
    }
  }
}

.courseImageWrapper {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.courseImage {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.courseLevel {
  position: absolute;
  top: 15px;
  right: 15px;
  background: rgba(255,255,255,0.95);
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  color: $purple;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  backdrop-filter: blur(5px);
}

.courseContent {
  padding: 20px;
}

.courseInstructorAvatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid $green;
}

.courseInstructorName {
  font-size: 0.85rem;
  font-weight: 600;
  color: $mid;
}

.courseTitle {
  font-family: 'Playfair Display', serif;
  font-size: 1.2rem;
  font-weight: 700;
  color: $dark;
  margin: 10px 0;
  line-height: 1.4;
}

.courseStats {
  font-size: 0.85rem;
  font-weight: 600;
  color: $mid;
}

.coursePrice {
  font-family: 'Playfair Display', serif;
  font-size: 1.3rem;
  font-weight: 700;
  color: $green;
  background: $green-pale;
  padding: 4px 12px;
  border-radius: 10px;
}

.viewAllBtn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 15px 35px;
  background: transparent;
  border: 2px solid $purple;
  border-radius: 16px;
  color: $purple;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    background: $purple;
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(74,61,143,0.2);
  }
}

// ═══════════════════════════════════════════════
//  FEATURES SECTION
// ═══════════════════════════════════════════════
.featuresSection {
  padding: 100px 0;
  background: linear-gradient(135deg, #F0ECFF 0%, #F7F5FF 100%);
  position: relative;
  overflow: hidden;
}

.featureItem {
  padding: 20px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(74,61,143,0.04);
  border: 1.5px solid rgba(74,61,143,0.06);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(74,61,143,0.1);
    border-color: $green;

    .featureIcon {
      background: $green;
      color: white;
    }
  }

  h5 {
    font-family: 'Playfair Display', serif;
    font-size: 1.1rem;
    font-weight: 700;
    color: $dark;
    margin: 15px 0 8px;
  }

  p {
    font-size: 0.9rem;
    color: $mid;
    line-height: 1.5;
    margin: 0;
  }
}

.featureIcon {
  width: 50px;
  height: 50px;
  background: $purple-pale;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: $purple;
  transition: all 0.3s ease;
}

.featuresImageWrapper {
  position: relative;
  padding: 20px;
}

.featuresImage {
  width: 100%;
  border-radius: 30px;
  box-shadow: 0 30px 60px rgba(74,61,143,0.15);
  position: relative;
  z-index: 2;
  animation: floatBob 6s ease-in-out infinite;
}

.featuresDeco1 {
  position: absolute;
  top: -30px;
  right: -30px;
  z-index: 1;
  animation: spinSlow 20s linear infinite;
}

.featuresDeco2 {
  position: absolute;
  bottom: -30px;
  left: -30px;
  z-index: 1;
  animation: floatBobAlt 7s ease-in-out infinite;
}

// ═══════════════════════════════════════════════
//  INSTRUCTORS SECTION
// ═══════════════════════════════════════════════
.instructorsSection {
  padding: 80px 0;
  background: white;
}

.instructorCard {
  background: white;
  border-radius: 24px;
  padding: 30px 20px;
  box-shadow: 0 10px 30px rgba(74,61,143,0.06);
  border: 1.5px solid rgba(74,61,143,0.06);
  text-align: center;
  transition: all 0.3s ease;
  animation: fadeUp 0.6s ease both;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(74,61,143,0.12);
    border-color: $green;

    .instructorCardImage {
      transform: scale(1.05);
    }

    .instructorCardSocial {
      opacity: 1;
      transform: translateY(0);
    }
  }
}

.instructorCardImageWrapper {
  position: relative;
  width: 120px;
  height: 120px;
  margin: 0 auto 20px;
}

.instructorCardImage {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid $green;
  transition: transform 0.3s ease;
}

.instructorCardSocial {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  gap: 8px;
  opacity: 0;
  transform: translateY(10px);
  transition: all 0.3s ease;
}

.socialIcon {
  width: 35px;
  height: 35px;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  font-weight: 700;
  color: $purple;
  text-decoration: none;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  transition: all 0.2s ease;

  &:hover {
    background: $purple;
    color: white;
    transform: scale(1.1);
  }
}

.instructorCardName {
  font-family: 'Playfair Display', serif;
  font-size: 1.2rem;
  font-weight: 700;
  color: $dark;
  margin-bottom: 5px;
}

.instructorCardRole {
  font-size: 0.9rem;
  color: $green;
  font-weight: 600;
  margin-bottom: 15px;
}

.instructorCardSubjects {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
  margin: 15px 0;
}

.subjectTag {
  font-size: 0.75rem;
  font-weight: 500;
  color: $mid;
  background: $light;
  padding: 4px 10px;
  border-radius: 20px;
}

.instructorStatNum {
  font-family: 'Playfair Display', serif;
  font-size: 1.1rem;
  font-weight: 700;
  color: $dark;
}

.instructorStatLabel {
  font-size: 0.75rem;
  color: $mid;
  font-weight: 500;
}

// ═══════════════════════════════════════════════
//  TESTIMONIALS SECTION
// ═══════════════════════════════════════════════
.testimonialsSection {
  padding: 80px 0;
  background: $light;
  position: relative;
  overflow: hidden;
}

.testimonialCard {
  background: white;
  border-radius: 24px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(74,61,143,0.06);
  border: 1.5px solid rgba(74,61,143,0.06);
  position: relative;
  transition: all 0.3s ease;
  animation: fadeUp 0.6s ease both;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(74,61,143,0.12);
    border-color: $green;
  }

  svg {
    position: absolute;
    top: 20px;
    right: 20px;
    opacity: 0.1;
    width: 50px;
    height: 50px;
  }
}

.testimonialQuote {
  font-size: 1rem;
  color: $dark;
  line-height: 1.7;
  margin: 20px 0;
  font-style: italic;
}

.testimonialAvatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid $green;
}

.testimonialAuthor {
  font-family: 'Playfair Display', serif;
  font-size: 1.1rem;
  font-weight: 700;
  color: $dark;
}

.testimonialRole {
  font-size: 0.85rem;
  color: $mid;
}

// ═══════════════════════════════════════════════
//  CTA SECTION
// ═══════════════════════════════════════════════
.ctaSection {
  padding: 60px 0;
  background: white;
}

.ctaBanner {
  background: linear-gradient(135deg, $purple 0%, $green 100%);
  border-radius: 40px;
  padding: 60px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 30px 60px rgba(74,61,143,0.3);

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -20%;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%);
    border-radius: 50%;
    animation: orbFloat 15s ease-in-out infinite;
  }
}

.ctaTitle {
  font-family: 'Playfair Display', serif;
  font-size: 2.2rem;
  font-weight: 900;
  color: white;
  margin-bottom: 15px;
  line-height: 1.2;
  position: relative;
  z-index: 2;
}

.ctaText {
  font-size: 1.1rem;
  color: rgba(255,255,255,0.9);
  position: relative;
  z-index: 2;
}

.ctaButton {
  display: inline-flex;
  align-items: center;
  gap: 15px;
  background: white;
  color: $purple;
  text-decoration: none;
  padding: 18px 35px;
  border-radius: 20px;
  font-weight: 800;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  position: relative;
  z-index: 2;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);

  &:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0,0,0,0.3);
    gap: 20px;
  }
}

.ctaDeco1,
.ctaDeco2 {
  position: absolute;
  z-index: 1;
  pointer-events: none;
}

.ctaDeco1 {
  bottom: 20px;
  left: 20px;
  animation: floatBob 6s ease-in-out infinite;
}

.ctaDeco2 {
  top: 20px;
  right: 20px;
  animation: spinSlow 20s linear infinite;
}

// ═══════════════════════════════════════════════
//  RESPONSIVE ADJUSTMENTS
// ═══════════════════════════════════════════════
@media (max-width: 992px) {
  .sectionTitle {
    font-size: 2rem;
  }

  .statNumber {
    font-size: 2.5rem;
  }

  .ctaBanner {
    padding: 40px;
    text-align: center;
  }

  .ctaTitle {
    font-size: 1.8rem;
  }
}

@media (max-width: 768px) {
  .statsBanner {
    padding: 40px 0;
  }

  .statNumber {
    font-size: 2rem;
  }

  .statLabel {
    font-size: 0.85rem;
  }

  .categoriesSection,
  .coursesSection,
  .featuresSection,
  .instructorsSection,
  .testimonialsSection {
    padding: 60px 0;
  }

  .sectionTitle {
    font-size: 1.8rem;
  }

  .filterRow {
    flex-direction: column;
    align-items: stretch;
  }

  .filterSelect {
    width: 100%;
  }

  .searchBtn {
    width: 100%;
    justify-content: center;
  }

  .ctaBanner {
    padding: 30px;
  }

  .ctaButton {
    width: 100%;
    justify-content: center;
  }

  .footerBottom {
    flex-direction: column;
    text-align: center;
  }
}

@media (max-width: 576px) {
  .tabButton {
    padding: 8px 16px;
    font-size: 0.85rem;
  }

  .ctaTitle {
    font-size: 1.5rem;
  }

  .ctaText {
    font-size: 1rem;
  }

  .newsletterForm {
    flex-direction: column;
  }
}
```

Here is _variables.scss:

```
// ═════════════════════════════════════════════════════════
//  GLOBAL VARIABLES
//  Use @use './variables' as * to import
// ═════════════════════════════════════════════════════════
// ─────────────────────────────────────────
// Color Variables
// ─────────────────────────────────────────

$purple:        #4A3D8F;
$purple-light:  #6355B5;
$purple-pale:   #EEE9FF;
$purple-deep:   #2D2460;

$green:         #3EC878;
$green-dark:    #25A85A;
$green-pale:    #E6FAF0;

$dark:          #120F2E;
$mid:           #7B72AA;

$light:         #F7F5FF;
$white:         #FFFFFF;

$gold:          #F5C842;



// Temp
$font-body: 'Cabinet Grotesk', sans-serif;
$radius-circle: 15px;
$border: $purple-light;
$font-xs: 0.8 rem;
$font-xl: 1.5rem;
$weight-medium: 500;
$weight-black: 700;
$radius-full: 100%;
$transition-slowest: 1s;
$font-display: 'Cabinet Grotesk', sans-serif;
$red-light: $gold;
$red: $green;
$red-dark: $green-dark;
$text-muted: $purple-deep;
$font-md: 1rem;
$radius-lg: 40px;
$shadow-lg: 1 1 $white;
$font-lg: 2rem;
$weight-bold: 600;
$font-sm: 1rem;
$weight-semibold: 500;
$border-light: $light;
$radius-sm: 20px;
$font-base: 0.6rem;
$transition-base: 10;
$shadow-md: 1 1 $white;
$shadow-hover: 1 1 $white;
$radius-md: 20px;
$border-hover: $purple;

```


Here is _keyframes.scss file:

```
// ── Keyframes ─────────────────────────────────
@keyframes fadeUp {
    from {
        opacity: 0;
        transform: translateY(36px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

@keyframes floatBob {

    0%,
    100% {
        transform: translateY(0px) rotate(0deg);
    }

    50% {
        transform: translateY(-10px) rotate(1deg);
    }
}

@keyframes floatBobAlt {

    0%,
    100% {
        transform: translateY(0px) rotate(0deg);
    }

    50% {
        transform: translateY(-7px) rotate(-1.5deg);
    }
}

@keyframes spinSlow {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
}

@keyframes spinSlowReverse {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(-360deg);
    }
}

@keyframes pulse {

    0%,
    100% {
        opacity: 0.7;
        transform: scale(1);
    }

    50% {
        opacity: 1;
        transform: scale(1.15);
    }
}

@keyframes shimmerText {
    0% {
        background-position: -200% center;
    }

    100% {
        background-position: 200% center;
    }
}

@keyframes orbFloat {

    0%,
    100% {
        transform: translate(0, 0) scale(1);
    }

    33% {
        transform: translate(30px, -20px) scale(1.05);
    }

    66% {
        transform: translate(-20px, 15px) scale(0.97);
    }
}

@keyframes orbFloat2 {

    0%,
    100% {
        transform: translate(0, 0) scale(1);
    }

    33% {
        transform: translate(-25px, 20px) scale(1.03);
    }

    66% {
        transform: translate(20px, -15px) scale(0.98);
    }
}

@keyframes drawLine {
    from {
        stroke-dashoffset: 300;
    }

    to {
        stroke-dashoffset: 0;
    }
}

@keyframes popIn {
    from {
        opacity: 0;
        transform: scale(0.8);
    }

    to {
        opacity: 1;
        transform: scale(1);
    }
}

@keyframes borderGlow {

    0%,
    100% {
        box-shadow: 0 0 0 0 rgba(62, 200, 120, 0);
    }

    50% {
        box-shadow: 0 0 0 6px rgba(62, 200, 120, 0.18);
    }
}

@keyframes gradientShift {
    0% {
        background-position: 0% 50%;
    }

    50% {
        background-position: 100% 50%;
    }

    100% {
        background-position: 0% 50%;
    }
}

@keyframes scanLine {
    from {
        transform: translateY(-100%);
    }

    to {
        transform: translateY(200%);
    }
}

@keyframes ringExpand {
    from {
        transform: scale(0.8);
        opacity: 0;
    }

    to {
        transform: scale(1);
        opacity: 1;
    }
}

@keyframes triFloat {

    0%,
    100% {
        transform: translateY(0) rotate(0deg);
    }

    50% {
        transform: translateY(-12px) rotate(6deg);
    }
}

@keyframes triFloat2 {

    0%,
    100% {
        transform: translateY(0) rotate(0deg);
    }

    50% {
        transform: translateY(8px) rotate(-4deg);
    }
}

@keyframes dotPop {

    0%,
    100% {
        transform: scale(1);
        opacity: 0.5;
    }

    50% {
        transform: scale(1.3);
        opacity: 1;
    }
}

@keyframes waveFlow {
    0% {
        transform: translateX(0);
    }

    100% {
        transform: translateX(-50%);
    }
}

@keyframes glow {

    0%,
    100% {
        filter: drop-shadow(0 0 4px rgba(62, 200, 120, 0.4));
    }

    50% {
        filter: drop-shadow(0 0 14px rgba(62, 200, 120, 0.8));
    }
}

@keyframes typewriter {
    from {
        width: 0;
    }

    to {
        width: 100%;
    }
}
```

Please analyze and extract the complete design system of this page in detail, including layout structure, spacing rules, typography hierarchy, color palette, component styles, and overall visual language.

Treat this as a reusable design reference system. The goal is to replicate the same design consistency across future pages while maintaining the same look, feel, and interaction patterns.

When I later provide a page requirement, you should rebuild it using the same design system, ensuring consistency in layout, styling, and component behavior.

If I provide content, use it as the primary data source. If no content is provided, generate realistic placeholder (dummy) content that matches the context and tone of the design.

