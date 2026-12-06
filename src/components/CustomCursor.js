import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';

const CustomCursor = () => {
  const [isMobile, setIsMobile] = useState(true);
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const mouseX = useSpring(rawX, { damping: 28, stiffness: 500 });
  const mouseY = useSpring(rawY, { damping: 28, stiffness: 500 });

  const trailingX = useSpring(rawX, { damping: 32, stiffness: 220 });
  const trailingY = useSpring(rawY, { damping: 32, stiffness: 220 });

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

      const target = e.target.closest('[data-cursor], a, button, input, textarea');
      if (target) {
        setIsHovered(true);
        setCursorText(target.getAttribute('data-cursor-text') || '');
      } else {
        setIsHovered(false);
        setCursorText('');
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isMobile, isVisible, rawX, rawY]);

  if (isMobile || !isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[99999] overflow-hidden">
      <motion.div
        style={{
          x: trailingX,
          y: trailingY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: cursorText ? 68 : isHovered ? 46 : 34,
          height: cursorText ? 28 : isHovered ? 46 : 34,
          scale: isClicking ? 0.85 : 1,
          borderColor: cursorText
            ? 'rgba(255, 87, 34, 0.85)'
            : isHovered
            ? 'rgba(255, 120, 78, 0.7)'
            : 'rgba(255, 255, 255, 0.22)',
          backgroundColor: cursorText
            ? 'rgba(13, 13, 15, 0.9)'
            : isHovered
            ? 'rgba(255, 87, 34, 0.08)'
            : 'transparent',
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-full border backdrop-blur-md flex items-center justify-center"
      >
        <AnimatePresence mode="wait">
          {cursorText && (
            <motion.span
              key={cursorText}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.14 }}
              className="mono text-[9px] font-bold text-[#ff784e] tracking-[0.14em] uppercase select-none px-2 whitespace-nowrap"
            >
              {cursorText}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovered ? 0 : 1,
          opacity: isHovered ? 0 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="w-1.5 h-1.5 rounded-full bg-[#ff5722] shadow-[0_0_10px_rgba(255,87,34,0.85)]"
      />
    </div>
  );
};

export default CustomCursor;
