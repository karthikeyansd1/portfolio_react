import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaFileDownload, FaArrowRight, FaTerminal } from 'react-icons/fa';

const navItems = [
  { id: 'projects',   label: 'WORKS',      href: '#projects' },
  { id: 'about',      label: 'ABOUT',      href: '#about' },
  { id: 'experience', label: 'EXPERIENCE', href: '#experience' },
  { id: 'skills',     label: 'SKILLS',     href: '#skills' },
  { id: 'contact',    label: 'CONTACT',    href: '#contact' },
];

const Navbar = ({ onOpenPalette }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 36;
      setScrolled((prev) => (prev !== next ? next : prev));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Off-main-thread section tracking (zero offsetTop layout thrashing)
    const sectionIds = ['home', ...navItems.map((i) => i.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled ? 'bg-[#0d0d0f]/95 border-b border-white/[0.08]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 py-4 flex items-center justify-between">
        <a
          href="#home"
          data-cursor="button"
          data-cursor-text="TOP"
          className="font-poster text-xl sm:text-2xl tracking-wider text-white hover:text-[#ff5722] transition-colors flex items-center gap-1"
        >
          <span>KARTHI</span>
          <span className="text-[#ff5722]">.</span>
        </a>

        <div className="hidden md:flex items-center gap-7 lg:gap-9">
          {navItems.map((item) => {
            const isCurrent = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                data-cursor="hover"
                data-cursor-text={item.label}
                className={`relative mono text-[11px] font-semibold tracking-[0.18em] transition-colors ${
                  isCurrent ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
                {isCurrent && (
                  <motion.span
                    layoutId="navDot"
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#ff5722]"
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenPalette}
            data-cursor="button"
            data-cursor-text="JUMP"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 border border-white/[0.1] bg-white/[0.03] hover:border-[#ff5722]/50 text-zinc-300 hover:text-white mono text-[10px] transition-colors cursor-pointer"
            title="Quick Jump (Ctrl+K)"
          >
            <FaTerminal size={9} className="text-[#ff5722]" />
            <span>CTRL+K</span>
          </button>

          <a
            href="/resume.pdf"
            download="Karthikeyan_S_Resume.pdf"
            data-cursor="button"
            data-cursor-text="CV"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 border border-white/[0.1] bg-white/[0.03] hover:border-[#ff5722]/50 text-zinc-200 hover:text-white mono text-[10px] font-semibold tracking-wider uppercase transition-colors cursor-pointer"
          >
            <FaFileDownload size={10} className="text-[#ff5722]" />
            <span>CV</span>
          </a>

          <a
            href="#contact"
            data-cursor="button"
            data-cursor-text="TALK"
            className="inline-flex items-center border border-white/[0.14] bg-[#141418] hover:border-[#ff5722] transition-colors cursor-pointer group"
          >
            <span className="w-8 h-8 sm:w-9 sm:h-9 bg-[#ff5722] flex items-center justify-center text-white group-hover:bg-[#ff6d3d] transition-colors">
              <FaArrowRight size={10} />
            </span>
            <span className="px-3 sm:px-4 mono text-[10px] sm:text-[11px] font-bold tracking-[0.16em] text-white uppercase">
              LET'S TALK
            </span>
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-9 h-9 flex items-center justify-center border border-white/10 bg-white/[0.04] text-zinc-200 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <HiX size={18} className="text-[#ff5722]" /> : <HiMenu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden mx-4 mb-4 p-3 bg-[#121216] border border-white/10 space-y-1"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2.5 mono text-xs font-semibold tracking-wider text-zinc-200 hover:bg-white/[0.05] hover:text-[#ff5722]"
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
