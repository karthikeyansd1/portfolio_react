import React, { useState, useRef, useEffect } from 'react';
import {
  motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent,
} from 'framer-motion';
import { FaCheckCircle, FaExpandAlt, FaTimes } from 'react-icons/fa';
import useIsDesktop from '../hooks/useIsDesktop';

const PROJECTS = [
  {
    id: 1,
    num: '01',
    title: 'Property Management System (PMS)',
    period: 'Feb 2025 – Present',
    accent: '#ff5722',
    headlineMetric: '60% Process Efficiency',
    description:
      'Architected a full-stack property management platform automating tenant tracking, rent collection, and maintenance workflows, improving overall process efficiency by 60%.',
    technologies: [
      'Python', 'Django', 'Django REST Framework', 'Vue.js 3',
      'Quasar Framework', 'MySQL/PostgreSQL', 'Django-Q',
    ],
    kpis: [
      { label: 'Process Efficiency', value: '+60%' },
      { label: 'Digital Leases', value: '100%' },
      { label: 'Paperwork Cut', value: '-80%' },
      { label: 'Calc Time Saved', value: '-50%' },
    ],
    features: [
      'Built tenant and lease management modules enabling 100% digital lease records and cutting manual paperwork by 80%.',
      'Developed rent tracking and financial reporting dashboards with data visualizations, reducing manual calculation time by 50%.',
      'Designed a security-deposit-first payment gate and a disbursement summary UI in Vue.js/Quasar, including lazy-loaded, per-invoice reserve-fund and refill calculations.',
      'Built a maintenance request portal with real-time ticket status updates, increasing issue resolution speed by 30%.',
      'Redesigned the Reserve Fund module (owner list and property detail views) to new UI specifications while preserving existing business logic and API contracts.',
    ],
    visualSlides: [
      {
        image: '/images/pms-slide-1.jpg',
        tag: 'Property & Tenant Lifecycle',
        title: 'Tenant Tracking & 100% Digital Leases',
        caption: 'Automated property workflows cutting manual paperwork by 80%',
      },
      {
        image: '/images/pms-slide-2.jpg',
        tag: 'Financial Reporting & Reserve Fund',
        title: 'Rent Dashboards & Disbursement UI',
        caption: 'Lazy-loaded per-invoice reserve-fund calculations saving 50% time',
      },
      {
        image: '/images/pms-bg.jpg',
        tag: 'Maintenance & Payment Gate',
        title: 'Real-Time Maintenance & Deposit Gate',
        caption: 'Security-deposit-first payment gate & 30% faster ticket resolution',
      },
    ],
  },
  {
    id: 2,
    num: '02',
    title: 'Multi-Banking Secured System with Single Access',
    period: 'Mar 2024 – Present',
    accent: '#38bdf8',
    headlineMetric: 'Single-Login Portal',
    description:
      'Designed and developed a responsive multi-bank access portal allowing users to view accounts across banks through a single login, with admin-monitored operations.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Java', 'MySQL'],
    kpis: [
      { label: 'Access Flow', value: 'Single Login' },
      { label: 'Operations', value: 'Admin Monitored' },
      { label: 'Recovery', value: 'Email API' },
      { label: 'Database', value: 'MySQL' },
    ],
    features: [
      'Designed and developed a responsive multi-bank access portal allowing users to view accounts across banks through a single login, with admin-monitored operations.',
      'Implemented secure email-based password recovery and customization through backend APIs, improving account-recovery usability and security.',
    ],
    visualSlides: [
      {
        image: '/images/bank-slide-1.jpg',
        tag: 'Unified Authentication',
        title: 'Single-Login Multi-Bank Portal',
        caption: 'View accounts across banks securely through one consolidated login',
      },
      {
        image: '/images/bank-slide-2.jpg',
        tag: 'Backend Recovery APIs',
        title: 'Email-Based Password Recovery',
        caption: 'Secure backend API recovery improving usability & account protection',
      },
      {
        image: '/images/banking-bg.jpg',
        tag: 'Operations Oversight',
        title: 'Admin-Monitored Banking Operations',
        caption: 'Responsive cross-device portal built with Java, Bootstrap & MySQL',
      },
    ],
  },
];

