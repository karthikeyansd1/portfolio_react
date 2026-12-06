import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const AmbientStage = () => {
  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);
  const smoothX = useSpring(mouseX, { damping: 38, stiffness: 180, mass: 0.6 });
  const smoothY = useSpring(mouseY, { damping: 38, stiffness: 180, mass: 0.6 });

  useEffect(() => {
    const onMove = (e) => {
      mouseX.set(e.clientX - 260);
      mouseY.set(e.clientY - 260);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="absolute inset-0 atelier-grid-bg opacity-55" />

      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          background:
            'radial-gradient(circle, rgba(255, 87, 34, 0.08) 0%, rgba(255, 120, 78, 0.03) 40%, transparent 72%)',
        }}
        className="hidden md:block absolute top-0 left-0 w-[520px] h-[520px] rounded-full blur-[70px]"
      />

      <div className="absolute inset-0 film-grain opacity-[0.03] mix-blend-overlay" />
    </div>
  );
};

export default AmbientStage;
