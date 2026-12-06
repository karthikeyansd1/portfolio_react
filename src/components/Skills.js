import React, { useRef, useState } from 'react';
import {
  motion, AnimatePresence, useScroll, useMotionValueEvent,
} from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';
import useIsDesktop from '../hooks/useIsDesktop';

const SKILL_DOMAINS = [
  {
    id: 'languages-frameworks',
    num: '01',
    label: 'Languages & Frameworks',
    accent: '#ff5722',
    bgImage: '/images/skills-code-art.svg',
    description:
      'Core programming languages and full-stack web frameworks listed in my technical profile.',
    groups: [
      {
        heading: 'Programming Languages',
        items: ['Python', 'JavaScript', 'Java', 'C++', 'C', 'HTML5', 'CSS3'],
      },
      {
        heading: 'Frameworks',
        items: [
          'Django',
          'Django REST Framework',
          'Spring Boot',
          'Vue.js 3',
          'Quasar Framework',
          'React.js',
          'Bootstrap',
        ],
      },
    ],
    verifiedMetrics: [
      { label: 'RESTful APIs', value: '10+ Built' },
      { label: 'API Latency Cut', value: '-25%' },
      { label: 'Frontend Render', value: '+20–30%' },
    ],
  },
  {
    id: 'backend-libraries',
    num: '02',
    label: 'API, Backend & Libraries',
    accent: '#ff8a65',
    bgImage: '/images/skills-api-art.svg',
    description:
      'Backend API architecture, authentication pipelines, background job scheduling, and payments.',
    groups: [
      {
        heading: 'Libraries',
        items: ['Django-Q', 'Stripe SDK', 'JWT'],
      },
      {
        heading: 'API, Backend & Technologies',
        items: [
          'RESTful APIs',
          'DRF Serializers',
          'JWT-based Authentication',
          'Stripe Payment Integration',
          'MVC Architecture',
          'Task Scheduling (Django-Q/Cron)',
          'Background Task Queues',
          'Payment Pipelines',
          'Debugging & Root-Cause Analysis',
        ],
      },
    ],
    verifiedMetrics: [
      { label: 'Unauthorized Risk', value: '-90% (JWT)' },
      { label: 'Payment Errors', value: '-15% (Stripe)' },
      { label: 'Bugs Resolved', value: '30+ Issues' },
    ],
  },
  {
    id: 'database',
    num: '03',
    label: 'Database & Retrieval',
    accent: '#34d399',
    bgImage: '/images/skills-db-art.svg',
    description:
      'Relational schema design, indexing strategies, normalization, and production SQL optimization.',
    groups: [
      {
        heading: 'Database Engines & Techniques',
        items: [
          'MySQL',
          'PostgreSQL',
          'Database Schema Design',
          'Query Optimization',
          'Indexing',
          'Normalization',
        ],
      },
    ],
    verifiedMetrics: [
      { label: 'Query Efficiency', value: 'Up to +40%' },
      { label: 'Production Issues', value: '-40% Drop' },
      { label: 'Data Layer', value: 'MySQL & PostgreSQL' },
    ],
  },
  {
    id: 'tools-workflow',
    num: '04',
    label: 'Version Control & Project Tools',
    accent: '#38bdf8',
    bgImage: '/images/skills-cicd-art.svg',
    description:
      'Git workflows, CI/CD cloud deployments, API testing, and Agile sprint collaboration.',
    groups: [
      {
        heading: 'Developer Tools & Version Control',
        items: [
          'Git & GitHub (Branching, PRs, Code Reviews, Merge Resolution)',
          'Git-based CI/CD Pipelines',
          'Postman (API Testing & Debugging)',
          'Responsive Web Design',
          'Agile / Scrum Practices',
        ],
      },
    ],
    verifiedMetrics: [
      { label: 'Demo Uptime', value: '99%' },
      { label: 'Delivery Model', value: 'Agile / Scrum' },
      { label: 'Deployment', value: 'Git CI/CD' },
    ],
  },
];

