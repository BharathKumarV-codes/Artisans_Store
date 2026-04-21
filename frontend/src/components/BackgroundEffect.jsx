// BackgroundEffect.jsx - High-End Minimalist Background (Static for Professional Clarity)
import React from 'react';

const BackgroundEffect = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-black">
      {/* 🔮 Strategic Static Radial Glows (No Animation for total professionalism) */}
      <div 
        className="absolute w-[1200px] h-[1200px] rounded-full blur-[160px] opacity-[0.05]"
        style={{
          background: 'radial-gradient(circle, #f8fafc 0%, transparent 70%)',
          left: '-20%',
          top: '10%',
        }}
      />

      <div 
        className="absolute w-[1000px] h-[1000px] rounded-full blur-[160px] opacity-[0.03]"
        style={{
          background: 'radial-gradient(circle, #f8fafc 0%, transparent 70%)',
          right: '-10%',
          top: '40%',
        }}
      />

      {/* 🌌 High-Performance Static Film Noise Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{ 
          backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")',
          filter: 'contrast(170%) brightness(100%)'
        }} 
      />
    </div>
  );
};

export default BackgroundEffect;
