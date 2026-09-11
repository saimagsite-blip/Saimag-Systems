"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { productsData } from "@/data/products";
import Navbar from "@/components/Navbar";
import GlassCard from "@/components/GlassCard";
import { 
  ChevronRight, 
  ArrowLeft, 
  Monitor, 
  Laptop, 
  Tablet, 
  Printer, 
  Cpu, 
  HardDrive, 
  MemoryStick, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles 
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<any>(null);
  
  useEffect(() => {
    if (params.id) {
      const found = productsData.find(p => p.id === params.id);
      if (found) {
        setProduct(found);
      } else {
        router.push("/products");
      }
    }
  }, [params.id, router]);

  if (!product) return null;

  const getIcon = (iconStr: string) => {
    switch (iconStr) {
      case "Laptop": return <Laptop size={160} />;
      case "Monitor": return <Monitor size={160} />;
      case "Tablet": return <Tablet size={160} />;
      case "Printer": return <Printer size={160} />;
      default: return <Laptop size={160} />;
    }
  };

  const specItems = product.specs ? product.specs.split(" | ").map((s: string) => s.trim()) : [];

  return (
    <main className="relative flex flex-col w-full pt-20 md:pt-28 pb-20 bg-[var(--background)] min-h-screen">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 w-full">

        {/* Top Navigation / Breadcrumb */}
        <div className="mb-6 md:mb-8">
          <Link 
            href="/products" 
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[var(--foreground)] opacity-60 hover:opacity-100 hover:text-brand-green transition-all"
          >
            <ArrowLeft size={16} />
            <span>Back to Inventory</span>
          </Link>
        </div>

        {/* Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          
          {/* Left Column - Product Image / Visual Card (Sticky on desktop) */}
          <div className="w-full lg:w-5/12 lg:sticky lg:top-28 lg:h-fit">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div 
                className="w-full aspect-square flex items-center justify-center p-6 md:p-10 shadow-2xl relative overflow-hidden group rounded-3xl border border-white/10" 
                style={{ backgroundColor: '#ffffff' }}
              >
                {product.image ? (
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 relative z-10" 
                  />
                ) : (
                  <div className="text-[var(--brand-navy)] opacity-15 group-hover:scale-105 transition-transform duration-500 relative z-10">
                    {getIcon(product.icon)}
                  </div>
                )}
                
                {/* Category Pill */}
                <div className="absolute top-4 left-4 text-[10px] font-mono tracking-widest uppercase text-brand-green font-bold z-20 bg-[var(--background)]/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-brand-green/20 shadow-md">
                  {product.category}
                </div>
              </div>

              {/* Rental Guarantee Badge */}
              <div className="mt-4 p-4 rounded-2xl bg-[var(--foreground)]/5 border border-[var(--foreground)]/10 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-brand-green/10 flex items-center justify-center text-brand-green shrink-0">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[var(--foreground)]">Enterprise Ready Rental</h4>
                  <p className="text-[11px] text-[var(--foreground)] opacity-50">Fully tested, sanitized, and configured for instant deployment.</p>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Right Column - Product Information & Specifications */}
          <div className="w-full lg:w-7/12 flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              {/* Category & Status */}
              <div className="flex items-center gap-2 text-brand-green text-[11px] font-mono tracking-[0.25em] uppercase mb-3">
                <span className="w-2 h-2 rounded-full bg-brand-green inline-block animate-pulse" />
                <span>{product.category} ● IN STOCK</span>
              </div>

              {/* Product Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold leading-tight mb-4 text-[var(--foreground)]">
                {product.title}
              </h1>
              
              {/* Description */}
              <p className="text-[var(--foreground)] opacity-70 text-base md:text-lg leading-relaxed mb-8 max-w-2xl">
                {product.description}
              </p>

              {/* Technical Specifications Bar */}
              {specItems.length > 0 && (
                <div className="bg-[var(--brand-navy-light)]/80 rounded-2xl p-5 md:p-6 mb-8 border border-[var(--foreground)]/10 shadow-lg">
                  <h3 className="text-xs font-mono text-[var(--foreground)] opacity-50 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Sparkles size={14} className="text-brand-green" />
                    <span>Technical Highlights</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {specItems.map((spec: string, idx: number) => {
                      let IconComp = Cpu;
                      if (spec.toLowerCase().includes("ssd") || spec.toLowerCase().includes("nvme") || spec.toLowerCase().includes("storage")) IconComp = HardDrive;
                      if (spec.toLowerCase().includes("ram") || spec.toLowerCase().includes("memory")) IconComp = MemoryStick;
                      if (spec.toLowerCase().includes("hz") || spec.toLowerCase().includes("hdmi") || spec.toLowerCase().includes("display") || spec.toLowerCase().includes("screen")) IconComp = Monitor;
                      
                      return (
                        <div key={idx} className="flex items-center gap-3 bg-[var(--foreground)]/5 p-3 rounded-xl border border-[var(--foreground)]/5">
                          <div className="w-7 h-7 rounded-lg bg-brand-green/10 flex items-center justify-center text-brand-green shrink-0">
                            <IconComp size={14} />
                          </div>
                          <span className="text-[var(--foreground)] font-semibold text-xs sm:text-sm truncate">{spec}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Key Features Section (Mandatory for ALL products) */}
              {product.features && product.features.length > 0 && (
                <div className="bg-[var(--brand-navy-light)]/80 rounded-2xl p-6 md:p-8 mb-8 border border-[var(--foreground)]/10 shadow-lg">
                  <div className="flex items-center justify-between mb-6 pb-3 border-b border-[var(--foreground)]/10">
                    <h3 className="text-xs sm:text-sm font-mono text-brand-green uppercase tracking-widest font-bold">
                      Key Features & Specifications
                    </h3>
                    <span className="text-[10px] font-mono text-[var(--foreground)] opacity-40 uppercase">
                      {product.features.length} Features
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {product.features.map((feat: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-[var(--foreground)]/5 transition-colors">
                        <CheckCircle2 size={16} className="text-brand-green mt-0.5 shrink-0" />
                        <span className="text-xs sm:text-sm text-[var(--foreground)] opacity-85 leading-snug font-medium">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Call to Action Bar */}
              <GlassCard className="p-6 border-brand-green/30 bg-[var(--brand-navy-light)] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-[var(--foreground)] mb-1">Require Bulk or Custom Config?</h4>
                  <p className="text-xs text-[var(--foreground)] opacity-60">Flexible daily, monthly, and yearly rental plans available.</p>
                </div>
                <Link href={`/contact?productTitle=${encodeURIComponent(product.title)}`} className="w-full sm:w-auto shrink-0">
                  <button className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-brand-green text-[var(--background)] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 hover:bg-white hover:text-[var(--background)] transition-all shadow-lg cursor-pointer">
                    <span>Contact Specialist</span>
                    <ChevronRight size={16} />
                  </button>
                </Link>
              </GlassCard>

            </motion.div>
          </div>

        </div>

      </div>
    </main>
  );
}
