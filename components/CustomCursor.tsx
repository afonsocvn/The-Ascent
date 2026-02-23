
import React, { useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

interface CustomCursorProps {
  altitude: number;
}

const CustomCursor: React.FC<CustomCursorProps> = ({ altitude }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Input lag simulation: 
  // 0m = stiffness 800 (instant)
  // 8848m = stiffness 25 (heavy lag/mud)
  const stiffness = Math.max(25, 800 - (altitude / 8848) * 775);
  const damping = Math.max(15, 45 - (altitude / 8848) * 30);

  const springX = useSpring(mouseX, { stiffness, damping });
  const springY = useSpring(mouseY, { stiffness, damping });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const isCritical = altitude > 7000;

  return (
    <motion.div
      style={{
        left: springX,
        top: springY,
      }}
      className={`fixed w-4 h-4 rounded-none border border-white pointer-events-none z-[1000] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center
        ${isCritical ? 'scale-150 border-gray-500 mix-blend-difference' : ''} transition-transform duration-700`}
    >
      <div className="w-[1px] h-3 bg-white/40 absolute"></div>
      <div className="w-3 h-[1px] bg-white/40 absolute"></div>
    </motion.div>
  );
};

export default CustomCursor;
