
import React from 'react';

const SummitEye: React.FC = () => {
  return (
    <div className="relative group">
      {/* HAL 9000 Inspired Eye */}
      <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-black border-4 border-anthracite shadow-2xl flex items-center justify-center relative overflow-hidden ring-1 ring-anthracite/50">
        <div className="absolute inset-0 rounded-full shadow-[inset_0_0_30px_rgba(0,0,0,1)] z-20"></div>
        
        {/* The Core */}
        <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-primary shadow-[0_0_40px_rgba(242,13,13,0.8)] z-10 animate-pulse-slow">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 md:w-8 md:h-8 bg-white/30 rounded-full blur-[4px]"></div>
          {/* Internal Iris detail */}
          <div className="absolute inset-0 rounded-full border border-black/20 opacity-30"></div>
        </div>

        {/* Scan effect */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-30 opacity-20">
            <div className="w-full h-1 bg-primary animate-scanline"></div>
        </div>
      </div>
      
      {/* Lens Flare lines */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250%] h-[1px] bg-primary/20 blur-sm rotate-45 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250%] h-[1px] bg-primary/20 blur-sm -rotate-45 pointer-events-none"></div>
    </div>
  );
};

export default SummitEye;
