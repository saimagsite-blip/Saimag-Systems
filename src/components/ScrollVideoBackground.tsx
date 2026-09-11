"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MotionValue, useMotionValue, useSpring } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";

interface Props {
  frameCount?: number;
  scrollYProgress?: MotionValue<number>;
}

const ScrollVideoBackground: React.FC<Props> = ({
  frameCount = 602,
  scrollYProgress,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { theme } = useTheme();

  const fallbackProgress = useMotionValue(0);
  const activeProgress = scrollYProgress || fallbackProgress;

  // Silky smooth spring physics animation
  const smoothScrollYProgress = useSpring(activeProgress, {
    stiffness: 80,
    damping: 30,
    restDelta: 0.0005,
  });

  const animationFrameRef = useRef<number | null>(null);
  const lastProgressRef = useRef<number>(-1);

  useEffect(() => {
    setMounted(true);
    const checkIsMobile = () => {
      if (typeof window === "undefined") return;
      setIsMobile(window.innerWidth < 768);
    };
    checkIsMobile();
    window.addEventListener("resize", checkIsMobile, { passive: true });
    return () => window.removeEventListener("resize", checkIsMobile);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    // Load optimized image frames for maximum smoothness on all devices
    const step = isMobile ? 3 : 1;
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 1; i <= frameCount; i += step) {
      const img = new Image();
      const paddedIndex = i.toString().padStart(4, "0");
      img.src = `/frames/frame_${paddedIndex}.jpg`;
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, [frameCount, mounted, isMobile]);

  useEffect(() => {
    if (!mounted || images.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const resizeCanvas = () => {
      const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });

    const totalFrames = images.length;

    const renderFrame = (p: number) => {
      if (Math.abs(p - lastProgressRef.current) < 0.0003) return;
      lastProgressRef.current = p;

      const frameIndex = Math.min(
        totalFrames - 1,
        Math.max(0, Math.floor(p * totalFrames))
      );

      const img = images[frameIndex] || images[0];
      if (img && img.complete && img.naturalWidth > 0) {
        const cw = canvas.width;
        const ch = canvas.height;
        const imgRatio = img.naturalWidth / img.naturalHeight;
        const canvasRatio = cw / ch;
        let drawWidth = cw;
        let drawHeight = ch;
        let offsetX = 0;
        let offsetY = 0;

        if (canvasRatio > imgRatio) {
          drawHeight = cw / imgRatio;
          offsetY = (ch - drawHeight) / 2;
        } else {
          drawWidth = ch * imgRatio;
          offsetX = (cw - drawWidth) / 2;
        }

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    // Initial render
    renderFrame(smoothScrollYProgress.get() || 0);

    const unsubscribe = smoothScrollYProgress.on("change", (latest: number) => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      animationFrameRef.current = requestAnimationFrame(() => {
        renderFrame(latest);
      });
    });

    return () => {
      unsubscribe();
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [images, smoothScrollYProgress, mounted, isMobile]);

  if (!mounted) return null;

  const content = (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100dvh',
        zIndex: -50,
        pointerEvents: 'none',
        overflow: 'hidden',
        willChange: 'transform',
      }}
      className={theme === 'light' ? 'bg-[#183022]' : 'bg-[#051408]'}
    >
      <canvas 
        ref={canvasRef} 
        className="w-full h-full block opacity-80" 
      />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/40 via-transparent to-black/60" />
    </div>
  );

  return createPortal(content, document.body);
};

export default ScrollVideoBackground;
