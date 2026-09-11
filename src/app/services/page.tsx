"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import GlassCard from "@/components/GlassCard";
import { Server, Laptop, Network, Database, Apple, LifeBuoy, ArrowRight, ShieldCheck, Clock, Zap } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { servicesData } from "@/data/services";

export default function ServicesPage() {
  return (
    <main className="relative flex flex-col w-full pt-24 md:pt-28 pb-20 bg-[var(--background)] min-h-screen">
      <Navbar />
      
      {/* Clean Text Area (instead of banner) */}
      <section className="relative mb-10 md:mb-16">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center"
          >
            <div className="text-brand-green text-[11px] font-mono tracking-[0.3em] uppercase mb-4">● Expertise</div>
            <h1 className="text-4xl md:text-7xl font-display font-extrabold leading-tight mb-4 text-[var(--foreground)]">
              What <span className="text-gradient">We Do.</span>
            </h1>
            <p className="text-[var(--foreground)] opacity-70 text-sm md:text-xl max-w-3xl leading-relaxed font-medium">
              We provide the hardware backbone for India's most ambitious companies. 
              Reliable, scalable, and delivered with technical precision.
            </p>
          </motion.div>
        </div>
      </section>
 
      {/* Services Grid with Scroll Animations */}
      <section className="relative mb-12 md:mb-20">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {servicesData.map((service, i) => {
              const IconComponent = {
                Server, Laptop, Network, Database, Apple, LifeBuoy
              }[service.icon] || Server;

              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link href={`/services/${service.id}`} className="block h-full cursor-pointer">
                    <GlassCard className="flex flex-col h-full bg-[var(--brand-navy-light)]/[0.8] group hover:bg-[var(--brand-navy-light)] transition-all hover:scale-[1.02] hover:shadow-2xl hover:shadow-[var(--brand-green)]/10">
                      <div className="text-[10px] font-mono text-[var(--foreground)] opacity-50 tracking-widest uppercase mb-4 flex items-center justify-between">
                        {service.category}
                        <IconComponent size={20} className="text-brand-green opacity-80" />
                      </div>
                      <h3 className="text-xl font-bold mb-3 flex-grow text-[var(--foreground)]">{service.title}</h3>
                      <p className="text-[var(--foreground)] opacity-60 text-sm mb-6 leading-relaxed">{service.desc}</p>
                      <div className="pt-4 border-t border-[var(--brand-green)]/10 flex items-center justify-between">
                        <span className="text-[10px] font-mono text-[var(--foreground)] opacity-40 tracking-widest uppercase group-hover:text-brand-green transition-colors">Explore Solution</span>
                        <div className="w-9 h-9 rounded-full bg-[var(--foreground)]/5 flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-[var(--background)] transition-all">
                          <ArrowRight size={16} />
                        </div>
                      </div>
                    </GlassCard>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
 
      {/* Value Pillars */}
      <section className="pb-12">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 border-t border-white/5 pt-12">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {[
                { icon: <ShieldCheck className="text-brand-cyan" />, title: "Sustained Uptime", text: "We guarantee 99.9% hardware availability with on site technician replacements." },
                { icon: <Clock className="text-brand-green" />, title: "24-Hour Deployment", text: "From quote signature to local delivery, our turnaround is the fastest in the country." },
                { icon: <Zap className="text-brand-cyan" />, title: "Technical Setup", text: "We don't just deliver boxes; we provide complete hardware setup and technical assistance." },
              ].map((pillar, i) => (
                <div key={i} className="flex flex-col">
                   <div className="mb-3">{pillar.icon && React.isValidElement(pillar.icon) ? React.cloneElement(pillar.icon as React.ReactElement<{size: number}>, { size: 26 }) : null}</div>
                   <h4 className="text-base md:text-lg font-bold mb-2 text-[var(--foreground)]">{pillar.title}</h4>
                   <p className="text-[var(--foreground)] opacity-50 leading-relaxed text-xs md:text-sm">{pillar.text}</p>
                </div>
              ))}
           </div>
        </div>
      </section>
      
      {/* Footer (Simplified for Home) */}
      <footer className="lg:hidden py-10 bg-[var(--brand-navy-light)]/50 backdrop-blur-md text-center border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-[10px] font-mono text-[var(--foreground)] opacity-30 uppercase tracking-[0.4em]">
            Industrial Strength Infrastructure · Since 1995
          </div>
        </div>
      </footer>
    </main>
  );
}
