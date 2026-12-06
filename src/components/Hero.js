import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaArrowDown, FaLinkedin, FaGlobe, FaFileDownload } from 'react-icons/fa';

const Hero = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const haloRotate = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const nameX = useTransform(scrollYProgress, [0, 1], ['0%', '-3%']);
  const stampRotate = useTransform(scrollYProgress, [0, 1], [0, 75]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#0d0d0f] pt-20 sm:pt-24 pb-5"
    >
      {/* Pure Radial Glow (Zero CSS filter: blur overhead) */}
      <div
        className="absolute -top-10 right-0 w-[620px] h-[620px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 65% 42%, rgba(255, 87, 34, 0.16) 0%, rgba(255, 87, 34, 0.04) 45%, transparent 72%)',
        }}
      />

      {/* MAIN 2-COLUMN EDITORIAL GRID */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-5 sm:px-8 md:px-12 my-auto py-4 grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] items-center gap-8 lg:gap-10">
        {/* LEFT */}
        <div className="space-y-4 sm:space-y-5 z-20">
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5"
          >
            <span className="w-2.5 h-2.5 bg-[#ff5722] inline-block" />
            <span className="mono text-[10px] sm:text-xs font-bold tracking-[0.22em] text-zinc-200 uppercase">
              FULL STACK DEVELOPER · PYTHON, DJANGO & VUE.JS
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="font-poster uppercase leading-[0.94] tracking-tight text-[2.5rem] sm:text-[3.5rem] md:text-[4rem] xl:text-[4.45rem] select-none"
          >
            <div>
              <span className="text-white">SYSTEMS </span>
              <span className="text-zinc-500">BUILT</span>
            </div>
            <div className="text-zinc-500">FOR PRODUCTION</div>
            <div className="text-zinc-500">RELIABILITY</div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-lg"
          >
            Full Stack Developer with approximately{' '}
            <span className="text-white font-semibold">1.9 years</span> of experience building and maintaining production web applications using{' '}
            <span className="text-zinc-200 font-medium">
              Python, Django, Django REST Framework, Vue.js, and Quasar Framework
            </span>
            . Delivered 10+ RESTful APIs, optimized MySQL and PostgreSQL schemas, and resolved 30+ production bugs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <a
              href="#projects"
              data-cursor="button"
              data-cursor-text="SCROLL"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#0d0d0f] hover:bg-[#ff5722] hover:text-white transition-colors mono text-[11px] font-bold tracking-wider uppercase cursor-pointer"
            >
              <span>Explore Projects</span>
              <FaArrowDown size={10} />
            </a>

            <a
              href="/resume.pdf"
              download="Karthikeyan_S_Resume.pdf"
              data-cursor="button"
              data-cursor-text="PDF"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/15 bg-[#141418] text-zinc-200 hover:border-[#ff5722] hover:text-white transition-colors mono text-[11px] font-semibold tracking-wider uppercase cursor-pointer"
            >
              <FaFileDownload size={10} className="text-[#ff5722]" />
              <span>Resume</span>
            </a>

            <div className="flex items-center gap-2 ml-1">
              <a
                href="https://www.linkedin.com/in/karthikeyanssd"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 border border-white/15 bg-[#141418] flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#ff5722] transition-colors"
              >
                <FaLinkedin size={14} />
              </a>
              <a
                href="https://portfoliosk-react.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Portfolio Website"
                className="w-9 h-9 border border-white/15 bg-[#141418] flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#ff5722] transition-colors"
              >
                <FaGlobe size={14} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* RIGHT: GPU-Friendly Concentric Circular Studio Portal */}
        <div className="relative flex items-center justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-[265px] h-[265px] sm:w-[325px] sm:h-[325px] lg:w-[355px] lg:h-[355px] flex items-center justify-center"
          >
            {/* Outer Scroll-Linked Dashed Ring */}
            <motion.div
              style={{ rotate: haloRotate }}
              className="absolute inset-0 rounded-full border border-dashed border-[#ff5722]/45 pointer-events-none will-change-transform"
            />

            {/* Static Concentric Vermilion Sun Aura Ring */}
            <div
              className="absolute inset-3 rounded-full pointer-events-none"
              style={{
                background:
                  'conic-gradient(from 210deg, #ff5722, #ff8a65, rgba(255,87,34,0.18), #ff5722)',
                padding: '2.5px',
              }}
            >
              <div className="w-full h-full rounded-full bg-[#0d0d0f]" />
            </div>

            {/* Circular Portrait Frame */}
            <motion.div
              style={{ scale: portraitScale }}
              className="relative z-10 w-[225px] h-[225px] sm:w-[280px] sm:h-[280px] lg:w-[308px] lg:h-[308px] rounded-full overflow-hidden border border-white/15 bg-[#121216] shadow-2xl will-change-transform"
              data-cursor="3d"
              data-cursor-text="KARTHIK"
            >
              <img
                src="/mypic.jpg"
                alt="Karthikeyan S - Full Stack Developer"
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-top block"
                style={{
                  filter: 'contrast(1.06) saturate(0.84) sepia(0.14) brightness(0.93)',
                }}
              />
              <div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 44%, transparent 48%, rgba(13,13,15,0.58) 78%, rgba(13,13,15,0.92) 100%)',
                }}
              />
            </motion.div>

            {/* Floating Circular "HIRE ME NOW" Stamp */}
            <motion.a
              href="#contact"
              style={{ rotate: stampRotate }}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
              data-cursor="button"
              data-cursor-text="HIRE"
              className="absolute bottom-2 left-0 sm:bottom-3 sm:-left-3 z-30 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#ff5722] hover:bg-[#ff6d3d] shadow-xl flex flex-col items-center justify-center text-center text-white cursor-pointer transition-colors border-[3px] border-[#0d0d0f] will-change-transform"
            >
              <span className="mono text-[8px] sm:text-[9px] font-extrabold tracking-[0.14em] uppercase leading-tight px-2">
                HIRE ME NOW
              </span>
              <FaArrowDown size={9} className="mt-1 opacity-90" />
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* CLEAN NON-OVERLAPPING POSTER NAME FOOTER BAND */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 md:px-12 mt-2 sm:mt-4 pointer-events-none select-none overflow-hidden">
        <motion.div
          style={{ x: nameX }}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-end justify-between gap-4 border-t border-b border-white/[0.08] py-2.5 sm:py-3 will-change-transform"
        >
          <h1 className="font-poster uppercase text-white leading-[0.86] tracking-tight text-[11.5vw] sm:text-[9vw] lg:text-[6.8rem] xl:text-[7.6rem] whitespace-nowrap">
            KARTHIKEYAN <span className="text-[#ff5722]">S</span>
          </h1>
        </motion.div>

        <div className="pt-2.5 flex items-center justify-between mono text-[10px] text-zinc-500 uppercase tracking-[0.18em]">
          <span>InfiniTechX Technologies Pvt Ltd · 1.9 Years Exp.</span>
          <span className="text-zinc-300 flex items-center gap-2">
            Scroll Down for Animated Slides <FaArrowDown size={9} className="text-[#ff5722]" />
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