/* Zero-lag GPU-Crossfade Image Gallery (All slide images stay pre-mounted for instant frame transition) */
const ProjectVisualGallery = ({ project, isActive }) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const slides = project.visualSlides;

  useEffect(() => {
    if (!isActive) return;
    const t = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 3400);
    return () => clearInterval(t);
  }, [isActive, slides.length]);

  const current = slides[slideIdx];

  return (
    <div className="rounded-2xl bg-[#0b0b0e] border border-white/[0.12] overflow-hidden shadow-2xl relative">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b0b0e]">
        {slides.map((s, idx) => {
          const active = idx === slideIdx;
          return (
            <div
              key={s.image}
              className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                active ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={s.image}
                alt={`${project.title} — ${s.title}`}
                decoding="async"
                className={`w-full h-full object-cover object-center block transition-transform duration-[3200ms] ease-out ${
                  active ? 'scale-100' : 'scale-105'
                }`}
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(11,11,14,0.95) 0%, rgba(11,11,14,0.3) 45%, rgba(11,11,14,0.1) 100%)',
                }}
              />
            </div>
          );
        })}

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-20">
          <span
            className="mono text-[10px] font-bold px-2.5 py-1 rounded-md bg-[#0d0d0f]/90 border border-white/15 uppercase tracking-wider"
            style={{ color: project.accent }}
          >
            {current.tag}
          </span>
          <span className="mono text-[10px] px-2.5 py-1 rounded-md bg-[#0d0d0f]/90 border border-white/10 text-zinc-200">
            0{slideIdx + 1} / 0{slides.length}
          </span>
        </div>

        <div className="absolute bottom-3 left-3 right-3 z-20">
          <div className="p-3 rounded-xl bg-[#0d0d0f]/90 border border-white/10 transition-all duration-300">
            <p className="font-display text-sm font-bold text-white leading-tight">{current.title}</p>
            <p className="text-[11px] text-zinc-300 mt-0.5">{current.caption}</p>
          </div>
        </div>
      </div>

      <div className="p-2.5 bg-[#121216] border-t border-white/[0.07] grid grid-cols-3 gap-2">
        {slides.map((s, idx) => (
          <div
            key={s.image}
            className={`relative h-10 rounded-lg overflow-hidden border transition-all duration-300 ${
              idx === slideIdx ? 'border-[#ff5722] opacity-100' : 'border-white/10 opacity-45'
            }`}
          >
            <img src={s.image} alt="" decoding="async" className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
};

const ProjectSlideCardContent = ({ proj, isActive, onInspect }) => (
  <div className="atelier-card rounded-2xl sm:rounded-3xl p-5 sm:p-7 relative overflow-hidden">
    <div
      className="absolute -top-24 -right-24 w-80 h-80 rounded-full pointer-events-none opacity-20"
      style={{
        background: `radial-gradient(circle, ${proj.accent}, transparent 70%)`,
      }}
    />
    <div
      className="absolute top-0 left-0 right-0 h-[3px] z-20"
      style={{ background: `linear-gradient(90deg, ${proj.accent}, transparent)` }}
    />

    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.06fr_0.94fr] gap-6 lg:gap-8 items-center">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className="mono text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider border"
            style={{
              background: `${proj.accent}1a`,
              color: proj.accent,
              borderColor: `${proj.accent}45`,
            }}
          >
            {proj.num} · {proj.headlineMetric}
          </span>
          <span className="mono text-[11px] text-zinc-400">{proj.period}</span>
        </div>

        <h3 className="font-display text-xl sm:text-3xl font-extrabold text-white tracking-tight">
          {proj.title}
        </h3>

        <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">{proj.description}</p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {proj.kpis.map((k) => (
            <div key={k.label} className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08]">
              <p className="font-display text-sm sm:text-base font-extrabold text-white">{k.value}</p>
              <p className="mono text-[9px] text-zinc-400 uppercase tracking-wider mt-0.5">{k.label}</p>
            </div>
          ))}
        </div>

        <div className="space-y-1.5">
          {proj.features.slice(0, 3).map((f) => (
            <div key={f} className="flex items-start gap-2 text-xs text-zinc-200">
              <FaCheckCircle className="mt-0.5 flex-shrink-0" style={{ color: proj.accent }} size={11} />
              <span>{f}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/[0.07]">
          <div className="flex flex-wrap gap-1.5">
            {proj.technologies.map((tech) => (
              <span
                key={tech}
                className="mono text-[10px] px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.08] text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onInspect(proj)}
            data-cursor="button"
            data-cursor-text="DETAILS"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#ff5722] hover:bg-[#ff6d3d] text-white mono text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-colors"
          >
            <FaExpandAlt size={10} />
            <span>Full Details</span>
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <span className="mono text-[10px] text-zinc-400 uppercase tracking-[0.18em]">
            {proj.title.split('(')[0].trim()} Showcase
          </span>
          <span className="mono text-[10px] text-[#ff784e]">Project {proj.num}</span>
        </div>
        <ProjectVisualGallery project={proj} isActive={isActive} />
      </div>
    </div>
  </div>
);

const DesktopProjectSlide = ({ proj, idx, scrollYProgress, isActive, onInspect }) => {
  const center = PROJECTS.length > 1 ? idx / (PROJECTS.length - 1) : 0;
  const scale = useTransform(
    scrollYProgress,
    [Math.max(0, center - 0.5), center, Math.min(1, center + 0.5)],
    [0.95, 1, 0.95]
  );

  return (
    <div style={{ width: `${100 / PROJECTS.length}%` }} className="px-2 sm:px-4 flex-shrink-0">
      <motion.div style={{ scale }} className="will-change-transform">
        <ProjectSlideCardContent proj={proj} isActive={isActive} onInspect={onInspect} />
      </motion.div>
    </div>
  );
};

const Projects = () => {
  const isDesktop = useIsDesktop();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Direct GPU scroll-linked transform (no heavy spring fighting trackpad velocity)
  const trackX = useTransform(scrollYProgress, [0.06, 0.94], ['0%', '-50%']);

  const [activeIdx, setActiveIdx] = useState(0);
  const [modalProject, setModalProject] = useState(null);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!isDesktop) return;
    const idx = latest < 0.5 ? 0 : 1;
    if (idx !== activeIdx) setActiveIdx(idx);
  });

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`relative bg-[#0d0d0f] ${isDesktop ? 'h-[220vh]' : 'py-16'}`}
    >
      <div className="section-divider" />

      <div
        className={
          isDesktop
            ? 'sticky top-0 h-screen flex flex-col justify-center overflow-hidden pt-20 pb-4'
            : 'relative pt-8'
        }
      >
        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 md:px-12 space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="mono text-[11px] text-[#ff5722] tracking-[0.24em] uppercase mb-1.5 font-bold flex items-center gap-2">
                <span className="w-2 h-2 bg-[#ff5722] inline-block" />
                <span>04 — PROJECTS (INTERACTIVE SHOWCASE)</span>
              </p>
              <h2 className="font-poster uppercase text-3xl sm:text-5xl md:text-[3.4rem] tracking-tight text-white leading-[0.95]">
                FEATURED SYSTEMS <span className="text-zinc-500">& PROJECTS</span>
              </h2>
            </div>

            {isDesktop ? (
              <div className="w-44 sm:w-56 space-y-1.5">
                <div className="flex justify-between mono text-[10px] text-zinc-400">
                  <span>SCROLL TO SLIDE →</span>
                  <span className="text-white font-bold">
                    0{activeIdx + 1} / 0{PROJECTS.length}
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
                Swipe projects →
              </span>
            )}
          </div>

          {isDesktop ? (
            <div className="overflow-hidden -mx-2 sm:-mx-4">
              <motion.div
                style={{ width: '200%', x: trackX }}
                className="flex items-center will-change-transform"
              >
                {PROJECTS.map((proj, idx) => (
                  <DesktopProjectSlide
                    key={proj.id}
                    proj={proj}
                    idx={idx}
                    scrollYProgress={scrollYProgress}
                    isActive={activeIdx === idx}
                    onInspect={setModalProject}
                  />
                ))}
              </motion.div>
            </div>
          ) : (
            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-5 px-5">
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="snap-center flex-shrink-0 w-[90vw] sm:w-[82vw]">
                  <ProjectSlideCardContent proj={proj} isActive={true} onInspect={setModalProject} />
                </div>
              ))}
            </div>
          )}

          {isDesktop && (
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2">
                {PROJECTS.map((p, idx) => (
                  <span
                    key={p.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIdx ? 'w-10 bg-[#ff5722]' : 'w-3 bg-white/20'
                    }`}
                  />
                ))}
              </div>
              <span className="mono text-[10px] text-zinc-400 uppercase tracking-widest">
                {PROJECTS[activeIdx].num} · {PROJECTS[activeIdx].title}
              </span>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {modalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalProject(null)}
            className="fixed inset-0 z-[9995] bg-black/80 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl atelier-card p-6 sm:p-8 relative max-h-[85vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setModalProject(null)}
                aria-label="Close modal"
                className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
              >
                <FaTimes size={13} />
              </button>

              <span className="mono text-[10px] text-[#ff5722] tracking-[0.22em] uppercase font-bold">
                Project {modalProject.num} {'//'} {modalProject.period}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1.5">
                {modalProject.title}
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed mt-3 mb-6">
                {modalProject.description}
              </p>

              <div className="space-y-2.5 mb-6">
                {modalProject.features.map((f) => (
                  <div
                    key={f}
                    className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-start gap-2.5 text-xs text-zinc-200 leading-relaxed"
                  >
                    <FaCheckCircle className="text-[#ff5722] mt-0.5 flex-shrink-0" size={12} />
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {modalProject.technologies.map((t) => (
                  <span
                    key={t}
                    className="mono text-[11px] px-3 py-1 rounded-lg bg-white/[0.05] border border-white/[0.08] text-zinc-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
