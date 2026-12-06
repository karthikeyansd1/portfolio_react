import React, { useRef, useState } from 'react';
import {
  motion, AnimatePresence, useScroll, useMotionValueEvent,
} from 'framer-motion';
import {
  FaCopy, FaCheck, FaDownload, FaGraduationCap, FaAward, FaCode, FaBolt,
} from 'react-icons/fa';
import useIsDesktop from '../hooks/useIsDesktop';

const STORY_SLIDES = [
  {
    id: 'profile',
    num: '01',
    tab: 'Profile',
    eyebrow: 'Professional Summary',
    accent: '#ff5722',
    bgImage: '/images/about-profile-bg.jpg',
    title: 'Full Stack Developer · 1.9 Years Experience',
    body: 'Full Stack Developer with approximately 1.9 years of experience building and maintaining production web applications using Python, Django, Django REST Framework, Vue.js, and Quasar Framework. Experienced in end-to-end feature delivery for a multi-module Property Management System.',
    cards: [
      {
        icon: FaCode,
        accent: '#ff5722',
        title: '10+ RESTful APIs & PMS Modules',
        desc: 'Tenant billing, security deposits, owner disbursements, task scheduling & reserve fund management.',
      },
      {
        icon: FaBolt,
        accent: '#34d399',
        title: 'MySQL, PostgreSQL & 30+ Fixes',
        desc: 'Optimized relational schemas, resolved 30+ production bugs & practiced Agile/Git CI-CD.',
      },
    ],
  },
  {
    id: 'education',
    num: '02',
    tab: 'Education',
    eyebrow: 'Academic Background',
    accent: '#38bdf8',
    bgImage: '/images/about-edu-bg.jpg',
    title: 'Bishop Heber College, Trichy',
    body: 'Completed postgraduate and undergraduate studies in Computer Science at Bishop Heber College, Tiruchirappalli, building strong foundations in algorithms, databases, and software engineering.',
    cards: [
      {
        icon: FaGraduationCap,
        accent: '#38bdf8',
        title: 'M.Sc. Computer Science (77%)',
        desc: 'Bishop Heber College, Trichy · Jun 2021 – Jun 2023',
      },
      {
        icon: FaGraduationCap,
        accent: '#ff8a65',
        title: 'B.Sc. Computer Science (78%)',
        desc: 'Bishop Heber College, Trichy · Jun 2018 – Jun 2021',
      },
    ],
  },
  {
    id: 'certifications',
    num: '03',
    tab: 'Certifications',
    eyebrow: 'Certifications & Achievements',
    accent: '#fb923c',
    bgImage: '/images/about-award-bg.jpg',
    title: 'Verified Training & Athletics Recognition',
    body: 'Completed industry training in Java Full Stack Development and IBM Java Fundamentals alongside university and state-level athletics recognition.',
    cards: [
      {
        icon: FaAward,
        accent: '#ff5722',
        title: 'Java Certifications',
        desc: 'Java Full Stack Development – Softlogic Institute (Mar 2024 – Present) · Java Fundamentals – IBM Developer Skills Network / IBMCE (Jul 2024 – Present).',
      },
      {
        icon: FaAward,
        accent: '#fbbf24',
        title: 'Athletics Achievements',
        desc: 'Gold Medal, university-level athletics meet; Bronze Medal, state-level athletics meet.',
      },
    ],
  },
];

const RESUME_TECH_LIST = [
  'Python', 'JavaScript', 'Java', 'C++', 'C', 'HTML5', 'CSS3',
  'Django', 'DRF', 'Spring Boot', 'Vue.js 3', 'Quasar Framework', 'React.js', 'Bootstrap',
  'MySQL', 'PostgreSQL', 'Django-Q', 'Stripe SDK', 'JWT',
];

const jsonProfile = `{
  "name": "Karthikeyan S",
  "role": "Full Stack Developer",
  "experience": "Approximately 1.9 Years",
  "company": "InfiniTechX Technologies Pvt Ltd (Feb 2025 – Present)",
  "location": "Trichy, Tamil Nadu",
  "education": [
    "M.Sc. Computer Science (77%) - Bishop Heber College, Trichy (2021–2023)",
    "B.Sc. Computer Science (78%) - Bishop Heber College, Trichy (2018–2021)"
  ],
  "certifications": [
    "Java Full Stack Development - Softlogic Institute",
    "Java Fundamentals - IBM Developer Skills Network / IBMCE"
  ]
}`;

