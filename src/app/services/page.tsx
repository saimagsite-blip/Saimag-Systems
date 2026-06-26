"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import GlassCard from "@/components/GlassCard";
import { Monitor, Laptop, Tablet, Settings, Box, ArrowRight, Zap, ShieldCheck, Clock } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ServicesPage() {
  const services = [
    { 
      icon: <Laptop size={40} />, 
      title: "Laptop Rental", 
      desc: "High-performance laptops from Apple, Dell, and HP. Pre-configured and ready to work." 
    },
    { 
      icon: <Monitor size={40} />, 
      title: "Desktop Solutions", 
      desc: "Bulk workstations and power-desktops for call centers, offices, and developers." 
    },
    { 
      icon: <Tablet size={40} />, 
      title: "Tablet Solutions", 
      desc: "iPad and Android tablet rentals for events, surveys, and mobile workforces." 
    },
    { 
      icon: <Settings size={40} />, 
      title: "Managed Support", 
      desc: "On-site technicians and remote helpdesk to ensure 100% operational uptime." 
    },
    { 
      icon: <Box size={40} />, 
      title: "Bulk Deployment", 
      desc: "Scaling to thousands of units with ease. We handle the logistics; you handle the business." 
    },
    { 
      icon: <Zap size={40} />, 
      title: "Rapid Recovery", 
      desc: "Emergency hardware replacement and disaster recovery setups within 24 hours." 
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const item: any = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <main className="relative flex flex-col w-full pt-44 pb-32">
      <Navbar />
      
      {/* Clean Text Area (instead of banner) */}
      <section className="px-6 relative mb-24 md:mb-32">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center"
          >
            <div className="text-brand-green text-[11px] font-mono tracking-[0.3em] uppercase mb-6">● Expertise</div>
            <h1 className="text-6xl md:text-8xl font-display font-extrabold leading-tight mb-8">
              What <span className="text-gradient">We Do.</span>
            </h1>
            <p className="text-white/70 text-xl md:text-2xl max-w-4xl leading-relaxed font-medium">
              We provide the hardware backbone for Indias most ambitious companies. 
              Reliable, scalable, and delivered with technical precision.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid with Scroll Animations */}
      <section className="px-6 relative mb-32 md:mb-48">
        <div className="container mx-auto">
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
          >
            {services.map((svc, i) => (
              <motion.div key={i} variants={item}>
                <GlassCard className="h-full p-10 md:p-12 group hover:bg-brand-green/5 transition-all border-white/5">
                  <div className="text-brand-green mb-8 group-hover:scale-110 transition-transform origin-left">
                    {svc.icon}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-display font-bold mb-6 group-hover:text-brand-green transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-white/40 leading-relaxed mb-10 text-base md:text-lg">
                    {svc.desc}
                  </p>
                  <Link href="/contact" className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-white/20 group-hover:text-brand-green transition-all">
                    Inquire Now <ArrowRight size={14} />
                  </Link>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="px-6 pb-20">
        <div className="container mx-auto border-t border-white/5 pt-32 md:pt-40">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
              {[
                { icon: <ShieldCheck className="text-brand-cyan" />, title: "Sustained Uptime", text: "We guarantee 99.9% hardware availability with on-site technician replacements." },
                { icon: <Clock className="text-brand-green" />, title: "24-Hour Deployment", text: "From quote signature to local delivery, our turnaround is the fastest in the country." },
                { icon: <Zap className="text-brand-cyan" />, title: "Technical Setup", text: "We don't just deliver boxes; we set up your entire office network if needed." },
              ].map((pillar, i) => (
                <div key={i} className="flex flex-col">
                   <div className="mb-6">{pillar.icon}</div>
                   <h4 className="text-xl font-bold mb-4">{pillar.title}</h4>
                   <p className="text-white/40 leading-relaxed text-sm md:text-base">{pillar.text}</p>
                </div>
              ))}
           </div>
        </div>
      </section>
      {/* Footer (Simplified for Home) */}
      <footer className="py-20 bg-brand-navy/50 backdrop-blur-md text-center border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="text-[10px] font-mono text-white/20 uppercase tracking-[0.4em]">
            Industrial Strength Infrastructure · Since 1995
          </div>
        </div>
      </footer>
    </main>
  );
}
