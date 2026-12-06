import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaSearch, FaTimes, FaArrowRight, FaCopy, FaCheck,
  FaFileDownload, FaGlobe, FaLinkedin, FaEnvelope,
} from 'react-icons/fa';

const COMMANDS = [
  { id: 'home', label: 'Go to Overview', hint: '01', type: 'section', href: '#home' },
  { id: 'about', label: 'Go to About & Credentials', hint: '02', type: 'section', href: '#about' },
  { id: 'experience', label: 'Go to Experience Slides', hint: '03', type: 'section', href: '#experience' },
  { id: 'projects', label: 'Go to Featured Projects', hint: '04', type: 'section', href: '#projects' },
  { id: 'skills', label: 'Go to Technical Skills', hint: '05', type: 'section', href: '#skills' },
  { id: 'contact', label: 'Go to Contact', hint: '06', type: 'section', href: '#contact' },
  { id: 'copy-email', label: 'Copy Email (karthikeyancs10@gmail.com)', hint: 'COPY', type: 'copy', value: 'karthikeyancs10@gmail.com' },
  { id: 'resume', label: 'Download Official Resume (PDF)', hint: 'PDF', type: 'download', href: '/resume.pdf' },
  { id: 'linkedin', label: 'Open LinkedIn Profile', hint: 'EXT', type: 'external', href: 'https://www.linkedin.com/in/karthikeyanssd' },
  { id: 'portfolio', label: 'Open Live Portfolio Link', hint: 'EXT', type: 'external', href: 'https://portfoliosk-react.vercel.app/' },
];

const CommandPalette = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
        else onClose('toggle');
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const filtered = COMMANDS.filter((c) =>
    c.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  const runCommand = (cmd) => {
    if (cmd.type === 'section') {
      const el = document.querySelector(cmd.href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      onClose();
    } else if (cmd.type === 'copy') {
      navigator.clipboard.writeText(cmd.value);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        onClose();
      }, 900);
    } else if (cmd.type === 'download') {
      const link = document.createElement('a');
      link.href = cmd.href;
      link.download = 'Karthikeyan_S_Resume.pdf';
      link.click();
      onClose();
    } else if (cmd.type === 'external') {
      window.open(cmd.href, '_blank', 'noopener,noreferrer');
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => onClose()}
          className="fixed inset-0 z-[9990] bg-black/75 backdrop-blur-md flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl overflow-hidden bg-[#121216]/95 border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08]">
              <FaSearch className="text-[#ff5722] text-sm flex-shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section or action..."
                className="w-full bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
              />
              <button
                type="button"
                onClick={() => onClose()}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white bg-white/[0.05] text-xs cursor-pointer"
                aria-label="Close command palette"
              >
                <FaTimes size={11} />
              </button>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs mono text-zinc-500">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((cmd) => (
                  <button
                    key={cmd.id}
                    type="button"
                    onClick={() => runCommand(cmd)}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-xs sm:text-sm text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-all group cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <span className="mono text-[10px] px-2 py-0.5 rounded-md bg-white/[0.05] text-[#ff784e] border border-white/[0.07] font-semibold">
                        {cmd.hint}
                      </span>
                      <span className="font-medium">
                        {cmd.id === 'copy-email' && copied ? 'Email Copied to Clipboard!' : cmd.label}
                      </span>
                    </span>

                    <span className="text-zinc-500 group-hover:text-[#ff5722] transition-colors">
                      {cmd.type === 'copy' ? (
                        copied ? <FaCheck size={11} className="text-emerald-400" /> : <FaCopy size={11} />
                      ) : cmd.type === 'download' ? (
                        <FaFileDownload size={11} />
                      ) : cmd.id === 'portfolio' ? (
                        <FaGlobe size={12} />
                      ) : cmd.id === 'linkedin' ? (
                        <FaLinkedin size={12} />
                      ) : (
                        <FaArrowRight size={10} />
                      )}
                    </span>
                  </button>
                ))
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-white/[0.07] flex items-center justify-between text-[10px] mono text-zinc-500 bg-white/[0.02]">
              <span className="flex items-center gap-2">
                <FaEnvelope className="text-[#ff5722]" />
                karthikeyancs10@gmail.com
              </span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
