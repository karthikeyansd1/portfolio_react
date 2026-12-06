import React, { useRef, useState } from 'react';
import {
  motion, useScroll, useTransform, useMotionValueEvent,
} from 'framer-motion';
import {
  FaBriefcase, FaCode, FaDatabase, FaShieldAlt, FaRocket, FaCheckCircle,
} from 'react-icons/fa';
import useIsDesktop from '../hooks/useIsDesktop';

const IMPACT_SLIDES = [
  {
    id: 'apis',
    num: '01',
    short: 'RESTful APIs',
    icon: FaCode,
    color: '#ff5722',
    title: 'RESTful APIs & Latency Optimization',
    metric: '25% Latency Reduction',
    bgImage: '/images/exp-api-bg.jpg',
    bullets: [
      'Delivered end-to-end features across a Django REST Framework backend and Vue.js 3 / Quasar frontend for a production Property Management System, supporting system reliability and on-time releases.',
      'Built and maintained 10+ RESTful APIs in Python and Django, reducing backend response latency by 25% through query optimization and efficient serializer design.',
    ],
    tools: ['Python', 'Django', 'Django REST Framework', 'Postman'],
  },
  {
    id: 'frontend',
    num: '02',
    short: 'Vue.js & Quasar',
    icon: FaRocket,
    color: '#ff8a65',
    title: 'Vue.js 3 & Quasar Frontend Components',
    metric: '20–30% UI Speedup',
    bgImage: '/images/exp-ui-bg.jpg',
    bullets: [
      'Developed responsive, reusable UI components in Vue.js and Quasar, improving frontend rendering performance and page responsiveness by 20–30%.',
      'Supported full-stack release delivery across multi-module Property Management workflows.',
    ],
    tools: ['Vue.js 3', 'Quasar Framework', 'JavaScript', 'HTML5 / CSS3'],
  },
  {
    id: 'database',
    num: '03',
    short: 'SQL Tuning',
    icon: FaDatabase,
    color: '#34d399',
    title: 'MySQL & PostgreSQL Schema Optimization',
    metric: 'Up to 40% Query Efficiency',
    bgImage: '/images/exp-data-bg.jpg',
    bullets: [
      'Designed and optimized MySQL and PostgreSQL schemas, improving query efficiency by up to 40% through indexing, normalization, and tuning.',
      'Applied Query Optimization and Root-Cause Analysis across production datasets.',
    ],
    tools: ['MySQL', 'PostgreSQL', 'Indexing', 'Normalization', 'Query Optimization'],
  },
  {
    id: 'security',
    num: '04',
    short: 'Stripe & JWT Auth',
    icon: FaShieldAlt,
    color: '#38bdf8',
    title: 'Payment Pipelines, Stripe & JWT Security',
    metric: '90% Auth Risk Reduction',
    bgImage: '/images/exp-security-bg.svg',
    bullets: [
      'Diagnosed and resolved critical payment-pipeline defects, including a security-deposit invoice bug that incorrectly marked unrelated rent invoices as paid, restoring billing accuracy across the platform.',
      'Integrated Stripe payment processing for secure online transactions, reducing payment-related errors by 15%.',
      'Implemented JWT-based authentication, strengthening application security and reducing unauthorized access risk by 90%.',
    ],
    tools: ['Stripe', 'JWT', 'Billing Integrity', 'Root-Cause Analysis'],
  },
  {
    id: 'reliability',
    num: '05',
    short: 'Django-Q & CI/CD',
    icon: FaBriefcase,
    color: '#fbbf24',
    title: 'Django-Q Queues, Bug Fixes & CI/CD Uptime',
    metric: '99% Live Uptime',
    bgImage: '/images/exp-cloud-bg.jpg',
    bullets: [
      'Stabilized the Django-Q background task queue by resolving table case-sensitivity conflicts, orphaned task references, and worker/retry misconfigurations, eliminating recurring job failures.',
      'Identified and resolved 30+ bugs across frontend and backend modules, reducing production issues by 40%.',
      'Deployed application updates to a cloud platform using Git-based CI/CD workflows, maintaining 99% uptime for live demonstrations and stakeholder reviews.',
    ],
    tools: ['Django-Q', 'Git & GitHub', 'CI/CD', 'Agile/Scrum'],
  },
];

