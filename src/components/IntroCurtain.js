import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* Lightweight CSS/GPU intro reveal with zero per-frame React state updates */
const IntroCurtain = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      if (onComplete) onComplete();
    }, 520);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.5, ease: [0.77, 0, 0.175, 1] },
          }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100000] bg-[#0a0a0c] flex flex-col justify-between p-6 sm:p-12 cursor-pointer select-none will-change-transform"
        >
          <div className="flex items-center justify-between text-[11px] mono text-zinc-400 tracking-[0.22em] uppercase">
            <span>KARTHIKEYAN S {'//'} FULL STACK</span>
            <span className="text-[#ff5722]">2026</span>
          </div>

          <div className="flex flex-col items-center justify-center text-center my-auto space-y-2">
            <motion.h2
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="font-poster text-5xl sm:text-7xl tracking-wider text-white uppercase"
            >
              KARTHI<span className="text-[#ff5722]">.DEV</span>
            </motion.h2>
            <p className="mono text-[10px] text-zinc-500 tracking-[0.25em] uppercase">
              Full Stack Developer Portfolio
            </p>
          </div>

          <div className="space-y-2">
            <div className="h-[2px] w-full bg-white/[0.08] overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformOrigin: 'left',
                  background: 'linear-gradient(90deg, #ff5722 0%, #ff8a65 100%)',
                }}
                className="h-full w-full"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroCurtain;
