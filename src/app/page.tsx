"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ScrollytellingCanvas from "@/components/ScrollytellingCanvas";
import Navbar from "@/components/Navbar";
import GlassCard from "@/components/GlassCard";
import { ArrowRight, Monitor, Laptop, Tablet, Printer, Settings, Box } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const inkReveal: any = {
    hidden: { clipPath: "circle(0% at 0% 50%)", opacity: 0 },
    visible: { clipPath: "circle(150% at 0% 50%)", opacity: 1, transition: { duration: 1.2, ease: [0.83, 0, 0.17, 1] } }
  };

  // Storytelling Beats Logic with strict non-overlapping ranges
  const beat1Opacity = useTransform(scrollYProgress, [0, 0.12, 0.15], [1, 1, 0]);
  const beat1Visibility = useTransform(scrollYProgress, [0, 0.15], ["visible", "hidden"]);

  const beat2Opacity = useTransform(scrollYProgress, [0.18, 0.2, 0.35, 0.38], [0, 1, 1, 0]);
  const beat2Visibility = useTransform(scrollYProgress, [0.18, 0.38], ["visible", "hidden"]);

  const beat3Opacity = useTransform(scrollYProgress, [0.42, 0.45, 0.60, 0.63], [0, 1, 1, 0]);
  const beat3Visibility = useTransform(scrollYProgress, [0.42, 0.63], ["visible", "hidden"]);

  const beat4Opacity = useTransform(scrollYProgress, [0.67, 0.70, 0.85, 0.88], [0, 1, 1, 0]);
  const beat4Visibility = useTransform(scrollYProgress, [0.67, 0.88], ["visible", "hidden"]);

  const beat5Opacity = useTransform(scrollYProgress, [0.92, 0.95, 1], [0, 1, 1]);
  const beat5Visibility = useTransform(scrollYProgress, [0, 0.92, 1], ["hidden", "visible", "visible"]);

  return (
    <main className="relative flex flex-col w-full pb-32">
      <Navbar />

      <section ref={containerRef} className="relative w-full h-[600vh]">
        <ScrollytellingCanvas />

        <div className="fixed top-0 left-0 w-full h-[2px] z-[101]">
          <motion.div 
            className="h-full bg-gradient-to-r from-brand-green to-brand-cyan shadow-[0_0_10px_rgba(125,193,67,0.5)]"
            style={{ scaleX: scrollYProgress, transformOrigin: "0%" }}
          />
        </div>

        {/* Global Layout Container — Content shifted to sides to avoid laptop centerpiece */}
        <div className="fixed inset-0 z-20 pointer-events-none flex items-center justify-start container mx-auto px-12 h-screen pt-12">
          
          {/* BEAT 1 — HERO / INTRO */}
          <motion.div 
            style={{ opacity: beat1Opacity, visibility: beat1Visibility as any }}
            initial="hidden"
            animate="visible"
            variants={inkReveal}
            className="flex flex-col items-start text-left max-w-2xl"
          >
            <div className="text-brand-green text-[10px] font-mono tracking-[0.4em] uppercase mb-6 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-brand-green/40" /> Since 1995
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold leading-[1.05] mb-8">
              Empowering <br />
              <span className="text-white">Enterprises</span> <br />
              Across India
            </h1>
            <p className="text-white/60 text-lg md:text-xl max-w-lg mb-10 leading-relaxed font-sans">
              Reliable IT rental solutions for businesses of all sizes. 
              Delivered overnight. Supported on-site.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 pointer-events-auto">
              <Link href="/contact">
                <button className="px-8 py-4 rounded-xl btn-primary-gradient text-brand-navy font-bold flex items-center gap-2 group shadow-xl">
                  Rent Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link href="/about">
                <button className="px-8 py-4 rounded-xl border border-white/10 bg-white/5 text-white font-semibold hover:bg-white/10 transition-colors">
                  Our Story
                </button>
              </Link>
            </div>
          </motion.div>

          {/* BEAT 2 — ENGINEERING / DEVICES */}
          <motion.div 
            style={{ opacity: beat2Opacity, visibility: beat2Visibility as any }}
            initial="hidden"
            whileInView="visible"
            variants={inkReveal}
            className="absolute left-12 md:left-24 top-1/2 -translate-y-1/2 max-w-xl"
          >
            <div className="text-brand-green text-[11px] font-mono tracking-[0.3em] uppercase mb-4">● Precision Hardware</div>
            <h2 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8">
              Built for <br />
              demands.
            </h2>
            <p className="text-white/60 text-xl mb-8 leading-relaxed">
              Enterprise-grade devices — laptops, desktops, workstations — maintained to exact specifications and ready to deploy instantly.
            </p>
          </motion.div>

          {/* BEAT 3 — SCALE & REACH (Right Aligned to avoid center) */}
          <motion.div 
            style={{ opacity: beat3Opacity, visibility: beat3Visibility as any }}
            className="absolute right-12 md:right-24 top-1/2 -translate-y-1/2 max-w-xl text-right flex flex-col items-end"
          >
            <div className="text-brand-cyan text-[11px] font-mono tracking-[0.3em] uppercase mb-4 text-gradient">Pan-India Support</div>
            <h2 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8">
              Wherever <br />
              you work.
            </h2>
            <div className="grid grid-cols-2 gap-12 font-mono mt-8">
              <div className="flex flex-col items-end">
                <span className="text-4xl font-bold text-white">493K+</span>
                <span className="text-[10px] text-white/30 uppercase tracking-widest mt-1">Clients</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-4xl font-bold text-white">29K+</span>
                <span className="text-[10px] text-white/30 uppercase tracking-widest mt-1">Assets</span>
              </div>
            </div>
          </motion.div>

          {/* BEAT 4 — SERVICES SHOWCASE */}
          <motion.div 
            style={{ opacity: beat4Opacity, visibility: beat4Visibility as any }}
            className="absolute left-12 md:left-24 top-1/2 -translate-y-1/2 flex flex-col items-start text-left max-w-5xl"
          >
            <div className="text-brand-green text-[11px] font-mono tracking-[0.2em] uppercase mb-6">Device Portfolio</div>
            <h2 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-12">
              Every device <br />
              you need.
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-3xl pointer-events-auto">
              {[
                { icon: <Monitor />, label: "Desktops" },
                { icon: <Laptop />, label: "Laptops" },
                { icon: <Box />, label: "Bulk Supply" },
              ].map((service, i) => (
                <div key={i} className="flex flex-col items-start p-6 border-l border-brand-green/20 hover:border-brand-green transition-colors bg-white/5">
                  <div className="text-brand-green mb-4 w-6 h-6">{service.icon}</div>
                  <span className="text-white font-bold text-lg">{service.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* BEAT 5 — CTA */}
          <motion.div 
            style={{ opacity: beat5Opacity, visibility: beat5Visibility as any }}
            className="absolute left-12 md:left-24 top-1/2 -translate-y-1/2 flex flex-col items-start text-left max-w-4xl"
          >
            <h2 className="text-6xl md:text-8xl font-display font-extrabold leading-[1] mb-10">
              Reliable <br />
              Infrastructure.
            </h2>
            <p className="text-white/40 text-xl max-w-xl mb-12 leading-relaxed">
              Saimag Systems. Trusted since 1995. One call. One WhatsApp. Delivered tomorrow.
            </p>
            <div className="flex items-center gap-6 pointer-events-auto">
              <Link href="/contact">
                <button className="px-12 py-5 rounded-xl btn-primary-gradient text-brand-navy font-bold text-xl shadow-2xl">
                  Get Started
                </button>
              </Link>
            </div>
          </motion.div>

        </div>

        {/* Global Trusted Badge */}
        <div className="fixed bottom-10 right-10 z-[100] flex items-center gap-4">
           <div className="px-4 py-2 rounded-full border border-white/10 bg-black/60 backdrop-blur-xl text-[10px] font-mono tracking-[0.2em] text-white/40">
             TRUSTED BY 493K+ BUSINESSES
           </div>
        </div>

      </section>

      <a 
        href="https://wa.me/917208499092"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-10 left-10 z-[100] w-14 h-14 rounded-full bg-brand-green shadow-2xl flex items-center justify-center text-brand-navy hover:scale-110 transition-all"
      >
        <Box className="w-6 h-6" />
      </a>
      
      <footer className="py-20 bg-brand-navy border-t border-white/5 text-center">
        <div className="text-[10px] font-mono text-white/20 uppercase tracking-[0.4em]">
          Industrial Strength Infrastructure · Since 1995
        </div>
      </footer>
    </main>
  );
}
