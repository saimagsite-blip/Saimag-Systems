"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import GlassCard from "@/components/GlassCard";
import { Phone, Mail, MapPin, MessageSquare, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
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
            <div className="text-brand-green text-[11px] font-mono tracking-[0.3em] uppercase mb-6">● Let&apos;s Talk</div>
            <h1 className="text-6xl md:text-8xl font-display font-extrabold leading-tight mb-8">
              Reliability <br />
              <span className="text-gradient">Starts Here</span>
            </h1>
            <p className="text-white/50 text-xl max-w-2xl leading-relaxed">
              We operate across all major Indian metros with on-site technician support available 24/7.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="flex flex-col justify-center">
              <h2 className="text-4xl font-display font-bold mb-12">Connect with our <br /> sales specialists.</h2>
              
              <div className="flex flex-col gap-10">
                {[
                  { icon: <Phone />, label: "Emergency Hotline", val: "+91 7208499092", sub: "Available 24/7 for support" },
                  { icon: <Mail />, label: "Sales Email", val: "sales@saimag.net", sub: "Get a quote within 2 hours" },
                  { icon: <MapPin />, label: "Headquarters", val: "Khar West, Mumbai", sub: "603 Simran Plaza, 4th Road" },
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-8 group cursor-pointer"
                  >
                    <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-brand-navy transition-all duration-500">
                      {item.icon && React.isValidElement(item.icon) ? React.cloneElement(item.icon as React.ReactElement<{size: number}>, { size: 24 }) : null}
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em] mb-1">{item.label}</div>
                      <div className="text-xl font-bold group-hover:text-brand-green transition-colors">{item.val}</div>
                      <div className="text-xs text-white/20 mt-1">{item.sub}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-16 bg-[#25D366]/10 p-10 rounded-3xl border border-[#25D366]/20 group cursor-pointer hover:bg-[#25D366]/20 transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-[#25D366] rounded-xl text-white">
                    <MessageSquare size={24} />
                  </div>
                  <ArrowUpRight size={24} className="text-[#25D366] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-[#25D366]">Express Quote</h3>
                <p className="text-white/40 text-sm">Scan or click to chat with us immediately on WhatsApp for bulk inquiries.</p>
              </motion.div>
            </div>

            <GlassCard className="p-10 md:p-16 border-white/10">
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">Full Name *</label>
                  <input required type="text" placeholder="John Doe" className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-brand-green transition-colors" />
                </div>
                
                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">Email Address *</label>
                  <input required type="email" placeholder="john@company.com" className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-brand-green transition-colors" />
                </div>

                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">Phone Number *</label>
                  <input required type="tel" placeholder="+91 99999 99999" className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-brand-green transition-colors" />
                </div>

                <div className="flex flex-col gap-3">
                  <label className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">Message *</label>
                  <textarea required rows={4} placeholder="Describe your technical requirements..." className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-brand-green transition-colors resize-none" />
                </div>

                <button type="submit" className="w-full py-6 rounded-2xl btn-primary-gradient text-brand-navy font-bold text-xl flex items-center justify-center gap-3 shadow-2xl">
                  Send Message
                  <ArrowRight size={22} />
                </button>
              </form>
            </GlassCard>
          </div>
        </div>
      </section>

      <footer className="py-20 px-6 border-t border-white/5 mt-40 text-center opacity-30 text-[10px] font-mono tracking-[0.4em] uppercase">
        Connecting Pan-India Infrastructure
      </footer>
    </main>
  );
}