const SkillDomainContent = ({ domain }) => (
  <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-6 lg:gap-10 items-center">
    <div className="space-y-4">
      <div>
        <span
          className="mono text-[10px] tracking-[0.2em] uppercase font-bold"
          style={{ color: domain.accent }}
        >
          Category {domain.num} / 0{SKILL_DOMAINS.length}
        </span>
        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white mt-1">
          {domain.label}
        </h3>
        <p className="text-zinc-300 text-xs sm:text-sm mt-1.5 leading-relaxed">
          {domain.description}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
        {domain.verifiedMetrics.map((m) => (
          <div key={m.label} className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08]">
            <p className="font-display text-base font-extrabold text-white">{m.value}</p>
            <p className="mono text-[9px] text-zinc-400 uppercase mt-0.5">{m.label}</p>
          </div>
        ))}
      </div>
    </div>

    <div className="space-y-4">
      {domain.groups.map((grp) => (
        <div
          key={grp.heading}
          className="p-4 rounded-2xl bg-[#0b0b0e] border border-white/[0.08] space-y-3"
        >
          <p
            className="mono text-[10px] uppercase tracking-[0.18em] font-bold"
            style={{ color: domain.accent }}
          >
            {grp.heading}
          </p>
          <div className="flex flex-wrap gap-2">
            {grp.items.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] mono text-xs text-zinc-100"
              >
                <FaCheckCircle style={{ color: domain.accent }} size={10} />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Skills = () => {
  const isDesktop = useIsDesktop();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const [domainIdx, setDomainIdx] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!isDesktop) return;
    const idx = Math.min(SKILL_DOMAINS.length - 1, Math.floor(latest * SKILL_DOMAINS.length));
    if (idx !== domainIdx) setDomainIdx(idx);
  });

  const currentDomain = SKILL_DOMAINS[domainIdx];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`relative bg-[#0d0d0f] ${isDesktop ? 'h-[250vh]' : 'py-16'}`}
    >
      <div className="section-divider" />

      <div
        className={
          isDesktop
            ? 'sticky top-0 h-screen flex flex-col justify-center overflow-hidden pt-20 pb-4'
            : 'relative pt-8'
        }
      >
        {isDesktop && (
          <div className="absolute inset-0 pointer-events-none">
            {SKILL_DOMAINS.map((dom, idx) => (
              <img
                key={dom.id}
                src={dom.bgImage}
                alt=""
                aria-hidden="true"
                decoding="async"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                  idx === domainIdx ? 'opacity-15' : 'opacity-0'
                }`}
              />
            ))}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 65% 50%, transparent 10%, rgba(13,13,15,0.94) 78%)',
              }}
            />
          </div>
        )}

        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 md:px-12 space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="mono text-[11px] text-[#ff5722] tracking-[0.24em] uppercase mb-1.5 font-bold flex items-center gap-2">
                <span className="w-2 h-2 bg-[#ff5722] inline-block" />
                <span>05 — TECHNICAL SKILLS & TOOLS</span>
              </p>
              <h2 className="font-poster uppercase text-3xl sm:text-5xl md:text-[3.4rem] tracking-tight text-white leading-[0.95]">
                TECHNICAL SKILLS <span className="text-zinc-500">& STACK</span>
              </h2>
            </div>

            {isDesktop ? (
              <div className="w-40 sm:w-52 space-y-1.5">
                <div className="flex justify-between mono text-[10px] text-zinc-400">
                  <span>SCROLL CATEGORIES</span>
                  <span className="text-white font-bold">
                    0{domainIdx + 1} / 0{SKILL_DOMAINS.length}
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
                Swipe categories →
              </span>
            )}
          </div>

          {isDesktop ? (
            <>
              <div className="atelier-card rounded-3xl p-7 relative overflow-hidden">
                {SKILL_DOMAINS.map((dom, idx) => (
                  <img
                    key={dom.id}
                    src={dom.bgImage}
                    alt=""
                    aria-hidden="true"
                    decoding="async"
                    className={`absolute inset-0 w-full h-full object-cover object-center pointer-events-none transition-all duration-500 ${
                      idx === domainIdx ? 'opacity-55 scale-100' : 'opacity-0 scale-105'
                    }`}
                  />
                ))}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(115deg, rgba(13,13,16,0.92) 0%, rgba(13,13,16,0.8) 55%, rgba(13,13,16,0.6) 100%)',
                  }}
                />
                <div
                  className="absolute top-0 left-0 right-0 h-[3px] z-20"
                  style={{ background: `linear-gradient(90deg, ${currentDomain.accent}, transparent)` }}
                />

                <div className="relative z-10">
                  <AnimatePresence mode="sync" initial={false}>
                    <motion.div
                      key={currentDomain.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, position: 'absolute', inset: 0 }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                    >
                      <SkillDomainContent domain={currentDomain} />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2.5">
                {SKILL_DOMAINS.map((dom, idx) => {
                  const active = idx === domainIdx;
                  return (
                    <div
                      key={dom.id}
                      className={`p-3 rounded-xl border transition-colors ${
                        active
                          ? 'bg-white/[0.08] border-[#ff5722]/60'
                          : 'bg-white/[0.02] border-white/[0.07] opacity-55'
                      }`}
                    >
                      <span className="mono text-[10px] font-bold block" style={{ color: dom.accent }}>
                        {dom.num}
                      </span>
                      <p className="text-xs font-bold text-white truncate mt-0.5">{dom.label}</p>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-5 px-5">
              {SKILL_DOMAINS.map((dom) => (
                <div
                  key={dom.id}
                  className="snap-center flex-shrink-0 w-[90vw] sm:w-[80vw] atelier-card rounded-2xl p-5 relative overflow-hidden"
                >
                  <img
                    src={dom.bgImage}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(125deg, rgba(13,13,16,0.94) 0%, rgba(13,13,16,0.82) 100%)',
                    }}
                  />
                  <div className="relative z-10">
                    <SkillDomainContent domain={dom} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Skills;
