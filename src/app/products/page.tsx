"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import GlassCard from "@/components/GlassCard";
import { Monitor, Laptop, Tablet, Printer, ArrowRight, X, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { productsData } from "@/data/products";

export default function ProductsPage() {
  const [showPopup, setShowPopup] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All Hardware");
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setMounted(true);
    const checkIsMobile = () => {
      if (typeof window === "undefined") return;
      const ua = typeof navigator !== "undefined" ? navigator.userAgent.toLowerCase() : "";
      const isMobileUA = /mobile|android|iphone|ipad|phone/i.test(ua);
      const touchQuery = window.matchMedia("(pointer: coarse)");
      const hasTouch = ("ontouchstart" in window) || 
                       (typeof navigator !== "undefined" && navigator.maxTouchPoints > 0);
      setIsMobile(touchQuery.matches || hasTouch || isMobileUA);
    };
    checkIsMobile();
  }, []);

  const categories = ["All Hardware", "Laptops", "Desktops", "Monitors", "Printers", "Tablets"];

  const filteredProducts = productsData.filter(product => {
    if (selectedCategory === "All Hardware") return true;
    return product.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  const getIcon = (iconStr: string) => {
    switch (iconStr) {
      case "Laptop": return <Laptop />;
      case "Monitor": return <Monitor />;
      case "Tablet": return <Tablet />;
      case "Printer": return <Printer />;
      default: return <Laptop />;
    }
  };

  return (
    <main className="relative flex flex-col w-full pt-24 md:pt-28 pb-20 bg-[var(--background)] min-h-screen">
      <Navbar />
      
      <section className="relative">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center mb-6 md:mb-10"
          >
            <div className="text-brand-green text-[11px] font-mono tracking-[0.3em] uppercase mb-4 md:mb-6">● Full Inventory</div>
            <h1 className="text-4xl md:text-6xl font-display font-extrabold leading-tight mb-4 md:mb-6 text-[var(--foreground)] whitespace-nowrap">
              Our Rental <span className="text-gradient">Products</span>
            </h1>
            <p className="text-[var(--foreground)] opacity-50 text-sm md:text-xl max-w-2xl leading-relaxed">
              Explore our fleet of high-specification IT equipment. Maintained to perfection, ready to deploy.
            </p>
            
            <div className="flex overflow-x-auto max-w-full items-center justify-start md:justify-center gap-3 mt-8 bg-[var(--foreground)]/5 p-2 rounded-2xl border border-[var(--foreground)]/10 w-full whitespace-nowrap scrollbar-none no-scrollbar">
              {categories.map((cat, i) => (
                <button 
                  key={i} 
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer inline-block shrink-0 ${
                    selectedCategory === cat 
                      ? "bg-brand-green text-[var(--background)] shadow-lg" 
                      : "text-[var(--foreground)] opacity-40 hover:opacity-100 hover:bg-[var(--foreground)]/5"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>
 
          {/* Product Grid - 2 Cards per row on Mobile */}
          <motion.div 
            layout
            className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4 md:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, i) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <Link href={`/products/${product.id}`}>
                    <GlassCard className="group cursor-pointer p-0 overflow-hidden border-white/10 hover:border-brand-green/30 h-full flex flex-col justify-between rounded-xl bg-[var(--brand-navy-light)]/80 hover:bg-[var(--brand-navy-light)] transition-all">
                      <div className="h-28 sm:h-36 md:h-56 flex items-center justify-center border-b border-[var(--foreground)]/5 relative overflow-hidden transition-all rounded-t-xl" style={{ backgroundColor: '#ffffff' }}>
                        {product.image ? (
                          <img 
                            src={product.image} 
                            alt={product.title} 
                            className="w-full h-full object-contain p-2 sm:p-4 group-hover:scale-110 transition-transform duration-500" 
                          />
                        ) : (
                          <div className="text-[var(--foreground)] opacity-10 group-hover:scale-110 group-hover:text-brand-green/20 transition-all duration-500">
                            {React.cloneElement(getIcon(product.icon) as React.ReactElement<{size: number}>, { size: 48 })}
                          </div>
                        )}
                        <div className="absolute top-2 left-2 sm:top-4 sm:left-4 text-[8px] sm:text-[10px] font-mono text-brand-green opacity-80 uppercase tracking-wider z-10 drop-shadow-md bg-[var(--background)]/85 backdrop-blur-sm px-1.5 py-0.5 sm:px-2 sm:py-1 rounded font-bold">
                          {product.category}
                        </div>
                      </div>
                      <div className="p-2.5 sm:p-4 md:p-8 flex-grow flex flex-col justify-between">
                        <div>
                          <h4 className="text-xs sm:text-lg md:text-xl font-bold mb-1 sm:mb-3 text-[var(--foreground)] group-hover:text-brand-green transition-colors line-clamp-2 leading-snug">
                            {product.title}
                          </h4>
                          <p className="text-[var(--foreground)] opacity-50 text-[10px] sm:text-xs md:text-sm mb-2 sm:mb-6 line-clamp-2 sm:line-clamp-3 leading-tight sm:leading-relaxed">
                            {product.description}
                          </p>
                        </div>
                        <div className="flex items-center justify-between pt-2 sm:pt-4 border-t border-[var(--brand-green)]/10 gap-1">
                          <span className="text-[var(--foreground)] opacity-50 text-[8px] sm:text-[10px] font-mono uppercase tracking-wider truncate max-w-[60%] sm:max-w-[70%]">
                            {product.specs}
                          </span>
                          <div className="flex items-center gap-1 sm:gap-2 px-2 py-1 sm:px-4 sm:py-2 rounded-lg bg-[var(--foreground)]/5 text-[var(--foreground)] text-[9px] sm:text-xs font-bold uppercase tracking-wider group-hover:bg-brand-green group-hover:text-[var(--background)] transition-all shrink-0">
                            <span className="hidden sm:inline">View Details</span>
                            <span className="sm:hidden">View</span>
                            <ArrowRight size={12} className="sm:w-3.5 sm:h-3.5" />
                          </div>
                        </div>
                      </div>
                    </GlassCard>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Popup Message */}
      <AnimatePresence>
        {showPopup && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 left-4 right-4 md:bottom-10 md:left-10 md:right-auto md:max-w-sm z-[110]"
          >
            <GlassCard className="p-8 border-brand-green/30 bg-[var(--brand-navy-light)]/90 backdrop-blur-2xl shadow-[0_0_50px_rgba(125,193,67,0.15)]">
              <button 
                onClick={() => setShowPopup(false)}
                aria-label="Close notification"
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-brand-green/20 border border-brand-green/50 text-brand-green hover:bg-brand-green hover:text-[#051408] transition-all flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 active:scale-95 z-20"
              >
                <X size={18} className="stroke-[2.5]" />
              </button>
              <div className="flex items-center gap-3 mb-4 text-brand-green">
                <Info size={20} />
                <span className="text-xs font-mono uppercase tracking-widest font-bold">Heads Up</span>
              </div>
              <p className="text-sm text-[var(--foreground)] opacity-70 leading-relaxed mb-6">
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

      <footer className="lg:hidden py-10 px-6 border-t border-[var(--foreground)]/5 mt-12 text-center text-[var(--foreground)] opacity-30 text-[10px] font-mono tracking-[0.3em] uppercase">
        Saimag Systems IT Inventory 2026
      </footer>
    </main>
  );
}
