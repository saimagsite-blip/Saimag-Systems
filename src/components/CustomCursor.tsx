"use client";

import React, { useEffect, useRef } from "react";
import { motion, useSpring } from "framer-motion";

const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringX = useSpring(0, { damping: 20, stiffness: 250 });
  const ringY = useSpring(0, { damping: 20, stiffness: 250 });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      // Direct DOM manipulation for the dot (Zero lag)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      
      // Framer Motion spring for the smooth trailing ring
      ringX.set(e.clientX);
      ringY.set(e.clientY);
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [ringX, ringY]);

  return (
    <>
      {/* Precision Dot (No Lag) */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-brand-green rounded-full z-[10000] pointer-events-none -ml-[0.75px] -mt-[0.75px] will-change-transform"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      />
      
      {/* Smooth Trailing Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border border-brand-green/30 rounded-full z-[9999] pointer-events-none -ml-4 -mt-4 will-change-transform mix-blend-screen"
        style={{
          x: ringX,
          y: ringY,
        }}
      />
    </>
  );
};

export default CustomCursor;
