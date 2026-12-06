import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

const SECTIONS = [
  { id: 'home',       label: 'Overview',   index: '01' },
  { id: 'about',      label: 'Story',      index: '02' },
  { id: 'experience', label: 'Impact',     index: '03' },
  { id: 'projects',   label: 'Works',      index: '04' },
  { id: 'skills',     label: 'Skills',     index: '05' },
  { id: 'contact',    label: 'Contact',    index: '06' },
];

const WebScrollEngine = () => {
  const { scrollYProgress } = useScroll();
  const [activeSection, setActiveSection] = useState('home');
  const [percent, setPercent] = useState(0);

  const smoothProgress = useSpring(scrollYProgress, { damping: 28, stiffness: 240, mass: 0.45 });
  const progressWidth = useTransform(smoothProgress, [0, 1], ['0%', '100%']);
  const activeTop = useTransform(smoothProgress, [0, 1], ['0%', '88%']);

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => setPercent(Math.round(v * 100)));
    return () => unsub();
  }, [scrollYProgress]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection((prev) => (prev !== SECTIONS[i].id ? SECTIONS[i].id : prev));
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-white/[0.04]">
        <motion.div style={{ width: progressWidth }} className="h-full relative">
          <div
            className="w-full h-full"
            style={{
              background: 'linear-gradient(90deg, #ff5722 0%, #ff8a65 70%, #ffffff 100%)',
              boxShadow: '0 0 12px rgba(255, 87, 34, 0.7)',
            }}
          />
          <div className="absolute top-1/2 -translate-y-1/2 -right-1 w-2 h-2 rounded-full bg-white shadow-[0_0_8px_#ff5722]" />
        </motion.div>
      </div>

      <div className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3 select-none">
        <span className="mono text-[9px] text-zinc-500 tracking-[0.2em]">
          {String(percent).padStart(2, '0')}%
        </span>

        <div className="relative w-7 h-[280px] flex items-center justify-center">
          <div className="absolute top-0 bottom-0 w-[1px] bg-white/[0.08] rounded-full" />

          <motion.div
            style={{
              height: progressWidth,
              background: 'linear-gradient(180deg, #ff5722, #ff8a65)',
              boxShadow: '0 0 10px rgba(255, 87, 34, 0.5)',
            }}
            className="absolute top-0 w-[1.5px] rounded-full"
          />

          <motion.div
            style={{
              position: 'absolute',
              top: activeTop,
              left: '50%',
              x: '-50%',
            }}
            className="w-3.5 h-3.5 rounded-full bg-[#0d0d0f] border border-[#ff5722] shadow-[0_0_10px_rgba(255,87,34,0.7)] flex items-center justify-center z-20 pointer-events-none"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-[#ff5722]" />
          </motion.div>

          <div className="absolute inset-0 flex flex-col justify-between items-center py-2">
            {SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <div key={sec.id} className="relative flex items-center group">
                  <div className="absolute right-8 px-3 py-1 rounded-lg bg-[#141418]/95 border border-white/10 backdrop-blur-md shadow-xl text-[10px] mono font-medium tracking-wider text-zinc-200 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none -translate-x-1 group-hover:translate-x-0 flex items-center gap-2">
                    <span className="text-[#ff5722]">{sec.index}</span>
                    <span>{sec.label}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    data-cursor="button"
                    data-cursor-text={sec.label.toUpperCase()}
                    aria-label={`Scroll to ${sec.label}`}
                    className={`relative w-4 h-4 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      isActive ? 'scale-125' : 'scale-90 hover:scale-110 opacity-55 hover:opacity-100'
                    }`}
                  >
                    <div
                      className={`w-1.5 h-1.5 rounded-full transition-all ${
                        isActive ? 'bg-[#ff5722] shadow-[0_0_10px_#ff5722]' : 'bg-zinc-600 group-hover:bg-zinc-200'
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
