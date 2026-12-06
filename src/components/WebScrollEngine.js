import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const SECTIONS = [
  { id: 'home',       label: 'Overview',   index: '01' },
  { id: 'about',      label: 'About',      index: '02' },
  { id: 'experience', label: 'Experience', index: '03' },
  { id: 'projects',   label: 'Projects',   index: '04' },
  { id: 'skills',     label: 'Skills',     index: '05' },
  { id: 'contact',    label: 'Contact',    index: '06' },
];

/* Pure GPU scroll progress & IntersectionObserver chapter rail (0 scroll-frame re-renders) */
const WebScrollEngine = () => {
  const { scrollYProgress } = useScroll();
  const [activeSection, setActiveSection] = useState('home');

  const railFillScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const dotY = useTransform(scrollYProgress, [0, 1], [0, 260]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );

    SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Top GPU-composited progress hairline */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-white/[0.04]">
        <motion.div
          style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
          className="w-full h-full will-change-transform bg-gradient-to-r from-[#ff5722] via-[#ff8a65] to-white"
        />
      </div>

      {/* Right Edge Chapter Rail (Desktop XL+) */}
      <div className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center select-none">
        <div className="relative w-7 h-[274px] flex items-center justify-center">
          <div className="absolute top-0 bottom-0 w-[1px] bg-white/[0.08] rounded-full" />

          <motion.div
            style={{ scaleY: railFillScaleY, transformOrigin: 'top' }}
            className="absolute top-0 bottom-0 w-[1.5px] rounded-full bg-gradient-to-b from-[#ff5722] to-[#ff8a65] will-change-transform"
          />

          <motion.div
            style={{ y: dotY }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#0d0d0f] border border-[#ff5722] flex items-center justify-center z-20 pointer-events-none will-change-transform"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-[#ff5722]" />
          </motion.div>

          <div className="absolute inset-0 flex flex-col justify-between items-center py-2">
            {SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <div key={sec.id} className="relative flex items-center group">
                  <div className="absolute right-8 px-3 py-1 rounded-lg bg-[#141418] border border-white/10 text-[10px] mono font-medium tracking-wider text-zinc-200 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center gap-2">
                    <span className="text-[#ff5722]">{sec.index}</span>
                    <span>{sec.label}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    data-cursor="button"
                    data-cursor-text={sec.label.toUpperCase()}
                    aria-label={`Scroll to ${sec.label}`}
                    className={`relative w-4 h-4 rounded-full flex items-center justify-center transition-transform cursor-pointer ${
                      isActive ? 'scale-125' : 'scale-90 hover:scale-110 opacity-55 hover:opacity-100'
                    }`}
                  >
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${
                        isActive ? 'bg-[#ff5722]' : 'bg-zinc-600 group-hover:bg-zinc-200'
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default WebScrollEngine;
