import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGlobe, FaEnvelope, FaCode, FaArrowUp } from 'react-icons/fa';

const Footer = () => {
  const links = [
    { label: 'Overview', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#0d0d0f] border-t border-white/[0.08]">
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#ff5722] font-poster text-base text-white">
                KS
              </div>
              <div>
                <span className="font-display font-bold text-white text-base tracking-tight block">
                  Karthikeyan S
                </span>
                <span className="mono text-[10px] text-[#ff784e] tracking-wider uppercase">
                  Full Stack Developer
                </span>
              </div>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-xs">
              Full Stack Developer specializing in Python, Django, Django REST Framework, Vue.js 3, Quasar Framework, MySQL, and PostgreSQL.
            </p>

            <div className="flex gap-2 pt-1">
              {[
                { Icon: FaLinkedin, href: 'https://www.linkedin.com/in/karthikeyanssd', label: 'LinkedIn' },
                { Icon: FaGlobe, href: 'https://portfoliosk-react.vercel.app/', label: 'Portfolio' },
                { Icon: FaEnvelope, href: 'mailto:karthikeyancs10@gmail.com', label: 'Email' },
              ].map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ y: -2, scale: 1.08 }}
                  data-cursor="button"
                  data-cursor-text={label.toUpperCase()}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-zinc-300 hover:text-[#ff5722] bg-white/[0.04] border border-white/[0.08] hover:border-[#ff5722]/45 transition-colors"
                >
                  <Icon size={14} />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <p className="mono text-[11px] text-[#ff5722] uppercase tracking-widest mb-4 font-bold">
              Sections
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  data-cursor="hover"
                  className="mono text-xs text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5 py-1"
                >
                  <span className="text-[#ff5722]">▸</span> {l.label}
                </a>
              ))}
            </div>
          </div>

          <div className="sm:col-span-2 md:col-span-1 space-y-4">
            <div className="flex items-center justify-between">
              <p className="mono text-[11px] text-[#ff5722] uppercase tracking-widest font-bold">
                Details
              </p>
              <motion.button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                whileHover={{ y: -2 }}
                data-cursor="button"
                data-cursor-text="TOP"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg mono text-[10px] text-zinc-200 bg-white/[0.05] border border-white/[0.1] hover:border-[#ff5722]/50 cursor-pointer"
              >
                <span>Back to Top</span>
                <FaArrowUp size={9} className="text-[#ff5722]" />
              </motion.button>
            </div>

            <div className="terminal rounded-xl">
              <div className="p-4 mono text-[11px] leading-5 space-y-1 bg-[#0b0b0e] text-zinc-300">
                <p>
                  <span className="code-keyword">const</span>{' '}
                  <span className="code-function">profile</span> = &#123;
                </p>
                <p className="pl-4">
                  <span className="code-var">role</span>:{' '}
                  <span className="code-string">"Full Stack Developer"</span>,
                </p>
                <p className="pl-4">
                  <span className="code-var">location</span>:{' '}
                  <span className="code-string">"Trichy, Tamil Nadu"</span>,
                </p>
                <p className="pl-4">
                  <span className="code-var">experience</span>:{' '}
                  <span className="code-string">"1.9 Years"</span>
                </p>
                <p>&#125;;</p>
              </div>
            </div>
          </div>
        </div>

        <div className="py-5 border-y border-white/[0.06] overflow-hidden select-none text-center">
          <p className="font-poster text-4xl sm:text-6xl md:text-7xl tracking-wider text-white/[0.06] uppercase">
            KARTHIKEYAN <span className="text-[#ff5722]/20">S</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 text-center sm:text-left">
          <p className="mono text-xs text-zinc-400 flex items-center justify-center gap-1.5">
            Built with <FaCode className="text-[#ff5722]" size={11} /> by{' '}
            <span className="text-white font-semibold">Karthikeyan S</span>
          </p>
          <p className="mono text-xs text-zinc-500">
            © {new Date().getFullYear()} Karthikeyan S. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
