"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import GlassCard from "@/components/GlassCard";
import { ArrowRight, History, Users, Globe, Award } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <main className="relative flex flex-col w-full pt-44 pb-20 overflow-hidden">
      <Navbar />
      
      {/* Background glow */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-green/5 blur-[150px]" />
      </div>

      <section className="px-6 relative">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="text-brand-green text-[11px] font-mono tracking-[0.3em] uppercase mb-6 flex items-center gap-3">
                <span className="w-10 h-[1px] bg-brand-green" /> Our Legacy
              </div>
              <h1 className="text-6xl md:text-8xl font-display font-extrabold leading-tight mb-8">
                30 Years of <br />
                <span className="text-gradient">Precision.</span>
              </h1>
              <p className="text-white/60 text-xl leading-relaxed mb-10">
                Since 1995, Saimag Systems has been the silent engine behind Indias most successful enterprises. We dont just rent equipment; we provide the operational agility that modern business demands.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h3 className="text-3xl font-display font-bold text-white mb-2">1995</h3>
                  <p className="text-white/30 text-xs font-mono uppercase tracking-widest">Year Founded</p>
                </div>
                <div>
                  <h3 className="text-3xl font-display font-bold text-white mb-2">Mumbai</h3>
                  <p className="text-white/30 text-xs font-mono uppercase tracking-widest">Headquarters</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <GlassCard className="p-0 overflow-hidden aspect-square flex items-center justify-center bg-white/[0.02]">
                <div className="text-brand-green/20 scale-[5]">
                  <Globe size={120} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent" />
                <div className="absolute bottom-12 left-12 right-12">
                   <div className="text-4xl font-display font-bold mb-4">Pan-India Reach</div>
                   <p className="text-white/40">From Mumbai to Delhi, we deliver anywhere in India within 24 hours.</p>
                </div>
              </GlassCard>
            </motion.div>
          </div>

          {/* Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-40">
            {[
              { 
                icon: <History size={32} />, 
                title: "Decades of Trust", 
                text: "We have survived industry shifts and economic cycles by remaining steadfast in our commitment to quality and service." 
              },
              { 
                icon: <Users size={32} />, 
                title: "Expert Support", 
                text: "Our team of on-site technicians are not just IT staff; they are operational partners who understand business urgency." 
              },
              { 
                icon: <Award size={32} />, 
                title: "Certified Hardware", 
                text: "Every piece of equipment is enterprise-grade, rigorously tested, and sanitized before it leaves our facility." 
              }
            ].map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="h-full p-12">
                  <div className="text-brand-green mb-8">{pillar.icon}</div>
                  <h3 className="text-2xl font-bold mb-6">{pillar.title}</h3>
                  <p className="text-white/40 leading-relaxed">{pillar.text}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Manifesto CTA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard className="bg-brand-green p-12 md:p-24 text-brand-navy flex flex-col items-center text-center">
              <h2 className="text-4xl md:text-7xl font-display font-extrabold mb-8 leading-tight">
                Our mission is to <br />
                keep you running.
              </h2>
              <p className="text-brand-navy/70 text-xl max-w-2xl mb-12">
                We believe that hardware should never be a bottleneck. Whether it&apos;s a single laptop or a full data center, Saimag is here to ensure your operations never stop.
              </p>
              <button className="px-10 py-5 rounded-xl bg-brand-navy text-white font-bold text-lg hover:scale-105 transition-all shadow-xl">
                Work with Saimag Systems
              </button>
            </GlassCard>
          </motion.div>

        </div>
      </section>

      <footer className="py-20 bg-brand-navy/50 backdrop-blur-md text-center border-t border-white/5 mt-32">
        <div className="container mx-auto px-6">
          <div className="text-[10px] font-mono text-white/20 uppercase tracking-[0.4em]">
            © 2026 Saimag Systems IT Infrastructure · Since 1995
          </div>
        </div>
      </footer>
    </main>
  );
}
