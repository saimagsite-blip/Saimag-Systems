"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Monitor, Laptop, Box } from "lucide-react";
import Navbar from "@/components/Navbar";
import ScrollVideoBackground from "@/components/ScrollVideoBackground";
import Footer from "@/components/Footer";

export default function Home() {
  const rawScrollYProgress = useMotionValue(0);

  // Clamp 3D background animation progress so it completes 100% on Reliable Infrastructure section (Section 6)
  const backgroundAnimationProgress = useTransform(rawScrollYProgress, [0, 0.85], [0, 1], { clamp: true });

  useEffect(() => {
    let ticking = false;

    const computeProgress = () => {
      const docEl = document.documentElement;
      const body = document.body;
      const scrollTop = window.scrollY || docEl.scrollTop || body.scrollTop || 0;
      const scrollHeight = Math.max(
        docEl.scrollHeight, body.scrollHeight,
        docEl.offsetHeight, body.offsetHeight,
        docEl.clientHeight
      );
      const clientHeight = window.innerHeight || docEl.clientHeight;
      const maxScroll = scrollHeight - clientHeight;
      const progress = maxScroll > 0 ? scrollTop / maxScroll : 0;

      rawScrollYProgress.set(Math.min(1, Math.max(0, progress)));
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(computeProgress);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    computeProgress();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [rawScrollYProgress]);

  // Fast, smooth section entrance variants
  const sectionVariants: any = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  return (
    <main className="relative isolate w-full bg-transparent overflow-x-hidden min-h-screen">
      <ScrollVideoBackground frameCount={602} scrollYProgress={backgroundAnimationProgress} />
      
      <Navbar />

      {/* Top Scroll Progress Indicator */}
      <div className="hidden lg:block fixed top-0 left-0 w-full h-[2px] z-[101]">
        <motion.div 
          className="h-full bg-gradient-to-r from-brand-green to-brand-cyan shadow-[0_0_10px_rgba(125,193,67,0.5)]"
          style={{ scaleX: backgroundAnimationProgress, transformOrigin: "0%" }}
        />
      </div>

      {/* SECTION 1: HERO / INTRO */}
      <section className="w-full flex items-center relative px-6 md:px-12 lg:px-24 pt-28 md:pt-36 pb-16 min-h-[90vh]">
        <div className="container mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={sectionVariants}
            className="flex flex-col items-start text-left max-w-5xl transform-gpu"
          >
            <div className="text-brand-green text-[10px] font-mono tracking-[0.4em] uppercase mb-6 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-brand-green/40" /> Since 1995
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-display font-extrabold leading-tight mb-6 sm:mb-8">
              <span className="sm:whitespace-nowrap">Empowering <span className="text-gradient">Enterprises</span></span> <br />
              <span className="sm:whitespace-nowrap">Across India</span>
            </h1>
            <p className="text-[var(--foreground)]/70 text-lg md:text-xl max-w-lg mb-10 leading-relaxed">
              Reliable IT rental solutions for businesses of all sizes. 
              Delivered overnight. Supported on site.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link href="/products">
                <button className="px-8 py-4 rounded-xl btn-primary-gradient text-brand-navy font-bold flex items-center gap-2 group shadow-xl cursor-pointer">
                  Rent Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link href="/why-saimag">
                <button className="px-8 py-4 rounded-xl border border-[var(--foreground)]/10 bg-[var(--foreground)]/5 text-[var(--foreground)] font-semibold hover:bg-[var(--foreground)]/10 transition-colors cursor-pointer">
                  Our Story
                </button>
              </Link>
            </div>

            {/* Mobile Scroll Indicator */}
            <motion.div 
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
              className="flex md:hidden items-center gap-2 mt-8 text-[var(--foreground)]/60 hover:text-brand-green cursor-pointer"
              onClick={() => {
                window.scrollBy({ top: window.innerHeight * 0.7, behavior: 'smooth' });
              }}
            >
              <span className="text-[11px] font-mono uppercase tracking-widest text-brand-green">Scroll Down</span>
              <ChevronDown className="w-4 h-4 animate-bounce text-brand-green" />
            </motion.div>
          </motion.div>
        </div>

        {/* Desktop Scroll Down Indicator */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
          className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-[var(--foreground)]/50 hover:text-brand-green cursor-pointer z-20"
          onClick={() => {
            window.scrollBy({ top: window.innerHeight * 0.85, behavior: 'smooth' });
          }}
        >
          <span className="text-[10px] font-mono uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-5 h-5 animate-bounce text-brand-green" />
        </motion.div>
      </section>

      {/* SECTION 2: PRECISION HARDWARE */}
      <section className="w-full flex items-center relative px-6 md:px-12 lg:px-24 py-16 md:py-28 min-h-[85vh]">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={sectionVariants}
              className="flex flex-col items-start text-left transform-gpu"
            >
              <div className="text-brand-green text-[11px] font-mono tracking-[0.3em] uppercase mb-4">● Precision Hardware</div>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-bold leading-tight mb-8 whitespace-nowrap">
                Built for <span className="text-gradient">demands.</span>
              </h2>
              <p className="text-[var(--foreground)]/70 text-lg md:text-xl mb-8 leading-relaxed max-w-lg">
                Enterprise grade devices, laptops, desktops, workstations, maintained to exact specifications and ready to deploy instantly.
              </p>
              <Link href="/products">
                <button className="px-6 py-3 rounded-lg border border-brand-green/30 text-brand-green font-semibold hover:bg-brand-green/10 transition-colors flex items-center gap-2 cursor-pointer">
                  Our Specifications <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4 }}
              className="transform-gpu"
            >
              <div className="p-8 rounded-2xl border border-brand-green/20 bg-[#0a210e]/90 shadow-2xl">
                <h3 className="text-xl font-bold mb-6 text-brand-green">Saimag Certified Spec Sheet</h3>
                <div className="space-y-4">
                  {[
                    { 
                      label: "Premium Laptops", 
                      specs: [
                        "Apple Macbook Air M2, 16GB RAM, 256 SSD",
                        "Core i5/i7, 8GB - 16 GB RAM, 256 GB SSD"
                      ] 
                    },
                    { 
                      label: "Enterprise Desktops", 
                      specs: [
                        "Core i5, 8GB, 256GB SSD"
                      ] 
                    },
                    { 
                      label: "Pro Displays", 
                      specs: [
                        "22” FHD Monitors"
                      ] 
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="pb-3 border-b border-[var(--foreground)]/10 last:border-0 last:pb-0">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-brand-green">{item.label}</div>
                      {item.specs.map((s, sIdx) => (
                        <div key={sIdx} className="text-sm font-semibold text-[var(--foreground)]/90 mt-1 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-green/60" />
                          {s}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SCALE & SUPPORT */}
      <section className="w-full flex items-center relative px-6 md:px-12 lg:px-24 py-16 md:py-28 min-h-[85vh]">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-2 gap-3 md:gap-6 transform-gpu"
            >
              {[
                { val: "30+", label: "Years of Trust" },
                { val: "Pan-India", label: "Delivery Network" },
              ].map((stat, idx) => (
                <div key={idx} className="p-6 rounded-2xl border border-brand-green/20 bg-[#0a210e]/90 hover:border-brand-green/40 transition-all text-center shadow-xl">
                  <div className="text-4xl font-display font-extrabold text-brand-green mb-2">{stat.val}</div>
                  <div className="text-[9px] font-mono uppercase tracking-wider text-brand-green/80">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={sectionVariants}
              className="flex flex-col items-start lg:items-end text-left lg:text-right transform-gpu"
            >
              <div className="text-brand-cyan text-[11px] font-mono tracking-[0.3em] uppercase mb-4">● Pan India Support</div>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-bold leading-tight mb-8 whitespace-nowrap">
                Wherever <span className="text-gradient">you work.</span>
              </h2>
              <p className="text-[var(--foreground)]/70 text-lg mb-8 leading-relaxed max-w-lg">
                Strategic fulfillment hubs in Mumbai, Delhi, Bengaluru, Chennai, Hyderabad, and Pune ensure rapid delivery and instant engineering backup.
              </p>
              <Link href="/why-saimag">
                <button className="px-6 py-3 rounded-lg border border-brand-cyan/30 text-brand-cyan font-semibold hover:bg-brand-cyan/10 transition-colors flex items-center gap-2 cursor-pointer">
                  Explore Footprint <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 4: PORTFOLIO */}
      <section className="w-full flex items-center relative px-6 md:px-12 lg:px-24 py-16 md:py-28 min-h-[85vh]">
        <div className="container mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={sectionVariants}
            className="flex flex-col items-start text-left mb-12 transform-gpu"
          >
            <div className="text-brand-green text-[11px] font-mono tracking-[0.2em] uppercase mb-4">Device Portfolio</div>
            <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-6">
              Every device <span className="text-gradient">you need.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
            {[
              { icon: <Monitor className="w-6 h-6" />, label: "Desktops", desc: "Corporate workstations and custom configurations built for continuous operation." },
              { icon: <Laptop className="w-6 h-6" />, label: "Laptops", desc: "Premium fleets from Apple, Dell, and HP pre-loaded with your corporate image." },
              { icon: <Box className="w-6 h-6" />, label: "Bulk Supply", desc: "Ready to ship inventory capable of scaling teams by hundreds in hours." },
            ].map((service, i) => (
              <Link href="/products" key={i} className="block cursor-pointer group">
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-start p-5 md:p-8 rounded-2xl border border-brand-green/20 bg-[#0a210e]/90 group-hover:border-brand-green/40 transition-all shadow-xl h-full transform-gpu"
                >
                  <div className="text-brand-green mb-6">{service.icon}</div>
                  <h3 className="text-xl font-bold text-brand-green mb-3 flex items-center justify-between w-full">
                    {service.label}
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </h3>
                  <p className="text-brand-green/70 text-sm leading-relaxed">{service.desc}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: CTA & ASSETS DEPLOYED CARD (Reliable Infrastructure.) */}
      <section className="w-full flex flex-col justify-between items-center relative px-4 sm:px-6 md:px-12 lg:px-24 py-16 md:py-28 min-h-[85vh]">
        <div className="container mx-auto flex-grow flex flex-col items-center justify-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={sectionVariants}
            className="flex flex-col items-center text-center max-w-4xl mb-8 md:mb-12 transform-gpu"
          >
            <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-extrabold leading-tight mb-4 md:mb-6 whitespace-nowrap">
              Reliable <span className="text-gradient">Infrastructure.</span>
            </h2>
            <p className="text-[var(--foreground)]/60 text-base md:text-xl max-w-xl mb-6 md:mb-8 leading-relaxed">
              Saimag Systems. Trusted since 1995. One call. One WhatsApp. Delivered tomorrow.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/contact">
                <button className="px-8 py-3.5 md:px-10 md:py-4 rounded-xl btn-primary-gradient text-brand-navy font-bold text-base md:text-lg shadow-2xl cursor-pointer">
                  Get Started
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 7: HOME PAGE FOOTER */}
      <section className="w-full relative bg-transparent">
        <Footer transparent />
      </section>

    </main>
  );
}
