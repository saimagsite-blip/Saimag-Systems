"use client";

import React, { useEffect, useRef } from "react";

const LiquidBackground = () => {
  const blobRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const rafId = useRef<number>(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    
    const animate = () => {
      current.current.x = lerp(current.current.x, pos.current.x, 0.10);
      current.current.y = lerp(current.current.y, pos.current.y, 0.10);

      if (blobRef.current) {
        blobRef.current.style.transform = `translate3d(
          calc(${current.current.x}px - 50%),
          calc(${current.current.y}px - 50%),
          0
        )`;
      }

      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-40 overflow-hidden pointer-events-none">

      {/* Primary — Cursor-Reactive Blob */}
      <div
        ref={blobRef}
        className="absolute top-0 left-0 w-[650px] h-[650px] rounded-full"
        style={{
          background: "radial-gradient(circle at center, rgba(125,193,67,0.3) 0%, rgba(0,200,255,0.05) 50%, transparent 70%)",
          filter: "blur(80px)",
          willChange: "transform",
        }}
      />

      {/* Secondary — Ambient drift */}
      <div
        className="absolute w-[450px] h-[450px] rounded-full"
        style={{
          background: "radial-gradient(circle at center, rgba(125,193,67,0.1) 0%, transparent 70%)",
          filter: "blur(100px)",
          top: "20%",
          left: "60%",
          animation: "drift1 20s linear infinite",
        }}
      />

      <style>{`
        @keyframes drift1 {
          0% { transform: translate(0, 0); }
          25% { transform: translate(100px, 50px); }
          50% { transform: translate(50px, 150px); }
          75% { transform: translate(-100px, 100px); }
          100% { transform: translate(0, 0); }
        }
      `}</style>
    </div>
  );
};

export default LiquidBackground;
