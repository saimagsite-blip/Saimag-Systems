"use client";

import React from "react";
import { motion } from "framer-motion";

export const clientsData = [
  { 
    name: "Accenture", 
    tag: "Global Tech & Consulting", 
    desc: "Multi-city enterprise workforce hardware provisioning",
    logoPath: "/client-logos/Accenture.webp"
  },
  { 
    name: "NCR", 
    tag: "Banking & Retail Tech", 
    desc: "Mission-critical financial terminal & hardware rentals",
    logoPath: "/client-logos/NCR.png"
  },
  { 
    name: "Hexaware", 
    tag: "IT Services & Automation", 
    desc: "Scalable developer fleets & workstation deployments",
    logoPath: "/client-logos/Hexaware.png"
  },
  { 
    name: "Lionbridge", 
    tag: "AI & Localization Tech", 
    desc: "High-spec secure workstations for global teams",
    logoPath: "/client-logos/Lionbridge.png"
  },
  { 
    name: "Orange Telecom", 
    tag: "Global Telecom & Cloud", 
    desc: "Overnight network & communications infrastructure",
    logoPath: "/client-logos/Orange Telecom.png"
  },
  { 
    name: "All India Gems", 
    tag: "Gems & Jewellery Sector", 
    desc: "High-security corporate displays & computing fleets",
    logoPath: "/client-logos/All India Gems.avif"
  },
  { 
    name: "Brut Media", 
    tag: "Global Digital Media", 
    desc: "High-performance editing laptops & color-accurate displays",
    logoPath: "/client-logos/Brut Media.png"
  },
];

export function IndustryLeadersShowcase() {
  return (
    <section className="relative w-full py-10 md:py-16 px-4 md:px-12 lg:px-24 bg-transparent overflow-hidden isolate">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-10 md:mb-14">
          <div className="text-brand-green text-[11px] font-mono tracking-[0.3em] uppercase mb-3 flex items-center gap-2">
            <span className="w-6 h-[1px] bg-brand-green/50" /> Businesses We Worked With <span className="w-6 h-[1px] bg-brand-green/50" />
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold leading-tight text-[var(--foreground)]">
            Trusted by <span className="text-gradient">Industry Leaders</span>
          </h2>
          <p className="text-[var(--foreground)]/60 text-sm md:text-base max-w-2xl mt-3 leading-relaxed">
            Partnering with global conglomerates, media powerhouses, and tech pioneers across India.
          </p>
        </div>

        {/* Client Logos Grid — Adjusted bigger card size & prominent logo display */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {clientsData.map((client, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06, duration: 0.5 }}
              className="group relative p-6 md:p-7 rounded-2xl border border-brand-green/20 bg-brand-navy-light/70 backdrop-blur-xl hover:bg-brand-navy-light hover:border-brand-green/50 transition-all duration-300 flex flex-col justify-between h-60 md:h-64 shadow-xl hover:shadow-[0_0_30px_rgba(125,193,67,0.2)]"
            >
              {/* Prominent Logo Container */}
              <div className="flex items-center justify-between mb-4">
                <div className="h-16 md:h-20 max-w-[85%] px-4 py-2.5 rounded-xl bg-white/90 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:scale-105 group-hover:bg-white transition-all shadow-md">
                  <img 
                    src={client.logoPath} 
                    alt={`${client.name} Logo`} 
                    className="max-h-full max-w-full object-contain filter drop-shadow-sm" 
                  />
                </div>
                <div className="w-2.5 h-2.5 rounded-full bg-brand-green/40 group-hover:bg-brand-green group-hover:shadow-[0_0_12px_#7DC143] transition-all" />
              </div>

              <div>
                <div className="text-[11px] font-mono text-brand-green font-bold uppercase tracking-wider mb-1">
                  {client.tag}
                </div>
                <h3 className="text-xl font-display font-extrabold text-[var(--foreground)] group-hover:text-brand-green transition-colors leading-tight">
                  {client.name}
                </h3>
              </div>

              <p className="text-xs text-[var(--foreground)]/60 group-hover:text-[var(--foreground)]/90 transition-colors line-clamp-2 leading-relaxed mt-2">
                {client.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AssetsDeployedFooterCard() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-6 py-2 md:py-3">
      <div className="p-6 md:p-8 rounded-2xl border border-brand-green/20 bg-gradient-to-r from-brand-navy-light/40 via-brand-navy/40 to-brand-navy-light/40 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left shadow-2xl">
        <div>
          <div className="text-2xl md:text-3xl font-display font-bold text-brand-green">
            Businesses Served Across India
          </div>
          <div className="text-sm text-[var(--foreground)]/60 mt-1">
            Serving Fortune 500 enterprises, MNCs, BPOs, and growing startups nationwide.
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0 flex-wrap justify-center md:justify-end">
          <span className="px-4 py-2 rounded-xl bg-brand-green/10 border border-brand-green/30 text-brand-green text-xs font-mono font-bold uppercase tracking-wider">
            100% SLA Guarantee
          </span>
          <span className="px-4 py-2 rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-mono font-bold uppercase tracking-wider">
            Overnight Delivery
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ClientShowcase() {
  return (
    <div className="w-full flex flex-col gap-8">
      <IndustryLeadersShowcase />
      <AssetsDeployedFooterCard />
    </div>
  );
}
