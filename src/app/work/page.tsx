"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import GlassCard from "@/components/GlassCard";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function WorkPage() {
  return (
    <main className="relative flex flex-col w-full pt-32 pb-20">
      <Navbar />
      
      <section className="px-6 relative">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center mb-24"
          >
            <div className="text-brand-green text-[11px] font-mono tracking-[0.3em] uppercase mb-6">● Cases & Stories</div>
            <h1 className="text-6xl md:text-8xl font-display font-extrabold leading-tight mb-8">
              Resilience <br />
              <span className="text-gradient">in Action</span>
            </h1>
            <p className="text-white/50 text-xl max-w-2xl leading-relaxed">
              Real-world IT challenges solved for Indias leading enterprises. From disaster recovery to rapid scale-up.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Behind Every Laptop Rental: More Than Meets the Eye",
                desc: "The reality of enterprise IT rental is far more layered than simple logistics. It's about readiness, security, and immediate deployment.",
                category: "LOGISTICS"
              },
              {
                title: "From Ashes to Operations: Back Online in 48 Hours",
                desc: "Fire broke out at Four Dimensions building on Link Road. Saimag got the call center running in 48h with 200+ workstations.",
                category: "RECOVERY"
              },
              {
                title: "One Phone Call. One WhatsApp. Delivered Next Day.",
                desc: "A young financial advisory firm in Pune needed 50 Macs for new hires. Short story, because the story itself is short. Efficiency defined.",
                category: "EFFICIENCY"
              }
            ].map((story, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="flex flex-col h-full bg-white/[0.03] group hover:bg-white/[0.05] transition-all">
                  <div className="text-[10px] font-mono text-brand-green/60 tracking-widest uppercase mb-6">{story.category}</div>
                  <h4 className="text-2xl font-bold mb-6 flex-grow leading-tight group-hover:text-brand-green transition-colors">{story.title}</h4>
                  <p className="text-white/40 text-sm mb-10 leading-relaxed">{story.desc}</p>
                  <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-white/30 tracking-widest uppercase group-hover:text-white transition-colors">Read Full Story</span>
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-brand-navy transition-all">
                      <ArrowRight size={18} />
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Large Featured Story */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-32"
          >
            <GlassCard className="p-12 md:p-24 relative overflow-hidden flex flex-col md:flex-row gap-16 items-center">
              <div className="absolute top-0 right-0 p-12 text-9xl font-display text-brand-green/5 select-none font-bold">SCALE</div>
              <div className="w-full md:w-1/2">
                <div className="text-brand-cyan text-[11px] font-mono tracking-[0.3em] uppercase mb-6">FEATURED CASE</div>
                <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-8">
                  Scaling the <br />
                  Unscalable.
                </h2>
                <p className="text-white/60 text-lg leading-relaxed mb-10">
                  When a major e-commerce giant needed 5,000 laptops across 12 cities for their holiday sales team, they called Saimag. We delivered, configured, and deployed the full fleet in under 72 hours.
                </p>
                <button className="px-8 py-4 rounded-xl btn-primary-gradient text-brand-navy font-bold flex items-center gap-2">
                  Learn how we scale
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
              <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
                {[
                  { stat: "5,000+", label: "Devices" },
                  { stat: "12", label: "Cities" },
                  { stat: "72h", label: "Delivery" },
                  { stat: "0", label: "Downtime" },
                ].map((s, i) => (
                  <div key={i} className="p-8 rounded-2xl bg-white/5 border border-white/5 text-center">
                    <div className="text-3xl font-display font-bold text-brand-green mb-1">{s.stat}</div>
                    <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest">{s.label}</div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 mt-32">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center opacity-40">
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
