"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import GlassCard from "@/components/GlassCard";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { workData } from "@/data/work";

export default function WorkPage() {
  return (
    <main className="relative flex flex-col w-full pt-28 pb-20 bg-brand-navy min-h-screen">
      <Navbar />
      
      <section className="relative">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center mb-12"
          >
            <div className="text-brand-green text-[11px] font-mono tracking-[0.3em] uppercase mb-5">● Cases & Stories</div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold leading-tight">
              Resilience <span className="text-gradient">in Action</span>
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {workData.filter(s => s.id !== "scaling-the-unscalable").map((story, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/work/${story.id}`} className="block h-full cursor-pointer">
                  <GlassCard className="flex flex-col h-full bg-[var(--brand-navy-light)]/[0.8] group hover:bg-[var(--brand-navy-light)] transition-all hover:scale-[1.02] hover:shadow-2xl hover:shadow-[var(--brand-green)]/10">
                    <div className="text-[10px] font-mono text-[var(--brand-green)] opacity-60 tracking-widest uppercase mb-4">{story.category}</div>
                    <h4 className="text-xl font-bold mb-4 flex-grow leading-tight text-[var(--foreground)] group-hover:text-[var(--brand-green)] transition-colors">{story.title}</h4>
                    <p className="text-[var(--foreground)] opacity-50 text-sm mb-6 leading-relaxed">{story.desc}</p>
                    <div className="pt-4 border-t border-[var(--brand-green)]/10 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-[var(--foreground)] opacity-40 tracking-widest uppercase group-hover:text-[var(--brand-green)] transition-colors">Read Full Story</span>
                      <div className="w-9 h-9 rounded-full bg-[var(--foreground)]/5 flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-[var(--background)] transition-all">
                        <ArrowRight size={16} />
                      </div>
                    </div>
                  </GlassCard>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Large Featured Story */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-12"
          >
            <GlassCard className="p-8 md:p-14 relative overflow-hidden flex flex-col md:flex-row gap-10 items-center">
              <span className="absolute top-8 right-8 text-9xl font-bold text-brand-green/5 select-none pointer-events-none leading-none" style={{ backgroundImage: 'none', WebkitTextFillColor: 'unset', color: 'rgba(125,193,67,0.05)' }}>SCALE</span>
              <div className="w-full md:w-1/2">
                <div className="text-brand-cyan text-[11px] font-mono tracking-[0.3em] uppercase mb-4">FEATURED CASE</div>
                <h2 className="text-3xl md:text-5xl font-display font-bold leading-tight mb-5">
                  Built to Scale.
                </h2>
                <p className="text-white/60 text-base leading-relaxed mb-7">
                  Saimag&apos;s logistics infrastructure is designed to deploy 500+ devices across multiple cities in under 72 hours. This is a look at what&apos;s possible when speed and scale matter most.
                </p>
                <Link href="/work/scaling-the-unscalable">
                  <button className="px-7 py-3.5 rounded-xl btn-primary-gradient text-brand-navy font-bold flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform">
                    Learn how we scale
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
              </div>
              <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
                {[
                  { stat: "500+", label: "Devices" },
                  { stat: "Pan", label: "India" },
                  { stat: "72h", label: "Deployment" },
                  { stat: "0", label: "Downtime" },
                ].map((s, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 text-center">
                    <div className="text-2xl font-display font-bold text-brand-green mb-1">{s.stat}</div>
                    <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest">{s.label}</div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="lg:hidden py-10 px-6 border-t border-white/5 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center opacity-40">
          <span className="text-[10px] font-mono tracking-[0.2em]">© 2026 SAIMAG SYSTEMS</span>
          <div className="flex gap-8 text-[10px] font-mono uppercase tracking-widest mt-4 md:mt-0">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
