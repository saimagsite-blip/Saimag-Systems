"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useTransform, motion, useSpring } from "framer-motion";

const TOTAL_FRAMES = 191;
const START_FRAME = 2000;

const ScrollytellingCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth out the scroll progress for buttery movement
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const frameIndex = useTransform(smoothProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

  const preloadImages = useCallback(async () => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    const loadImage = (index: number) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = `/frames/Sequence 01_${START_FRAME + index}.jpg`;
        img.onload = () => {
          loadedCount++;
          setLoadingProgress(Math.floor((loadedCount / TOTAL_FRAMES) * 100));
          resolve(img);
        };
        img.onerror = () => {
          console.error(`Failed to load frame ${index}`);
          loadedCount++;
          resolve(null);
        };
        loadedImages[index] = img;
      });
    };

    const promises = [];
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      promises.push(loadImage(i));
    }

    await Promise.all(promises);
    setImages(loadedImages.filter(img => img !== null));
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      await preloadImages();
    };
    load();
    return () => { isMounted = false; };
  }, [preloadImages]);

  const renderCanvas = useCallback(
    (index: number) => {
      if (!canvasRef.current || images.length === 0) return;
      const ctx = canvasRef.current.getContext("2d", { alpha: false });
      if (!ctx) return;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      const img = images[Math.floor(index)];
      if (!img) return;

      // Draw image with cover logic
      const canvas = canvasRef.current;
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width - img.width * scale) / 2;
      const y = (canvas.height - img.height * scale) / 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    },
    [images]
  );

  useEffect(() => {
    if (!isLoaded) return;

    const unsubscribe = frameIndex.on("change", (latest) => {
      renderCanvas(latest);
    });

    // Initial render
    renderCanvas(0);

    return () => unsubscribe();
  }, [isLoaded, frameIndex, renderCanvas]);

  useEffect(() => {
    const handleResize = () => {
      if (!canvasRef.current) return;
      const canvas = canvasRef.current;
      const dpr = window.devicePixelRatio || 1;
      const displayWidth = window.innerWidth;
      const displayHeight = window.innerHeight;
      // Size the canvas buffer to match display resolution
      canvas.width = displayWidth * dpr;
      canvas.height = displayHeight * dpr;
      // Scale back with CSS so it displays at correct size
      canvas.style.width = `${displayWidth}px`;
      canvas.style.height = `${displayHeight}px`;
      // Scale context so drawing operations use physical pixels
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.scale(dpr, dpr);
      renderCanvas(frameIndex.get());
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [renderCanvas, frameIndex]);

  return (
    <div ref={containerRef} className="relative w-full h-full">
      {/* Sticky Canvas Container */}
      <div className="sticky top-0 left-0 w-full h-screen bg-transparent overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover"
          style={{ 
            opacity: isLoaded ? 1 : 0, 
            transition: "opacity 1s ease-in-out" 
          }}
        />
        
        {/* Loading Overlay */}
        {!isLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-transparent backdrop-blur-xl z-50">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="w-48 h-[2px] bg-white/10 rounded-full mb-4 overflow-hidden">
                <motion.div 
                  className="h-full bg-brand-green shadow-[0_0_15px_rgba(125,193,67,0.5)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${loadingProgress}%` }}
                />
              </div>
              <p className="font-mono text-xs tracking-widest text-brand-green uppercase">
                Synchronizing Infrastructure {loadingProgress}%
              </p>
            </motion.div>
          </div>
        )}

        {/* No dark vignette — light theme */}
      </div>

      {/* Storytelling Beats Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Beats will be passed as children or handled separately */}
      </div>
    </div>
  );
};

export default ScrollytellingCanvas;
