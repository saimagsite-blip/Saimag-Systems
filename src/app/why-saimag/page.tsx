"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import GlassCard from "@/components/GlassCard";
import { Star, ShieldCheck, Zap, Clock, BarChart, MapPin, Building2, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { IndustryLeadersShowcase } from "@/components/ClientShowcase";

export default function WhySaimagPage() {
  const hubs = [
    { city: "Mumbai (HQ)", desc: "Central Headquarters & primary configuration nerve center." },
    { city: "Delhi (NCR)", desc: "Northern hub serving Noida, Gurugram & Capital region." },
    { city: "Bengaluru", desc: "Southern tech corridor node supporting enterprise IT fleets." },
    { city: "Chennai", desc: "Automotive & tech regional support depot." },
    { city: "Hyderabad", desc: "Central Deccan hub supporting corporate & fintech fleets." },
    { city: "Pune", desc: "Western industrial node for manufacturing & tech parks." },
  ];

  return (
    <main className="relative flex flex-col w-full pt-28 pb-20 bg-brand-navy min-h-screen overflow-hidden">
      <Navbar />
      
      <section className="relative">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center mb-10 md:mb-12"
          >
            <div className="text-brand-green text-[11px] font-mono tracking-[0.3em] uppercase mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
              Advantage
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold leading-tight mb-4">
              Why <span className="text-gradient">Saimag?</span>
            </h1>
            <p className="text-white/50 text-base md:text-lg max-w-2xl leading-relaxed">
              Trusted by enterprises across India since 1995. Headquartered in Mumbai with strategic fulfillment hubs nationwide.
            </p>
          </motion.div>

          {/* Businesses We Worked With — Moved to top */}
          <div className="mb-14">
            <IndustryLeadersShowcase />
          </div>

          {/* Who We Are & Mission & Office Images */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">
             <motion.div 
               initial={{ opacity: 0, x: -30 }} 
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="relative space-y-8"
             >
                <div>
                  <div className="text-brand-green text-[11px] font-mono tracking-[0.3em] uppercase mb-3">● Who We Are</div>
                  <h2 className="text-3xl md:text-4xl font-display font-bold leading-tight mb-3 text-[var(--foreground)]">
                    India&apos;s Trusted Enterprise IT Partner
                  </h2>
                  <p className="text-white/70 text-base md:text-lg leading-relaxed font-medium">
                    Established in 1995 and headquartered in Mumbai, Saimag Systems is a premier IT hardware rental provider delivering pre-configured, enterprise-grade laptops, desktops, and displays to businesses nationwide.
                  </p>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <div className="text-brand-green text-[11px] font-mono tracking-[0.3em] uppercase mb-3">● Our Mission</div>
                  <h3 className="text-2xl md:text-3xl font-display font-bold leading-tight mb-3 text-[var(--foreground)]">
                    We keep you running.
                  </h3>
                  <p className="text-white/70 text-base md:text-lg leading-relaxed font-medium">
                    Hardware should never be a bottleneck. Whether it&apos;s a single laptop or a fleet of hundreds, Saimag is here to ensure your business operations never stop.
                  </p>
                </div>
             </motion.div>
             
             <motion.div 
               initial={{ opacity: 0, x: 30 }} 
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="grid grid-cols-2 gap-4"
             >
                <img src="/saimag-office.png" alt="Saimag Office Mumbai Headquarters" className="rounded-3xl border border-white/10 w-full aspect-square object-cover shadow-[0_0_50px_rgba(125,193,67,0.15)] hover:border-brand-green/30 transition-all duration-500" />
                <div className="flex flex-col gap-4">
                  <div className="h-1/2 rounded-3xl bg-brand-green/10 border border-brand-green/20 p-5 flex flex-col justify-end">
                    <div className="flex items-center gap-2 text-brand-green mb-1">
                      <Calendar size={18} />
                      <span className="text-2xl font-bold">1995</span>
                    </div>
                    <span className="text-[10px] font-mono uppercase text-white/50 tracking-widest">Established Year</span>
                  </div>
                  <div className="h-1/2 rounded-3xl bg-brand-cyan/10 border border-brand-cyan/20 p-5 flex flex-col justify-end">
                    <div className="flex items-center gap-2 text-brand-cyan mb-1">
                      <Building2 size={18} />
                      <span className="text-lg font-bold">Mumbai HQ</span>
                    </div>
                    <span className="text-[10px] font-mono uppercase text-white/50 tracking-widest">Central Command</span>
                  </div>
                </div>
             </motion.div>
          </div>

          {/* Testimonials & Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div className="flex flex-col gap-8">
              <h2 className="text-3xl md:text-4xl font-display font-bold leading-tight text-[var(--foreground)]">
                The experience businesses trust.
              </h2>
              <div className="flex flex-col gap-4">
                {[
                  { name: "Editor Ganesh", pos: "IT Manager", text: "While searching for a computer rental in Mumbai, none matched the experience I had with Saimag Systems. Response time is incredible." },
                  { name: "Nilesh Gupta", pos: "IT Manager", text: "Needed a laptop on urgent basis as a professional wedding photographer — service beyond expectations." },
                  { name: "Anita Desai", pos: "Operations Head", text: "Saimag has been our go-to for all IT rentals. Response time is incredible and equipment is always top-notch." },
                ].map((rev, i) => (
                  <GlassCard key={i} className="p-6 group hover:border-brand-green/40 transition-colors">
                    <div className="flex gap-1 mb-3 text-brand-green">
                      {[1,2,3,4,5].map(j => <Star key={j} size={12} fill="currentColor" />)}
                    </div>
                    <p className="text-white/60 mb-4 italic leading-relaxed text-sm">&quot;{rev.text}&quot;</p>
                    <div className="flex flex-col">
                      <span className="font-bold text-white/90 text-sm">{rev.name}</span>
                      <span className="text-[10px] font-mono text-brand-green/60 uppercase tracking-widest">{rev.pos}</span>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 justify-center">
               <div className="grid grid-cols-1 gap-4">
                 {[
                   { icon: <ShieldCheck className="text-brand-green" />, title: "Enterprise Grade", text: "Only the highest specification hardware from Dell, HP, Apple and Lenovo." },
                   { icon: <Zap className="text-brand-cyan" />, title: "Boost Efficiency", text: "From order to deliver in as little as 2 hours in major metropolitan areas." },
                   { icon: <Clock className="text-brand-green" />, title: "Dedicated Support", text: "Technical help is just a phone call away, ensuring your team stays productive." },
                   { icon: <BarChart className="text-brand-cyan" />, title: "Scalable Solutions", text: "Rent for a day, a month, or a year. Scale up easily to meet any demand." },
                 ].map((feat, i) => (
                   <GlassCard key={i} className="flex flex-row items-start gap-5 p-5">
                      <div className="mt-1">{feat.icon}</div>
                      <div>
                        <h4 className="text-base font-bold mb-1 text-[var(--foreground)]">{feat.title}</h4>
                        <p className="text-white/50 text-sm leading-relaxed">{feat.text}</p>
                      </div>
                   </GlassCard>
                 ))}
               </div>
            </div>
          </div>

          {/* Footprint Section with City One-Liners */}
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 30, scale: 0.95 },
              show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100 } }
            }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mb-16"
          >
             <div className="text-brand-cyan text-[11px] font-mono tracking-[0.3em] uppercase mb-4 text-center">● Our Footprint</div>
             <GlassCard className="p-6 md:p-10 relative overflow-hidden flex flex-col lg:flex-row gap-8 items-stretch bg-white/[0.02] border-white/5">
                <div className="w-full lg:w-1/2 flex flex-col justify-between gap-6">
                   <div>
                     <h3 className="text-xl font-bold text-brand-cyan mb-4">Strategic Fulfillment Network</h3>
                     <div className="space-y-3">
                        {hubs.map((hub, i) => (
                          <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-brand-cyan/30 transition-all flex flex-col gap-1">
                             <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse shadow-[0_0_10px_rgba(163,230,53,0.7)]" />
                                <span className="font-bold text-sm text-white/90">{hub.city}</span>
                             </div>
                             <p className="text-xs text-white/50 pl-4">{hub.desc}</p>
                          </div>
                        ))}
                     </div>
                   </div>
                   <div className="p-4 rounded-xl bg-brand-cyan/5 border border-brand-cyan/15 flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-brand-cyan shrink-0" />
                      <p className="text-white/70 text-xs leading-relaxed">Central Headquarters in Mumbai with fulfillment hubs across 6 metros ensures overnight delivery across India.</p>
                   </div>
                </div>
                
                <div className="w-full lg:w-1/2 min-h-[350px] rounded-2xl overflow-hidden border border-white/10 relative">
                   <iframe
                      src="https://maps.google.com/maps?q=Saimag%20Systems,%20Simran%20Plaza,%20Khar%20West,%20Mumbai&t=&z=14&ie=UTF8&iwloc=&output=embed"
                      width="100%"
                      height="100%"
                      style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(30%) contrast(90%)", minHeight: "350px" }}
                      allowFullScreen
                      loading="lazy"
                      className="w-full h-full"
                      title="Saimag Systems Location Map"
                   />
                </div>
             </GlassCard>
          </motion.div>

          {/* Stat Wall */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
              { val: "1995", label: "Established Year" },
              { val: "Mumbai", label: "Headquarters" },
              { val: "Pan-India", label: "Businesses Served" },
              { val: "Large Fleet", label: "Active Devices" },
            ].map((s, i) => (
              <div key={i} className="text-center p-6 glass-card">
                <div className="text-3xl md:text-4xl font-display font-bold text-brand-green mb-1">{s.val}</div>
                <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest">{s.label}</div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <footer className="lg:hidden py-10 bg-brand-navy/50 backdrop-blur-md text-center border-t border-white/5 mt-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-[10px] font-mono text-white/30 uppercase tracking-[0.4em]">
            Saimag Systems · Mumbai Headquarters · Since 1995
          </div>
        </div>
      </footer>
    </main>
  );
}
