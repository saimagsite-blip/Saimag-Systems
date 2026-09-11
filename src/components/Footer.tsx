"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, ShieldCheck, Clock } from "lucide-react";

interface FooterProps {
  transparent?: boolean;
}

const Footer: React.FC<FooterProps> = ({ transparent = false }) => {
  return (
    <footer className={`relative w-full text-[var(--foreground)] border-t border-brand-green/20 pt-8 md:pt-16 pb-6 md:pb-12 overflow-hidden isolate z-20 ${transparent ? 'bg-transparent' : 'bg-[var(--brand-navy)]'}`}>
      {/* Top ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-brand-green/50 to-transparent shadow-[0_0_20px_#7DC143]" />

      <div className="max-w-7xl mx-auto px-4 md:px-10">
        {/* Main Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 md:gap-10 pb-8 md:pb-16 border-b border-[var(--foreground)]/10">
          
          {/* Brand Info — full width on mobile, 2 cols on desktop */}
          <div className="col-span-2 lg:col-span-2 flex flex-col items-start pr-0 lg:pr-8">
            <Link href="/" className="flex items-center mb-3 md:mb-6 group">
              <img 
                src="/logo-saimagsystems-nobg.png" 
                alt="Saimag Systems" 
                className="h-5.5 sm:h-6 md:h-8 w-auto object-contain transition-transform group-hover:scale-105 duration-300 logo-img"
              />
            </Link>
            
            <p className="text-[var(--foreground)]/70 text-xs md:text-sm leading-relaxed mb-4 md:mb-6 max-w-md">
              Empowering Enterprises Across India Since 1995. High-specification IT hardware rental solutions — pre-configured, securely imaged, and delivered overnight with on-site technical support.
            </p>

            <div className="flex flex-wrap gap-2 text-[10px] md:text-xs font-mono uppercase tracking-wider text-brand-green">
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-green/10 border border-brand-green/20">
                <ShieldCheck size={12} /> 30+ Years Trust
              </span>
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-green/10 border border-brand-green/20">
                <Clock size={12} /> Dedicated Tech Support
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-2 md:gap-3">
            <h4 className="text-xs md:text-sm font-mono font-bold uppercase tracking-widest text-brand-green mb-1 md:mb-2">
              Navigation
            </h4>
            <ul className="space-y-1.5 md:space-y-2.5 text-xs md:text-sm text-[var(--foreground)]/70">
              <li>
                <Link href="/" className="hover:text-brand-green transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-brand-green transition-colors">Rental Products</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-brand-green transition-colors">Our Services</Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-brand-green transition-colors">Cases</Link>
              </li>

              <li>
                <Link href="/why-saimag" className="hover:text-brand-green transition-colors">Why Choose Us</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-green transition-colors font-bold text-brand-green">Get a Quote</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Solutions */}
          <div className="flex flex-col gap-2 md:gap-3">
            <h4 className="text-xs md:text-sm font-mono font-bold uppercase tracking-widest text-brand-green mb-1 md:mb-2">
              Hardware Solutions
            </h4>
            <ul className="space-y-1.5 md:space-y-2.5 text-xs md:text-sm text-[var(--foreground)]/70">
              <li>
                <Link href="/products" className="hover:text-brand-green transition-colors">Enterprise Laptops</Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-brand-green transition-colors">Desktop Workstations</Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-brand-green transition-colors">Color-Accurate Monitors</Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-brand-green transition-colors">Printers & Tablets</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Key Hubs & Contact — full width on mobile */}
          <div className="col-span-2 lg:col-span-1 flex flex-col gap-2 md:gap-3">
            <h4 className="text-xs md:text-sm font-mono font-bold uppercase tracking-widest text-brand-green mb-1 md:mb-2">
              Pan-India Hubs
            </h4>
            <p className="text-[11px] md:text-xs text-[var(--foreground)]/60 leading-relaxed mb-2">
              Fulfillment centers located in:
            </p>
            <div className="flex flex-wrap gap-1 text-[10px] md:text-xs text-[var(--foreground)]/80 font-mono mb-2 md:mb-4">
              <span className="px-1.5 py-0.5 rounded bg-[var(--foreground)]/5 border border-[var(--foreground)]/10">Mumbai (HQ)</span>
              <span className="px-1.5 py-0.5 rounded bg-[var(--foreground)]/5 border border-[var(--foreground)]/10">Delhi NCR</span>
              <span className="px-1.5 py-0.5 rounded bg-[var(--foreground)]/5 border border-[var(--foreground)]/10">Bengaluru</span>
              <span className="px-1.5 py-0.5 rounded bg-[var(--foreground)]/5 border border-[var(--foreground)]/10">Chennai</span>
              <span className="px-1.5 py-0.5 rounded bg-[var(--foreground)]/5 border border-[var(--foreground)]/10">Hyderabad</span>
              <span className="px-1.5 py-0.5 rounded bg-[var(--foreground)]/5 border border-[var(--foreground)]/10">Pune</span>
            </div>

            <div className="space-y-1 pt-2 border-t border-[var(--foreground)]/10 text-xs text-[var(--foreground)]/70">
              <div className="flex items-center gap-2">
                <Phone size={13} className="text-brand-green shrink-0" />
                <span>+91 7208499092</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={13} className="text-brand-green shrink-0" />
                <span>sales@saimag.net</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Page End Indicator */}
        <div className="pt-4 md:pt-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] md:text-xs font-mono text-[var(--foreground)]/40">
          <div>
            © 2026 Saimag Systems. All rights reserved.
          </div>
          <div className="flex items-center gap-4 uppercase tracking-widest text-[9px] md:text-[10px]">
            <Link href="/" className="hover:text-brand-green transition-colors">Privacy</Link>
            <Link href="/" className="hover:text-brand-green transition-colors">Terms</Link>
            <Link href="/contact" className="hover:text-brand-green transition-colors">Support</Link>
            <span className="text-brand-green/60">● End of Page</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
