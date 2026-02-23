
import React, { useState, useEffect, useRef } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';

interface InfoTooltipProps {
  content: string;
  altitude: number;
}

const InfoTooltip: React.FC<InfoTooltipProps> = ({ content, altitude }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const timerRef = useRef<number | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const isHigh = altitude > 4000;
  const isPeak = altitude > 8000;

  // Drunken Inertia: Tooltip lags significantly behind the mouse
  const stiffness = Math.max(12, 110 - (altitude / 8848) * 98);
  const damping = 14;
  const springX = useSpring(mouseX, { stiffness, damping });
  const springY = useSpring(mouseY, { stiffness, damping });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX + 30);
      mouseY.set(e.clientY + 30);

      if (isHigh) {
        setIsFocused(false);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => {
          setIsFocused(true);
        }, 2000); // 2 seconds of stillness required to focus
      } else {
        setIsFocused(true);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [mouseX, mouseY, isHigh]);

  return (
    <div 
      className="relative inline-block ml-6"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => {
        setIsVisible(false);
        if (timerRef.current) clearTimeout(timerRef.current);
      }}
    >
      <div className="w-10 h-10 flex items-center justify-center border border-white/10 hover:border-white/40 cursor-help transition-all group">
         <span className="text-[9px] font-mono text-gray-600 group-hover:text-white uppercase font-black">Data</span>
      </div>

      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            style={{
              position: 'fixed',
              left: springX,
              top: springY,
            }}
            className="z-[9000] w-72 p-8 bg-black border border-white/5 shadow-[0_0_100px_rgba(0,0,0,0.8)] pointer-events-none"
          >
            <div className="text-[8px] text-gray-700 font-mono tracking-[0.3em] uppercase mb-4 font-black">Biological Telemetry</div>
            <motion.p 
              animate={{ 
                filter: isFocused ? 'blur(0px)' : (isPeak ? 'blur(15px)' : isHigh ? 'blur(6px)' : 'blur(0px)'),
                opacity: isFocused ? 1 : 0.2
              }}
              transition={{ duration: 1 }}
              className="text-[12px] font-mono leading-relaxed text-gray-300 uppercase tracking-tight"
            >
              {content}
            </motion.p>
            {!isFocused && isHigh && (
              <div className="mt-5 text-[7px] text-gray-800 font-mono animate-pulse uppercase tracking-[0.2em]">
                Awaiting Focal Stabilization...
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InfoTooltip;
