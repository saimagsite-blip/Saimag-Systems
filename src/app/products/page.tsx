"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import GlassCard from "@/components/GlassCard";
import { Monitor, Laptop, Tablet, Printer, ArrowRight, X, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function ProductsPage() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative flex flex-col w-full pt-32 pb-20">
      <Navbar />
      
      <section className="px-6 relative">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center mb-20"
          >
            <div className="text-brand-cyan text-[11px] font-mono tracking-[0.3em] uppercase mb-6">● Full Inventory</div>
            <h1 className="text-6xl md:text-8xl font-display font-extrabold leading-tight mb-8">
              Our Rental <br />
              <span className="text-gradient">Products</span>
            </h1>
            <p className="text-white/50 text-xl max-w-2xl leading-relaxed">
              Explore our fleet of high-specification IT equipment. Maintained to perfection, ready to deploy.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-4 mt-12 bg-white/5 p-2 rounded-2xl border border-white/10">
              {["All Hardware", "Laptops", "Desktops", "Monitors", "Printers", "Tablets"].map((cat, i) => (
                <button 
                  key={i} 
                  className={`px-6 py-2 rounded-xl text-xs font-semibold transition-all ${
                    cat === "All Hardware" ? "bg-brand-green text-brand-navy shadow-lg" : "text-white/40 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Core i5 8GB 256 SSD + Monitor", category: "DESKTOPS", icon: <Monitor /> },
              { title: "Core i5 8GB 256 SSD", category: "LAPTOPS", icon: <Laptop /> },
              { title: "Core i7 8GB 256 SSD", category: "LAPTOPS", icon: <Laptop /> },
              { title: "24\" FHD Monitor", category: "MONITORS", icon: <Monitor /> },
              { title: "MacBook Air M1", category: "LAPTOPS", icon: <Laptop /> },
              { title: "Refurbished Dell Latitude", category: "SECONDZ", icon: <Laptop /> },
              { title: "iPad Air 5th Gen", category: "TABLETS", icon: <Tablet /> },
              { title: "HP LaserJet Enterprise", category: "PRINTERS", icon: <Printer /> },
              { title: "27\" 4K Graphic Monitor", category: "MONITORS", icon: <Monitor /> },
            ].map((product, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link href="/contact">
                  <GlassCard className="group cursor-pointer p-0 overflow-hidden border-white/10 hover:border-brand-green/30">
                    <div className="h-56 bg-white/[0.02] flex items-center justify-center border-b border-white/5 relative group-hover:bg-brand-green/5 transition-all">
                      <div className="text-white/10 group-hover:scale-110 group-hover:text-brand-green/20 transition-all duration-700">
                        {product.icon && React.isValidElement(product.icon) ? React.cloneElement(product.icon as React.ReactElement<{size: number}>, { size: 80 }) : null}
                      </div>
                      <div className="absolute top-6 left-6 text-[10px] font-mono text-brand-green opacity-40 uppercase tracking-widest">
                        {product.category}
                      </div>
                    </div>
                    <div className="p-8">
                      <h4 className="text-xl font-bold mb-8 group-hover:text-brand-green transition-colors">{product.title}</h4>
                      <div className="flex items-center justify-between">
                        <span className="text-white/20 text-[10px] font-mono uppercase tracking-widest group-hover:text-white/40 transition-colors">Starting Quote: ₹1200/mo</span>
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-brand-navy transition-all">
                          <ArrowRight size={16} />
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popup Message */}
      <AnimatePresence>
        {showPopup && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-10 left-10 z-[110] max-w-sm"
          >
            <GlassCard className="p-8 border-brand-green/30 bg-brand-navy/90 backdrop-blur-2xl shadow-[0_0_50px_rgba(125,193,67,0.15)]">
              <button 
                onClick={() => setShowPopup(false)}
                className="absolute top-4 right-4 text-white/20 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
              <div className="flex items-center gap-3 mb-4 text-brand-green">
                <Info size={20} />
                <span className="text-xs font-mono uppercase tracking-widest font-bold">Heads Up</span>
              </div>
              <p className="text-sm text-white/70 leading-relaxed mb-6">
                These are some of our most popular fast-moving products. <br /><br />
                Looking for something else? We may still be able to help — get in touch.
              </p>
              <Link href="/contact">
                <button className="text-xs font-bold text-brand-green flex items-center gap-2 group">
                  Contact Specialist
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="py-20 px-6 border-t border-white/5 mt-32 text-center opacity-30 text-[10px] font-mono tracking-[0.3em] uppercase">
        Saimag Systems IT Inventory 2026
      </footer>
    </main>
  );
}
