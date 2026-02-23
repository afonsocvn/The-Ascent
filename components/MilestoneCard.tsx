
import React from 'react';
import { Milestone } from '../types';
import TelemetryChart from './TelemetryChart';
import InfoTooltip from './InfoTooltip';
import { motion } from 'framer-motion';

interface MilestoneCardProps {
  milestone: Milestone;
  reversed?: boolean;
  currentAltitude: number;
}

const MilestoneCard: React.FC<MilestoneCardProps> = ({ milestone, reversed, currentAltitude }) => {
  const isExtreme = currentAltitude > 7500;
  
  return (
    <section className={`min-h-screen w-full flex items-center justify-center px-8 md:px-24 transition-opacity duration-1000 border-b border-white/[0.02]
      ${isExtreme ? 'opacity-50' : 'opacity-100'}`}>
      
      <div className={`w-full max-w-screen-2xl flex flex-col md:flex-row gap-24 items-center justify-between`}>
        
        <div className={`w-full md:w-1/2 ${reversed ? 'order-2' : 'order-1'}`}>
          <div className="border-l border-white/10 pl-12 md:pl-20 relative transition-all duration-700 hover:border-white/30">
            
            <div className="flex items-center gap-8 mb-12">
              <h3 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-none">
                {milestone.name}
              </h3>
              <InfoTooltip content={milestone.details || ""} altitude={currentAltitude} />
            </div>
            
            <p className="font-mono text-sm md:text-base leading-relaxed mb-16 uppercase tracking-[0.2em] text-gray-500 max-w-2xl font-medium">
              {milestone.description}
            </p>

            {milestone.telemetry ? (
              <div className="grid grid-cols-2 gap-20 mt-16 border-t border-white/5 pt-16">
                {milestone.telemetry.map(t => (
                  <div key={t.label} className="group/item">
                    <span className="block text-[10px] text-gray-700 uppercase tracking-widest mb-5 font-black group-hover/item:text-gray-400 transition-colors">{t.label}</span>
                    <span className="block text-4xl md:text-6xl text-white font-black font-mono tabular-nums leading-none tracking-tighter">{t.value}</span>
                  </div>
                ))}
              </div>
            ) : <TelemetryChart />}
          </div>
        </div>

        <div className={`w-full md:w-1/2 flex items-center ${reversed ? 'justify-start' : 'justify-end'} ${reversed ? 'order-1' : 'order-2'}`}>
          <div className="relative pointer-events-none select-none">
            <h2 className="text-[18rem] md:text-[32rem] font-black text-white leading-none tracking-tighter opacity-[0.02]">
              {milestone.altitude.toString().padStart(4, '0')}
            </h2>
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5 -rotate-12"></div>
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5 rotate-12"></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default MilestoneCard;
