
import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { MOUNTAIN_STAGES, COORDINATES } from './constants';
import MilestoneCard from './components/MilestoneCard';
import SummitEye from './components/SummitEye';
import CustomCursor from './components/CustomCursor';
import { getSummitBriefing } from './services/geminiService';
import { MissionLog } from './types';

const App: React.FC = () => {
  const [logs, setLogs] = useState<MissionLog[]>([]);
  const [currentAltitude, setCurrentAltitude] = useState(0);
  const [isInitialized, setIsInitialized] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Smooth mouse movement for the reveal mask
  const smoothX = useSpring(mouseX, { stiffness: 100, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 100, damping: 20 });

  const { scrollYProgress } = useScroll();
  
  // Altitude Logic: Scroll Top (0) = 8848m, Scroll Bottom (1) = 0m
  const altitudeValue = useTransform(scrollYProgress, [0, 1], [8848, 0]);

  // Progressive Blur Scaling based on altitude
  const baseBlur = useTransform(scrollYProgress, [0, 0.1, 0.4, 0.75, 1], [15, 8, 4, 0, 0]);
  const contrastValue = useTransform(scrollYProgress, [0, 1], [1.4, 1]);
  
  // Background Throbbing Effect (Heartbeat simulation)
  const throbScale = useTransform(altitudeValue, [0, 4000, 8848], [1, 1.02, 1.08]);

  useEffect(() => {
    const unsubscribe = altitudeValue.onChange(v => {
      setCurrentAltitude(Math.floor(v));
    });
    return () => unsubscribe();
  }, [altitudeValue]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    // Force start at Ground Level (0m) at the bottom
    const timer = setTimeout(() => {
        window.scrollTo(0, document.body.scrollHeight);
        setIsInitialized(true);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const handleAscentClick = async () => {
    const briefing = await getSummitBriefing(currentAltitude);
    setLogs(prev => [{
      timestamp: new Date().toLocaleTimeString(),
      message: briefing,
      type: 'info'
    }, ...prev]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isPeak = currentAltitude > 8000;

  return (
    <div className="relative min-h-screen bg-black text-white flex flex-col items-center select-none overflow-x-hidden transition-colors duration-1000">
      <CustomCursor altitude={currentAltitude} />

      {/* ALTITUDE HUD: Fixed, Immersion-Breaking Clarity */}
      <div className="fixed top-12 right-12 z-[100] font-mono text-right pointer-events-none mix-blend-difference">
        <span className="block text-[10px] text-gray-500 tracking-[0.6em] uppercase mb-2 font-black">Altitude Status</span>
        <div className="flex items-baseline justify-end gap-3">
           <motion.span 
             animate={isPeak ? { opacity: [1, 0.4, 1], x: [0, -2, 2, 0] } : {}}
             transition={{ duration: 0.1, repeat: Infinity }}
             className={`text-8xl md:text-[10rem] font-black tabular-nums tracking-tighter ${isPeak ? 'text-gray-100' : 'text-white'}`}
           >
             {currentAltitude.toLocaleString()}
           </motion.span>
           <span className="text-3xl font-light opacity-30">M</span>
        </div>
        <div className="h-[2px] w-full bg-white/10 mt-6 relative overflow-hidden">
           <motion.div 
            className="absolute inset-y-0 left-0 bg-white"
            style={{ width: `${(currentAltitude / 8848) * 100}%` }}
           />
        </div>
      </div>

      {/* INTERACTIVE REVEAL MASK (HYPOXIA) */}
      <motion.div 
        style={{ 
          backdropFilter: `blur(${baseBlur.get()}px) contrast(${contrastValue.get()})`,
          WebkitMaskImage: `radial-gradient(circle 250px at var(--x) var(--y), transparent 0%, black 100%)`,
          maskImage: `radial-gradient(circle 250px at var(--x) var(--y), transparent 0%, black 100%)`,
          '--x': useTransform(smoothX, v => `${v}px`),
          '--y': useTransform(smoothY, v => `${v}px`),
        } as any}
        className="fixed inset-0 z-[80] pointer-events-none transition-[backdrop-filter] duration-300"
      />

      {/* DYNAMIC BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-grid opacity-[0.03]"></div>
        <motion.div 
           animate={{ 
             scale: [1, throbScale.get(), 1],
             opacity: isPeak ? [0.3, 0.7, 0.3] : [0.03, 0.05, 0.03]
           }}
           transition={{ 
             scale: { repeat: Infinity, duration: 3, ease: "easeInOut" },
             opacity: { repeat: Infinity, duration: 0.15, ease: "linear" } 
           }}
           className="absolute inset-0 bg-gradient-to-t from-white/[0.05] to-transparent"
        />
      </div>

      {/* FULL-WIDTH IMMERSIVE CONTAINER */}
      <motion.main className="relative z-10 w-screen flex flex-col">
        {/* PEAK INTRO */}
        <section className="min-h-screen w-full flex flex-col items-center justify-center text-center gap-20 px-8">
          <SummitEye />
          <div className="space-y-8">
             <h1 className="text-8xl md:text-[15rem] font-black tracking-tighter uppercase leading-none text-white mix-blend-difference">
               SUMMIT
             </h1>
             <p className="text-gray-600 text-sm md:text-xl tracking-[1.5em] font-mono uppercase font-black opacity-50">
               Zone 04: The Absolute Limit
             </p>
          </div>
        </section>

        {/* MILESTONE ZONES (100vh blocks) */}
        {MOUNTAIN_STAGES.map((stage, idx) => (
          <MilestoneCard 
            key={stage.id} 
            milestone={stage} 
            reversed={idx % 2 !== 0}
            currentAltitude={currentAltitude}
          />
        ))}

        {/* BOTTOM MARKER */}
        <section className="min-h-screen w-full flex flex-col items-center justify-center text-center gap-12 px-8">
            <div className="w-[1px] h-32 bg-gradient-to-b from-white/20 to-transparent"></div>
            <p className="text-gray-500 text-xs uppercase tracking-[2em] font-black opacity-20">
              Ground Zero Calibration Point
            </p>
        </section>
      </motion.main>

      {/* TECHNICAL NAV / FOOTER */}
      <nav className="fixed bottom-0 left-0 right-0 z-[90] bg-black/95 border-t border-white/5 px-12 py-10 backdrop-blur-3xl">
        <div className="w-full flex items-center justify-between font-mono">
          <div className="flex gap-24 text-[10px] tracking-[0.4em] text-gray-600 font-black">
             <div className="flex flex-col gap-2">
               <span className="uppercase text-gray-800">Oxygen Efficiency</span>
               <span className="text-2xl text-white font-black">{Math.max(1, Math.floor(100 - (currentAltitude / 89)))}%</span>
             </div>
             <div className="flex flex-col gap-2">
               <span className="uppercase text-gray-800">Telemetry Origin</span>
               <span className="text-2xl text-white font-black">{COORDINATES}</span>
             </div>
          </div>

          <div className="flex-1 max-w-lg hidden xl:block border-l border-white/10 pl-16">
            <AnimatePresence mode="wait">
              {logs.length > 0 ? (
                <motion.div 
                  key={logs[0].timestamp}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-[11px] font-mono leading-relaxed uppercase text-gray-400"
                >
                  <span className="text-white/20 mr-4">[{logs[0].timestamp}]</span> 
                  {logs[0].message}
                </motion.div>
              ) : (
                <div className="text-[10px] font-mono text-gray-800 uppercase tracking-widest animate-pulse">
                  Listening for Atmospheric Perturbations...
                </div>
              )}
            </AnimatePresence>
          </div>

          <button 
            onClick={handleAscentClick}
            className="group relative border border-white/10 px-20 py-5 overflow-hidden transition-all duration-700 hover:border-white/40"
          >
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
            <span className="relative z-10 text-[11px] font-black uppercase tracking-[0.8em] group-hover:text-black">
              Scan Peak Data
            </span>
          </button>
        </div>
      </nav>

      {!isInitialized && (
         <div className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center font-mono gap-8">
            <motion.div 
              animate={{ height: [0, 100, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-[1px] bg-white"
            />
            <span className="text-[11px] tracking-[2em] uppercase font-black text-gray-700">Calibrating Sea Level</span>
         </div>
      )}
    </div>
  );
};

export default App;
