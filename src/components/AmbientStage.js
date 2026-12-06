import React from 'react';

/* Zero-overhead static background grid + pure radial gradient (no blur filters or SVG turbulence) */
const AmbientStage = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="absolute inset-0 atelier-grid-bg opacity-50" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 80% 18%, rgba(255, 87, 34, 0.07) 0%, transparent 45%), radial-gradient(circle at 18% 78%, rgba(56, 189, 248, 0.04) 0%, transparent 45%)',
        }}
      />
    </div>
  );
};

export default AmbientStage;
