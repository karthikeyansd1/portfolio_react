import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IntroCurtain = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 600;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          if (onComplete) onComplete();
        }, 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.77, 0, 0.175, 1] },
          }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100000] bg-[#0a0a0c] flex flex-col justify-between p-6 sm:p-12 cursor-pointer select-none"
        >
          <div className="flex items-center justify-between text-[11px] mono text-zinc-400 tracking-[0.22em] uppercase">
            <span>KARTHIKEYAN S {'//'} FULL STACK</span>
            <span className="text-[#ff5722]">2026</span>
          </div>

          <div className="flex flex-col items-center justify-center text-center my-auto space-y-2">
            <motion.h2
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="font-poster text-5xl sm:text-7xl tracking-wider text-white uppercase"
            >
              KARTHI<span className="text-[#ff5722]">.DEV</span>
            </motion.h2>
            <p className="mono text-[10px] text-zinc-500 tracking-[0.25em] uppercase">
              Scroll-Driven Engineering Portfolio
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-end justify-between">
              <span className="mono text-[10px] text-zinc-500 tracking-[0.2em] uppercase">
                Click to Enter
              </span>
              <span className="font-poster text-3xl sm:text-4xl tabular-nums text-white">
                {String(progress).padStart(2, '0')}
                <span className="text-[#ff5722]">%</span>
              </span>
            </div>
            <div className="h-[2px] w-full bg-white/[0.08] overflow-hidden">
              <div
                className="h-full transition-none"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #ff5722 0%, #ff8a65 100%)',
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroCurtain;
