"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import GlassCard from "@/components/GlassCard";
import { Star, ShieldCheck, Zap, Laptop, Clock, BarChart, MapPin, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function WhySaimagPage() {
  return (
    <main className="relative flex flex-col w-full pt-44 pb-20 overflow-hidden">
      <Navbar />
      
      <section className="px-6 relative">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center mb-32"
          >
            <div className="text-brand-green text-[11px] font-mono tracking-[0.3em] uppercase mb-6">● Advantage</div>
            <h1 className="text-6xl md:text-8xl font-display font-extrabold leading-tight mb-8">
              Why <span className="text-gradient">Saimag?</span>
            </h1>
            <p className="text-white/50 text-xl max-w-2xl leading-relaxed">
              Trusted by 493K+ businesses for over 30 years. Our reputation is built on speed, reliability, and technical excellence.
            </p>
          </motion.div>

          {/* Mission & Office Images */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-40 items-center">
             <motion.div 
               initial={{ opacity: 0, x: -30 }} 
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="relative"
             >
                <div className="text-brand-green text-[11px] font-mono tracking-[0.3em] uppercase mb-6">Our Mission</div>
                <h2 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8">
                   We keep you <br />
                   running.
                </h2>
                <p className="text-white/70 text-2xl md:text-3xl leading-relaxed mb-10 font-medium">
                  Hardware should never be a bottleneck. Whether it&apos;s a single laptop or a full data center, Saimag is here to ensure your operations never stop.
                </p>
             </motion.div>
             <motion.div 
               initial={{ opacity: 0, x: 30 }} 
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="grid grid-cols-2 gap-4"
             >
                <img src="/office-premium.png" alt="Office" className="rounded-3xl border border-white/10 w-full aspect-square object-cover" />
                <div className="flex flex-col gap-4">
                  <div className="h-1/2 rounded-3xl bg-brand-green/10 border border-brand-green/20 flex items-end justify-center p-8 gap-2 overflow-hidden">
                    {[0.3, 0.5, 0.4, 0.7, 0.6, 0.9, 0.8, 1].map((h, i) => (
                      <motion.div 
                        key={i}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h * 100}%` }}
                        transition={{ delay: i * 0.1, duration: 1, ease: "easeOut" }}
                        className="w-full bg-brand-green/40 rounded-t-sm"
                      />
                    ))}
                  </div>
                  <div className="h-1/2 rounded-3xl bg-white/5 border border-white/10 p-6 flex flex-col justify-end">
                    <span className="text-2xl font-bold">30+</span>
                    <span className="text-[10px] font-mono uppercase text-white/40 tracking-widest">Years of Growth</span>
                  </div>
                </div>
             </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-40">
            <div className="flex flex-col gap-12">
              <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">
                The experience <br />
                businesses trust.
              </h2>
              <div className="flex flex-col gap-6">
                {[
                  { name: "Editor Ganesh", pos: "IT Manager", text: "While searching for a computer rental in Mumbai, none matched the experience I had with Saimag Systems. Response time is incredible." },
                  { name: "Nilesh Gupta", pos: "IT Manager", text: "Needed a laptop on urgent basis as a professional wedding photographer — service beyond expectations." },
                  { name: "Anita Desai", pos: "Operations Head", text: "Saimag has been our go-to for all IT rentals. Response time is incredible and equipment is always top-notch." },
                ].map((rev, i) => (
                  <GlassCard key={i} className="p-8 group hover:border-brand-green/40 transition-colors">
                    <div className="flex gap-1 mb-4 text-brand-green">
                      {[1,2,3,4,5].map(j => <Star key={j} size={14} fill="currentColor" />)}
                    </div>
                    <p className="text-white/30 mb-6 italic leading-relaxed">&quot;{rev.text}&quot;</p>
                    <div className="flex flex-col">
                      <span className="font-bold text-white/50">{rev.name}</span>
                      <span className="text-[10px] font-mono text-white/10 uppercase tracking-widest">{rev.pos}</span>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-8 justify-center">
               <div className="grid grid-cols-1 gap-6">
                 {[
                   { icon: <ShieldCheck className="text-brand-green" />, title: "Enterprise Grade", text: "Only the highest specification hardware from Dell, HP, Apple and Lenovo." },
                   { icon: <Zap className="text-brand-cyan" />, title: "Boost Efficiency", text: "From order to deliver in as little as 2 hours in major metropolitan areas." },
                   { icon: <Clock className="text-brand-green" />, title: "24/7 Support", text: "Technical help is just a phone call away, ensuring your team stays productive." },
                   { icon: <BarChart className="text-brand-cyan" />, title: "Scalable Solutions", text: "Rent for a day, a month, or a year. Scale up to 1000+ units effortlessly." },
                 ].map((feat, i) => (
                   <GlassCard key={i} className="flex flex-row items-start gap-6 p-8">
                      <div className="mt-1">{feat.icon}</div>
                      <div>
                        <h4 className="text-xl font-bold mb-2">{feat.title}</h4>
                        <p className="text-white/40 text-sm leading-relaxed">{feat.text}</p>
                      </div>
                   </GlassCard>
                 ))}
               </div>
            </div>
          </div>

          {/* Footprint Section */}
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 30, scale: 0.95 },
              show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100 } }
            }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mb-40"
          >
             <div className="text-brand-cyan text-[11px] font-mono tracking-[0.3em] uppercase mb-6 text-center">Our Footprint</div>
             <h2 className="text-4xl md:text-6xl font-display font-bold text-center mb-16 underline underline-offset-8 decoration-brand-cyan/20">Pan-India Support</h2>
             <GlassCard className="p-12 md:p-24 relative overflow-hidden flex flex-col md:flex-row gap-16 items-center bg-white/[0.02]">
                <div className="w-full md:w-1/2 grid grid-cols-2 md:grid-cols-3 gap-8">
                   {["Mumbai", "Delhi", "Bengaluru", "Chennai", "Hyderabad", "Pune"].map((city, i) => (
                     <div key={i} className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-brand-cyan shadow-[0_0_10px_rgba(0,200,255,0.5)]" />
                        <span className="font-bold text-xl">{city}</span>
                     </div>
                   ))}
                </div>
                <div className="w-full md:w-1/2 flex flex-col gap-6">
                   <div className="p-8 rounded-2xl bg-brand-cyan/5 border border-brand-cyan/20">
                      <MapPin className="text-brand-cyan mb-4" />
                      <h4 className="text-lg font-bold mb-2">Central Fulfillment</h4>
                      <p className="text-white/40 text-sm">Strategic hubs in 6 major cities allow us to reach any office within hours.</p>
                   </div>
                </div>
             </GlassCard>
          </motion.div>

          {/* Stat Wall */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-40">
            {[
              { val: "30+", label: "Years Experience" },
              { val: "493K+", label: "Businesses Served" },
              { val: "29K+", label: "Active Devices" },
              { val: "100%", label: "Uptime SLA" },
            ].map((s, i) => (
              <div key={i} className="text-center p-12 glass-card">
                <div className="text-5xl font-display font-bold text-white mb-2">{s.val}</div>
                <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest">{s.label}</div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <footer className="py-20 bg-brand-navy/50 backdrop-blur-md text-center border-t border-white/5 mt-32">
        <div className="container mx-auto px-6">
          <div className="text-[10px] font-mono text-white/20 uppercase tracking-[0.4em]">
            IT Rental Excellence since 1995
          </div>
        </div>
      </footer>
    </main>
  );
}