const ExperienceCardBody = ({ slide, isFront = true }) => {
  const Icon = slide.icon;
  return (
    <>
      <div
        className="absolute top-0 left-0 right-0 h-[3px] z-20"
        style={{ background: `linear-gradient(90deg, ${slide.color}, transparent)` }}
      />
      <img
        src={slide.bgImage}
        alt=""
        aria-hidden="true"
        decoding="async"
        className={`absolute inset-0 w-full h-full object-cover object-center pointer-events-none transition-transform duration-700 ${
          isFront ? 'opacity-50 scale-100' : 'opacity-30 scale-105'
        }`}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(125deg, rgba(14,14,18,0.92) 0%, rgba(14,14,18,0.78) 55%, rgba(14,14,18,0.58) 100%)',
        }}
      />

      <div className="relative z-10 space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/10"
              style={{ background: `${slide.color}20` }}
            >
              <Icon style={{ color: slide.color, fontSize: 17 }} />
            </div>
            <div>
              <span className="mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                Milestone {slide.num} {'//'} InfiniTechX Technologies Pvt Ltd
              </span>
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-white tracking-tight">
                {slide.title}
              </h3>
            </div>
          </div>

          <span
            className="mono text-[11px] font-bold px-3 py-1 rounded-full self-start sm:self-center border whitespace-nowrap"
            style={{
              background: `${slide.color}18`,
              color: slide.color,
              borderColor: `${slide.color}40`,
            }}
          >
            {slide.metric}
          </span>
        </div>

        <div className="space-y-2 pt-1">
          {slide.bullets.map((b) => (
            <div key={b} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200 leading-relaxed">
              <FaCheckCircle className="mt-1 flex-shrink-0" style={{ color: slide.color }} size={11} />
              <span>{b}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/[0.07]">
        <div className="flex flex-wrap gap-1.5">
          {slide.tools.map((tool) => (
            <span
              key={tool}
              className="mono text-[10px] px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-zinc-200"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </>
  );
};

const Experience = () => {
  const isDesktop = useIsDesktop();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const photoScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.98, 1.02, 0.99]);

  const [activeIdx, setActiveIdx] = useState(0);
  const count = IMPACT_SLIDES.length;

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!isDesktop) return;
    const idx = Math.min(count - 1, Math.floor(latest * count));
    if (idx !== activeIdx) setActiveIdx(idx);
  });

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={`relative bg-[#0d0d0f] ${isDesktop ? 'h-[290vh]' : 'py-16'}`}
    >
      <div className="section-divider" />

      <div
        className={
          isDesktop
            ? 'sticky top-0 h-screen flex flex-col justify-center overflow-hidden pt-20 pb-4'
            : 'relative pt-8'
        }
      >
        {/* Pre-mounted GPU cross-fade backdrop (Desktop) */}
        {isDesktop && (
          <div className="absolute inset-0 pointer-events-none">
            {IMPACT_SLIDES.map((s, idx) => (
              <img
                key={s.id}
                src={s.bgImage}
                alt=""
                aria-hidden="true"
                decoding="async"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                  idx === activeIdx ? 'opacity-15' : 'opacity-0'
                }`}
              />
            ))}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 65% 50%, transparent 12%, rgba(13,13,15,0.94) 78%)',
              }}
            />
          </div>
        )}

        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 md:px-12 space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="mono text-[11px] text-[#ff5722] tracking-[0.24em] uppercase mb-1.5 font-bold flex items-center gap-2">
                <span className="w-2 h-2 bg-[#ff5722] inline-block" />
                <span>03 — INFINITECHX TECHNOLOGIES PVT LTD (FEB 2025 – PRESENT)</span>
              </p>
              <h2 className="font-poster uppercase text-3xl sm:text-5xl md:text-[3.4rem] tracking-tight text-white leading-[0.95]">
                PROFESSIONAL EXPERIENCE <span className="text-zinc-500">& IMPACT</span>
              </h2>
            </div>

            {isDesktop ? (
              <div className="w-40 sm:w-52 space-y-1.5">
                <div className="flex justify-between mono text-[10px] text-zinc-400">
                  <span>SCROLL CARDS</span>
                  <span className="text-white font-bold">
                    0{activeIdx + 1} / 0{count}
                  </span>
                </div>
                <div className="h-[3px] w-full bg-white/[0.08] overflow-hidden">
                  <motion.div
                    style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
                    className="h-full w-full bg-[#ff5722] will-change-transform"
                  />
                </div>
              </div>
            ) : (
              <span className="mono text-[10px] text-zinc-400 uppercase tracking-wider">
                Swipe milestones →
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[330px_1fr] gap-8 lg:gap-10 items-center">
            {/* Workstation Photo (Desktop sidebar) */}
            <motion.div
              style={{ scale: photoScale }}
              className="hidden lg:block rounded-2xl overflow-hidden border border-white/10 bg-[#141418] relative shadow-2xl will-change-transform"
              data-cursor="3d"
              data-cursor-text="INFINITECHX"
            >
              <img
                src="/experience_pic.jpg"
                alt="Karthikeyan S - Full Stack Developer at InfiniTechX Technologies"
                decoding="async"
                className="w-full aspect-[4/4.5] object-cover block"
                style={{ filter: 'contrast(1.06) brightness(0.92)' }}
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(13,13,15,0.96) 0%, rgba(13,13,15,0.25) 50%, transparent 100%)',
                }}
              />
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-md bg-[#0d0d0f]/90 border border-white/10 mono text-[10px] text-white font-semibold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff5722]" />
                  Trichy, Tamil Nadu
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#ff5722] text-white mono text-[10px] font-bold">
                  1.9 YRS
                </span>
              </div>
              <div className="absolute bottom-3.5 left-3.5 right-3.5 p-3.5 rounded-xl bg-[#0d0d0f]/92 border border-white/10">
                <p className="font-display text-white font-bold text-sm">Full Stack Developer</p>
                <p className="mono text-[10px] text-[#ff784e] mt-0.5">
                  InfiniTechX Technologies Pvt Ltd · Feb 2025 – Present
                </p>
              </div>
            </motion.div>

            {/* Desktop: GPU Stacked Scroll Cards | Mobile: Native Horizontal Snap Cards */}
            {isDesktop ? (
              <div className="space-y-4">
                <div className="relative h-[365px]" style={{ perspective: '1200px' }}>
                  {IMPACT_SLIDES.map((slide, idx) => {
                    const diff = idx - activeIdx;
                    const isPassed = diff < 0;
                    const isFront = diff === 0;
                    const isUpcoming = diff > 0 && diff <= 3;

                    return (
                      <motion.div
                        key={slide.id}
                        animate={{
                          y: isPassed ? -42 : isFront ? 0 : isUpcoming ? diff * 14 : 40,
                          scale: isPassed ? 0.94 : isFront ? 1 : isUpcoming ? 1 - diff * 0.04 : 0.85,
                          opacity: isPassed ? 0 : isFront ? 1 : isUpcoming ? Math.max(0.24, 0.72 - diff * 0.2) : 0,
                          zIndex: isPassed ? 0 : count - Math.max(0, diff),
                        }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          bottom: 20,
                          pointerEvents: isFront ? 'auto' : 'none',
                        }}
                        className="rounded-2xl p-6 atelier-card overflow-hidden flex flex-col justify-between shadow-2xl will-change-transform"
                      >
                        <ExperienceCardBody slide={slide} isFront={isFront} />
                      </motion.div>
                    );
                  })}
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {IMPACT_SLIDES.map((s, idx) => {
                    const isActive = idx === activeIdx;
                    const passed = idx < activeIdx;
                    return (
                      <div
                        key={s.id}
                        className={`p-2.5 rounded-xl border transition-colors ${
                          isActive
                            ? 'bg-white/[0.08] border-[#ff5722]/60'
                            : passed
                            ? 'bg-white/[0.03] border-white/15 opacity-75'
                            : 'bg-white/[0.015] border-white/[0.06] opacity-55'
                        }`}
                      >
                        <span className="mono text-[10px] font-bold block" style={{ color: s.color }}>
                          {s.num}
                        </span>
                        <p className="text-[11px] font-bold text-white truncate mt-0.5">{s.short}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-5 px-5">
                {IMPACT_SLIDES.map((slide) => (
                  <div
                    key={slide.id}
                    className="snap-center flex-shrink-0 w-[88vw] sm:w-[75vw] rounded-2xl p-5 atelier-card relative overflow-hidden flex flex-col justify-between min-h-[340px]"
                  >
                    <ExperienceCardBody slide={slide} isFront={true} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