const yamlImpact = `verified_resume_highlights:
  backend_apis: "10+ RESTful APIs (-25% response latency)"
  frontend_ui: "Vue.js & Quasar (+20–30% render performance)"
  database: "MySQL & PostgreSQL (up to 40% faster queries)"
  payments_and_auth: "Stripe (-15% errors) & JWT (-90% unauthorized risk)"
  reliability: "30+ bugs resolved (-40% prod issues) · 99% uptime"`;

const SlideCardContent = ({ slide }) => (
  <div className="space-y-4">
    <div>
      <span className="mono text-[10px] tracking-[0.2em] uppercase font-bold text-[#ff784e]">
        {slide.num} {'//'} {slide.eyebrow}
      </span>
      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white mt-1 tracking-tight">
        {slide.title}
      </h3>
    </div>

    <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">{slide.body}</p>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
      {slide.cards.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.title}
            className="p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08]"
          >
            <div className="flex items-center gap-2 mb-1.5">
              <Icon style={{ color: item.accent, fontSize: 13 }} />
              <h4 className="text-white text-xs font-bold">{item.title}</h4>
            </div>
            <p className="text-zinc-400 text-[11px] leading-relaxed">{item.desc}</p>
          </div>
        );
      })}
    </div>
  </div>
);

const About = () => {
  const isDesktop = useIsDesktop();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const [slideIdx, setSlideIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!isDesktop) return;
    const next = latest < 0.34 ? 0 : latest < 0.68 ? 1 : 2;
    if (next !== slideIdx) setSlideIdx(next);
  });

  const currentSlide = STORY_SLIDES[slideIdx];
  const showYaml = slideIdx >= 1;

  const copyCode = () => {
    navigator.clipboard.writeText(showYaml ? yamlImpact : jsonProfile);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`relative bg-[#0d0d0f] ${isDesktop ? 'h-[240vh]' : 'py-16'}`}
    >
      <div className="section-divider" />

      <div
        className={
          isDesktop
            ? 'sticky top-0 h-screen flex flex-col justify-center overflow-hidden pt-20 pb-4'
            : 'relative pt-8'
        }
      >
        {/* Pre-mounted GPU cross-fade images (Zero decode stutter on scroll) */}
        {isDesktop && (
          <div className="absolute inset-0 pointer-events-none">
            {STORY_SLIDES.map((s, idx) => (
              <img
                key={s.id}
                src={s.bgImage}
                alt=""
                aria-hidden="true"
                decoding="async"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                  idx === slideIdx ? 'opacity-15' : 'opacity-0'
                }`}
              />
            ))}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 60% 50%, transparent 10%, rgba(13,13,15,0.94) 78%)',
              }}
            />
          </div>
        )}

        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 md:px-12 space-y-5">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="mono text-[11px] text-[#ff5722] tracking-[0.24em] uppercase mb-1.5 font-bold flex items-center gap-2">
                <span className="w-2 h-2 bg-[#ff5722] inline-block" />
                <span>02 — PROFILE, EDUCATION & CREDENTIALS</span>
              </p>
              <h2 className="font-poster uppercase text-3xl sm:text-5xl md:text-[3.4rem] tracking-tight text-white leading-[0.95]">
                ABOUT <span className="text-zinc-500">& BACKGROUND</span>
              </h2>
            </div>

            <div className="flex items-center gap-4">
              {isDesktop ? (
                <div className="w-44 space-y-1.5">
                  <div className="flex justify-between mono text-[10px] text-zinc-400">
                    <span>SCROLL PROGRESS</span>
                    <span className="text-white font-bold">
                      {currentSlide.num} / 0{STORY_SLIDES.length}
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
                  Swipe cards →
                </span>
              )}

              <a
                href="/resume.pdf"
                download="Karthikeyan_S_Resume.pdf"
                data-cursor="button"
                data-cursor-text="PDF"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 bg-white text-[#0d0d0f] hover:bg-[#ff5722] hover:text-white transition-colors mono text-[11px] font-bold uppercase tracking-wider"
              >
                <FaDownload size={10} />
                <span>Resume</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-6 lg:gap-8 items-stretch">
            {/* LEFT: Desktop GPU-Crossfade Story Stage OR Mobile Native Touch Snap-Carousel */}
            {isDesktop ? (
              <div className="atelier-card rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[370px]">
                {STORY_SLIDES.map((s, idx) => (
                  <img
                    key={s.id}
                    src={s.bgImage}
                    alt=""
                    aria-hidden="true"
                    decoding="async"
                    className={`absolute inset-0 w-full h-full object-cover object-center pointer-events-none transition-all duration-500 ${
                      idx === slideIdx ? 'opacity-45 scale-100' : 'opacity-0 scale-105'
                    }`}
                  />
                ))}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(13,13,16,0.92) 0%, rgba(13,13,16,0.8) 55%, rgba(13,13,16,0.62) 100%)',
                  }}
                />
                <div
                  className="absolute top-0 left-0 right-0 h-[2.5px] z-20"
                  style={{ background: `linear-gradient(90deg, ${currentSlide.accent}, transparent)` }}
                />

                <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-3.5 mb-4">
                  <div className="flex items-center gap-2 flex-wrap">
                    {STORY_SLIDES.map((s, idx) => (
                      <span
                        key={s.id}
                        className={`mono text-[10px] px-2.5 py-1 rounded-md transition-colors ${
                          idx === slideIdx
                            ? 'bg-[#ff5722] text-white font-bold'
                            : 'bg-white/[0.04] text-zinc-500'
                        }`}
                      >
                        {s.num} {s.tab}
                      </span>
                    ))}
                  </div>
                  <span className="mono text-[10px] text-zinc-500">Scroll ↓</span>
                </div>

                <div className="relative z-10 my-auto">
                  <AnimatePresence mode="sync" initial={false}>
                    <motion.div
                      key={currentSlide.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, position: 'absolute', inset: 0 }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                    >
                      <SlideCardContent slide={currentSlide} />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-5 px-5">
                {STORY_SLIDES.map((slide) => (
                  <div
                    key={slide.id}
                    className="snap-center flex-shrink-0 w-[88vw] sm:w-[75vw] atelier-card rounded-2xl p-5 relative overflow-hidden"
                  >
                    <img
                      src={slide.bgImage}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(13,13,16,0.93) 0%, rgba(13,13,16,0.82) 100%)',
                      }}
                    />
                    <div className="relative z-10">
                      <SlideCardContent slide={slide} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* RIGHT: Resume JSON/YAML Spec + Exact Resume Technical List */}
            <div className="flex flex-col justify-between gap-4">
              <div className="terminal flex-1 flex flex-col">
                <div className="terminal-header justify-between">
                  <div className="flex items-center gap-2">
                    <div className="terminal-dot bg-[#ff5722]" />
                    <div className="terminal-dot bg-amber-400/80" />
                    <div className="terminal-dot bg-emerald-400/80" />
                    <span className="mono text-[11px] text-zinc-300 ml-2 font-semibold">
                      {showYaml ? 'verified_metrics.yml' : 'resume_profile.json'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={copyCode}
                    data-cursor="button"
                    data-cursor-text={copied ? 'COPIED' : 'COPY'}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] mono text-zinc-300 hover:text-white bg-white/[0.05] border border-white/[0.08] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <FaCheck className="text-emerald-400" size={9} />
                        <span className="text-emerald-400 font-bold">Copied</span>
                      </>
                    ) : (
                      <>
                        <FaCopy size={9} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-4 sm:p-5 mono text-[11px] sm:text-xs leading-relaxed overflow-x-auto text-zinc-300 flex-1 flex items-center">
                  <pre className="w-full">
                    {showYaml ? (
                      <code
                        dangerouslySetInnerHTML={{
                          __html: yamlImpact
                            .replace(/^(\s*[a-zA-Z0-9_]+):/gm, '<span class="code-keyword">$1</span>:')
                            .replace(/"(.*?)"/g, '<span class="code-string">"$1"</span>'),
                        }}
                      />
                    ) : (
                      <code
                        dangerouslySetInnerHTML={{
                          __html: jsonProfile
                            .replace(/"(.*?)":/g, '<span class="code-keyword">"$1"</span>:')
                            .replace(/: "(.*?)"/g, ': <span class="code-string">"$1"</span>'),
                        }}
                      />
                    )}
                  </pre>
                </div>
              </div>

              <div className="p-4 rounded-2xl atelier-card">
                <p className="mono text-[10px] text-zinc-400 uppercase tracking-[0.2em] mb-2.5">
                  Technical Stack (From Resume)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {RESUME_TECH_LIST.map((c) => (
                    <span
                      key={c}
                      className="mono text-[10px] px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.07] text-zinc-200"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
