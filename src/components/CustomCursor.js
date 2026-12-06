import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';

const FORM_FIELD_SELECTOR = 'input, textarea, select, [contenteditable="true"]';

const CustomCursor = () => {
  const [isMobile, setIsMobile] = useState(true);
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHiddenOnInput, setIsHiddenOnInput] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const mouseX = useSpring(rawX, { damping: 30, stiffness: 520 });
  const mouseY = useSpring(rawY, { damping: 30, stiffness: 520 });

  const trailingX = useSpring(rawX, { damping: 32, stiffness: 230 });
  const trailingY = useSpring(rawY, { damping: 32, stiffness: 230 });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(
        typeof window === 'undefined' ||
          window.innerWidth < 768 ||
          'ontouchstart' in window ||
          navigator.maxTouchPoints > 0
      );
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const handleMouseMove = (e) => {
      if (!isVisible) setIsVisible(true);
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      const el = e.target instanceof Element ? e.target : null;
      const inField = el ? el.closest(FORM_FIELD_SELECTOR) : null;
      const activeEl = document.activeElement;
      const isFocusedField =
        activeEl && activeEl.matches && activeEl.matches(FORM_FIELD_SELECTOR);

      if (inField || isFocusedField) {
        setIsHiddenOnInput(true);
        setIsHovered(false);
        setCursorText('');
        return;
      }

      setIsHiddenOnInput(false);

      const target = el ? el.closest('[data-cursor], a, button') : null;
      if (target) {
        setIsHovered(true);
        setCursorText(target.getAttribute('data-cursor-text') || '');
      } else {
        setIsHovered(false);
        setCursorText('');
      }
    };

    const handleFocusIn = (e) => {
      if (e.target && e.target.matches && e.target.matches(FORM_FIELD_SELECTOR)) {
        setIsHiddenOnInput(true);
        setIsHovered(false);
        setCursorText('');
      }
    };

    const handleFocusOut = () => {
      setIsHiddenOnInput(false);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('focusout', handleFocusOut);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('focusout', handleFocusOut);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isMobile, isVisible, rawX, rawY]);

  if (isMobile || !isVisible || isHiddenOnInput) return null;

  const cornerColor = isHovered || cursorText ? '#ff5722' : 'rgba(255, 255, 255, 0.45)';

  return (
    <div className="fixed inset-0 pointer-events-none z-[99999] overflow-hidden">
      {/* Architectural Corner-Bracket Reticle (No Round Ball) */}
      <motion.div
        style={{
          x: trailingX,
          y: trailingY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: cursorText ? 72 : isHovered ? 34 : 22,
          height: cursorText ? 26 : isHovered ? 34 : 22,
          rotate: cursorText ? 0 : isHovered ? 0 : 45,
          scale: isClicking ? 0.78 : 1,
          backgroundColor: cursorText
            ? 'rgba(13, 13, 15, 0.92)'
            : isHovered
            ? 'rgba(255, 87, 34, 0.06)'
            : 'transparent',
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex items-center justify-center backdrop-blur-[2px]"
      >
        {/* Top-Left Bracket */}
        <span
          className="absolute top-0 left-0 w-2 h-2 border-t-[1.5px] border-l-[1.5px] transition-colors duration-150"
          style={{ borderColor: cornerColor }}
        />
        {/* Top-Right Bracket */}
        <span
          className="absolute top-0 right-0 w-2 h-2 border-t-[1.5px] border-r-[1.5px] transition-colors duration-150"
          style={{ borderColor: cornerColor }}
        />
        {/* Bottom-Left Bracket */}
        <span
          className="absolute bottom-0 left-0 w-2 h-2 border-b-[1.5px] border-l-[1.5px] transition-colors duration-150"
          style={{ borderColor: cornerColor }}
        />
        {/* Bottom-Right Bracket */}
        <span
          className="absolute bottom-0 right-0 w-2 h-2 border-b-[1.5px] border-r-[1.5px] transition-colors duration-150"
          style={{ borderColor: cornerColor }}
        />

        <AnimatePresence mode="wait">
          {cursorText && (
            <motion.span
              key={cursorText}
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.75 }}
              transition={{ duration: 0.12 }}
              className="mono text-[9px] font-bold text-[#ff784e] tracking-[0.16em] uppercase select-none px-2 whitespace-nowrap"
            >
              {cursorText}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Precision Center Diamond Spark */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: cursorText ? 0 : isClicking ? 1.4 : 1,
          opacity: cursorText ? 0 : 1,
          rotate: 45,
        }}
        transition={{ duration: 0.12 }}
        className="w-1.5 h-1.5 bg-[#ff5722] shadow-[0_0_10px_rgba(255,87,34,0.9)]"
      />
    </div>
  );
};

export default CustomCursor;
