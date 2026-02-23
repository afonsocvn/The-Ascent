
import React from 'react';

const TelemetryChart: React.FC = () => {
  return (
    <div className="flex items-end gap-3 h-32 w-full mt-16 opacity-20">
      {[...Array(32)].map((_, i) => (
        <div 
          key={i} 
          className="w-[2px] bg-white rounded-none animate-pulse"
          style={{ 
            height: `${Math.random() * 85 + 15}%`,
            animationDelay: `${i * 0.05}s`,
            opacity: Math.random() * 0.5 + 0.5
          }}
        />
      ))}
      <div className="flex-1 border-b border-white/10 ml-8 mb-[2px]"></div>
      <span className="text-[10px] text-gray-800 mb-3 uppercase tracking-[1em] font-black">Bitstream-α: Active</span>
    </div>
  );
};

export default TelemetryChart;
